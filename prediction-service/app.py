import json
from math import isfinite
from os import getenv
from pathlib import Path

import requests
from flask import Flask, abort, jsonify, request
from flask_cors import CORS
from werkzeug.exceptions import HTTPException


app = Flask(__name__)
app.config['ESTATE_API_URL'] = getenv('ESTATE_API_URL', 'http://localhost:9999').rstrip('/')
CORS(app, origins=getenv('ESTATE_FRONTEND_ORIGIN', 'http://localhost:4200'))
MODEL = json.loads(Path(__file__).with_name('price-model.json').read_text(encoding='utf-8'))


@app.errorhandler(HTTPException)
def json_error(error):
    return jsonify(error=error.description), error.code


def estate_api(method, path, **kwargs):
    try:
        response = requests.request(method, f"{app.config['ESTATE_API_URL']}/api/{path}", timeout=(2, 5), **kwargs)
        response.raise_for_status()
    except requests.Timeout:
        abort(504, 'The estate API did not respond in time.')
    except requests.HTTPError as error:
        status = error.response.status_code
        abort(status if status in {400, 404, 409, 422} else 502, 'The estate API rejected the request.')
    except requests.RequestException:
        abort(502, 'The estate API is unavailable.')
    try:
        return response.json(), response.status_code
    except ValueError:
        abort(502, 'The estate API returned an invalid response.')


def json_body():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        abort(400, 'Send a JSON object.')
    return data


def number(args, field, minimum=0):
    try:
        raw = args.get(field)
        if isinstance(raw, bool):
            raise ValueError
        value = float(raw)
        if not isfinite(value) or value < minimum:
            raise ValueError
    except (TypeError, ValueError, OverflowError):
        abort(400, f'{field} must be a finite number greater than or equal to {minimum}.')
    return value


def required_text(args, field):
    value = args.get(field)
    if not isinstance(value, str) or not value.strip():
        abort(400, f'{field} is required.')
    return value.strip()


def pred(args):
    area = number(args, 'sup', minimum=1)
    age = number(args, 'age')
    rooms = number(args, 'n_rooms', minimum=1) if 'n_rooms' in args else 1 + sum(area > threshold for threshold in (50, 82, 115, 148))
    estimate = sum(value * weight for value, weight in zip((area, age, rooms), MODEL['weights'])) + MODEL['bias']
    if not isfinite(estimate):
        abort(400, 'The supplied values exceed the supported range.')
    return round(estimate)


@app.get('/home')
def home():
    return jsonify(service='Real Estate Manager', prediction='/supn_rooms?sup=100&age=10&n_rooms=3')


@app.get('/supn_rooms')
def supn_rooms():
    return jsonify(result=pred(request.args))


@app.post('/preventivo')
def preventivo():
    args = json_body()
    estimate = pred(args)
    margin = number(args, 'range')
    properties, _ = estate_api('GET', 'realEstate')
    return jsonify([item for item in properties if abs(item['y_cost'] - estimate) <= margin])


@app.get('/lista_clienti')
def lista_clienti():
    clients, _ = estate_api('GET', 'clients')
    return jsonify(clients)


def property_id(value):
    code = str(value).strip()
    if not (code.isascii() and code.isdecimal()):
        abort(400, 'Each property must have a numeric ID.')
    return code


@app.post('/add_preventivo')
def add_preventivo():
    args = json_body()
    properties = args.get('immobili')
    if not isinstance(properties, list) or not properties or not all(isinstance(item, dict) for item in properties):
        abort(400, 'Select at least one property.')
    codes = [property_id(item.get('id')) for item in properties]
    payload = {
        'id': {'date': required_text(args, 'data'), 'fiscalCode': required_text(args, 'fiscalCode')},
        'real_Estate_codes': ';'.join(codes) + ';',
    }
    saved, status = estate_api('POST', 'preventives', json=payload)
    return jsonify(saved), status


def properties_for(codes):
    return [estate_api('GET', f'realEstate/{property_id(code)}')[0] for code in codes.split(';') if code.strip()]


@app.post('/get_lista')
def get_lista():
    return jsonify(properties_for(required_text(json_body(), 'real_Estate_codes')))


def proposals_for(fiscal_code=None):
    proposals, _ = estate_api('GET', 'preventives')
    return [
        {'id': proposal['id'], 'real_Estate': properties_for(proposal['real_Estate_codes'])}
        for proposal in proposals if fiscal_code is None or proposal['id']['fiscalCode'] == fiscal_code
    ]


@app.get('/preventivi_cliente')
def preventivi_cliente():
    return jsonify(proposals_for(required_text(request.args, 'fiscalCode')))


@app.get('/preventivi_all')
def preventivi_all():
    return jsonify(proposals_for())


if __name__ == '__main__':
    app.run()
