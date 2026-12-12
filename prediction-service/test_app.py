import unittest
from unittest.mock import Mock, patch

import requests

from app import app


def response(data, status=200):
    result = Mock(status_code=status)
    result.json.return_value = data
    if status >= 400:
        result.raise_for_status.side_effect = requests.HTTPError(response=result)
    return result


class ProposalApiTest(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()

    def test_estimate_uses_query_parameters_and_model(self):
        result = self.client.get('/supn_rooms?sup=100&age=10')
        self.assertEqual(result.status_code, 200)
        self.assertEqual(result.json, {'result': 179620})

    def test_estimate_rejects_missing_or_invalid_numbers(self):
        for query in ('sup=100', 'sup=abc&age=10', 'sup=100&age=nan', 'sup=0&age=10'):
            with self.subTest(query=query):
                result = self.client.get(f'/supn_rooms?{query}')
                self.assertEqual(result.status_code, 400)
                self.assertIn('error', result.json)

    @patch('app.requests.request')
    def test_proposal_filters_properties_including_price_boundaries(self, upstream):
        upstream.return_value = response([
            {'id': 1, 'y_cost': 179120}, {'id': 2, 'y_cost': 180120}, {'id': 3, 'y_cost': 180121},
        ])
        result = self.client.post('/preventivo', json={'sup': 100, 'age': 10, 'n_rooms': 3, 'range': 500})
        self.assertEqual(result.status_code, 200)
        self.assertEqual([item['id'] for item in result.json], [1, 2])

    @patch('app.requests.request')
    def test_save_uses_java_contract_and_propagates_created_or_rejected(self, upstream):
        proposal = {'id': {'date': '01-02-03-04-05-2026', 'fiscalCode': 'DEMOCLIENT01'}, 'real_Estate_codes': '1;2;'}
        upstream.side_effect = [response(proposal, 201), response({}, 400)]
        body = {'data': proposal['id']['date'], 'fiscalCode': 'DEMOCLIENT01', 'immobili': [{'id': 1}, {'id': 2}]}
        result = self.client.post('/add_preventivo', json=body)
        self.assertEqual(result.status_code, 201)
        self.assertEqual(result.json, proposal)
        self.assertEqual(upstream.call_args.kwargs['json'], proposal)
        self.assertEqual(self.client.post('/add_preventivo', json=body).status_code, 400)
        self.assertEqual(self.client.post('/add_preventivo', json={**body, 'fiscalCode': ''}).status_code, 400)
        self.assertEqual(upstream.call_count, 2)

    @patch('app.requests.request')
    def test_proposals_load_without_get_body_and_accept_codes_without_trailing_separator(self, upstream):
        matching = {'id': {'fiscalCode': 'DEMOCLIENT01'}, 'real_Estate_codes': '12;13'}
        other = {'id': {'fiscalCode': 'DEMOCLIENT02'}, 'real_Estate_codes': '14;'}
        upstream.side_effect = [response([matching, other]), response({'id': 12}), response({'id': 13})]
        result = self.client.get('/preventivi_cliente?fiscalCode=DEMOCLIENT01')
        self.assertEqual(result.json, [{'id': matching['id'], 'real_Estate': [{'id': 12}, {'id': 13}]}])
        self.assertEqual(upstream.call_count, 3)

    @patch('app.requests.request')
    def test_unavailable_java_api_returns_a_useful_status(self, upstream):
        upstream.side_effect = [requests.Timeout, requests.ConnectionError, response({}, 500)]
        for status in (504, 502, 502):
            self.assertEqual(self.client.get('/preventivi_all').status_code, status)


if __name__ == '__main__':
    unittest.main()
