# Real Estate Manager

A school project for a real-estate agency, combining a property and customer
management interface with a simple price-estimation service.

The Angular application provides screens for searching properties, managing
customers, preparing property selections for a customer, reviewing saved
proposals, and exporting proposal information to PDF. A Java REST API stores
the records in MySQL, while a Python service estimates prices from property
size, age, and room count.

![Saved proposals with fictional client records, property links, and PDF export](docs/real-estate-manager.png)

## Architecture

| Component | Technology | Default address |
| --- | --- | --- |
| `frontend/` | Angular 17, Angular Material, jsPDF | `http://localhost:4200` |
| `backend/` | Java 17, Spring Boot 3.2.4, Spring Data JPA | `http://localhost:9999` |
| `prediction-service/` | Python, Flask | `http://127.0.0.1:5000` |
| Database | MySQL, schema `db_estate` | `localhost:3306` |

The browser calls both services. The Python service also calls the Java API
to retrieve properties, customers, and saved proposals.

## Features represented in the source

- Property and customer record management through REST endpoints.
- Property searching and customer selection.
- A linear price estimate based on a saved set of weights and a bias.
- Selection of properties within a configurable range around that estimate.
- Saving and reviewing customer proposals.
- PDF generation in the frontend.

The price model is an educational example, not a validated valuation tool.
No training dataset, accuracy report, or production-readiness claim is
included.

## Quick start: demo data

Use Java 17, Node 20, and Python 3.10 or 3.11. Start the three services in
separate terminals from their respective folders:

```powershell
# backend/
.\gradlew.bat bootRun --args="--spring.profiles.active=demo"
```

```powershell
# prediction-service/
python -m venv .venv
.\.venv\Scripts\python -m pip install -r requirements.txt
.\.venv\Scripts\python app.py
```

```sh
# frontend/
npm ci
npm start
```

Open [localhost:4200](http://localhost:4200). In **Creazione Preventivi**, use
`admin` / `admin` for the local demo screen. Search for **3 rooms**, **100 m²**,
**10 years**, and a **€6,000** range to get three matches. Select properties
and a demo client, save the proposal, then open **Gestione Preventivi** to download its PDF.

The demo profile uses an in-memory H2 database with fictional records. Changes
last until the Java service stops. The proposal screen's login is a UI demo,
not server-side authentication.

## MySQL setup

Use Java 17, a Node.js version compatible with Angular 17 (such as Node 20),
Python 3.10 or 3.11, and MySQL. Keep this application on a local development
machine; it is not configured as a secure public service.

### 1. Prepare a disposable database

Database scripts are under `backend/src/main/resources/sql/`.

**Warning:** `DB_immobili.sql` starts with `DROP DATABASE`. Do not execute it
against a database containing information you need. Review every script and
use a disposable local database.

The Java configuration uses `ddl-auto=validate`, so it expects the tables
to exist already. The original configuration uses the local `root` account;
override credentials with environment variables instead:

```powershell
$env:SPRING_DATASOURCE_URL = "jdbc:mysql://localhost:3306/db_estate"
$env:SPRING_DATASOURCE_USERNAME = "YOUR_LOCAL_USER"
$env:SPRING_DATASOURCE_PASSWORD = "YOUR_LOCAL_PASSWORD"
```

MySQL database-name casing can matter on some systems: the schema script
uses `DB_estate`, while the default JDBC URL uses `db_estate`. Match your
local database name in the URL.

### 2. Start the Java API

```powershell
cd backend
.\gradlew.bat bootRun
```

On macOS/Linux, use `sh gradlew bootRun`.
The principal REST resources are `/api/clients`, `/api/realEstate`, and
`/api/preventives`.

### 3. Start the Python service

Run these commands from `prediction-service/`:

```powershell
python -m venv .venv
.\.venv\Scripts\python -m pip install -r requirements.txt
.\.venv\Scripts\python app.py
```

The service reads the model coefficients from `price-model.json`. To check
the prediction in a browser, open
[the sample estimate](http://127.0.0.1:5000/supn_rooms?sup=100&age=10&n_rooms=3).
Set `ESTATE_API_URL` or `ESTATE_FRONTEND_ORIGIN` to override the local Java API
and frontend URLs. Run `python -m unittest -v` from `prediction-service/`
after installing requirements to test the routes without a live database.

### 4. Start the frontend

```powershell
cd frontend
npm ci
npm start
```

Open `http://localhost:4200`. Service URLs are hard-coded in the original
source; changing ports requires corresponding configuration changes.

## Verification

- `npm run build` creates the Angular production bundle. Angular still reports
  a size warning and optimization warnings from PDF dependencies, which load on demand.
- `.\gradlew.bat test bootJar` tests the Spring context with the seeded H2 database
  and builds the Java service. `python -m unittest -v` checks the Flask routes.
- The Chrome demo test covered property and client listings, price-based
  property search, proposal creation and retrieval, PDF download, and deletion.
  The MySQL configuration was not part of that run.

## Project history

This edition reorganizes the original school project into three services and
includes fictional client seeds for local use. The original frontend was hosted
at [agenzia-immobiliare on GitLab](https://gitlab.com/vishnu.rana/agenzia-immobiliare).
