import pickle
from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import requests 

# pip install -U flask-cors
# pip install flask


app = Flask(__name__)
CORS(app)


url = "http://localhost:9999"

@app.route("/home")
def hello_world():
    return "Le cose che puoi trovare tramite serverPy: /lista_clienti   /lista_immobili   ex:/supn_rooms?sup=100&n_rooms=3"

def pred(args):
    print(args)
    superficie = float(args.get('sup'))
    age = float(args.get('age'))
    if 'n_rooms' not in args:
        if superficie <= 50:
            nStanze = 1
        elif superficie <= 82:
            nStanze = 2
        elif superficie <= 115:
            nStanze = 3
        elif superficie <= 148:
            nStanze = 4
        else:
            nStanze = 5
    else:
        nStanze = float(args.get('n_rooms'))
    
    # ________________________________________
    filename = 'modello_immobili.pkl'
    with open(filename, "rb") as file:
        model = pickle.load(file)
    weights = model["weights"]
    bias = model["bias"]
    new_data = np.array([[superficie, age, nStanze]])
    x_pred = np.dot(new_data, weights) + bias
    # ________________________________________
    return np.round(x_pred[0])

@app.route('/supn_rooms', methods=['GET'])
def supn_rooms():
    args = request.get_json()
    result = pred(args)
    return jsonify({"result": result})

# {
#     "n_rooms":n_rooms,
#     "sup":sup,
#     "age":age,
#     "range": "1872"
# }

@app.route('/preventivo', methods=['POST'])
def preventivo():
    args = request.get_json()
    result = pred(args)
    max_val = result + float(args.get("range"))
    min_val = result - float(args.get("range"))
    url1 = url + "/api/realEstate"
    response = requests.get(url1)
    immobili = response.json()
    x = [i for i in immobili if min_val <= i["y_cost"] <= max_val]
    return jsonify(x)

@app.route('/lista_clienti', methods=['GET'])
def lista_clienti():
    url1 = url + "/api/clients"
    response = requests.get(url1)
    clienti = response.json()
    return jsonify(clienti)


#{
#  "id":
#  {
#    "fiscalCode":"1AM3K97WH45",
#    "date":"123456789012343212"
#  },
#  "real_Estate_codes":"1;2;3"
#}

#formato da usare per la richiesta

#body
# {
#     "immobili":
#         [
#             {
#                 "id": "1",
#             },
#             {
#                 "id": "2",
#             }
#         ],
#     "data":"data in formato ss-mm-hh-dd-mm-yy",
#     "fiscalCode":"fiscalCode del cliente"
# }


import json

@app.route('/add_preventivo', methods=["POST"])
def add_preventivo():
    args = request.get_json()
    immobili = args.get("immobili")
    x = ""
    for im in immobili:
        x = x + str(im["id"]) + ";"  # Converti l'id in stringa prima di concatenarlo
        
    data = args.get("data")
    fiscal_code = args.get("fiscalCode")
    bodyy = {
        "id": {
            "date": data,
            "fiscalCode": fiscal_code
        },
        "real_Estate_codes": x
    }
    body = json.dumps(bodyy)
    headers = {"Content-Type": "application/json"}
    response = requests.post(url+"/api/preventives", data=body, headers=headers)
    
    if response.status_code == 200:
        return jsonify("Failed to send data.")
    else:
        return jsonify("Data sent successfully!")

def Lista(codes):
    print(codes)
    url1 = url+"/api/realEstate/"
    lista = []
    codes = codes.split(";")
    codes.pop()
    print( codes)
    for cod in codes:
        url2 = url1 + cod
        print(url2)
        response = requests.get(url2)
        lista.append(response.json())
    return lista

@app.route("/get_lista", methods=["Post"])
def getLista():
    args = request.get_json()
    str = args.get("real_Estate_codes")
    return jsonify(Lista(str))

@app.route('/preventivi_cliente', methods=['GET'])
def preventivi_cliente():
    args = request.get_json()
    codice = args.get("fiscalCode")
    url1 = url + "/api/preventives"
    response = requests.get(url1)
    pr = response.json()
    x = []
    for i in pr:
        if i.get("id").get("fiscalCode")==codice:
            temp = Lista(i.get("real_Estate_codes"))
            r ={
                "id": i.get("id"),
                "real_Estate": temp
            }
            x.append(r)
    print(x)
    return jsonify(x)

@app.route('/preventivi_all', methods=['GET'])
def preventivi_all():
    args = request.get_json()
    url1 = url + "/api/preventives"
    response = requests.get(url1)
    pr = response.json()
    x = []
    for i in pr:
        temp = Lista(i.get("real_Estate_codes"))
        r ={
            "id": i.get("id"),
            "real_Estate": temp
        }
        x.append(r)
    print(x)
    return jsonify(x)
        
if __name__ == '__main__':
    app.run(debug=True)