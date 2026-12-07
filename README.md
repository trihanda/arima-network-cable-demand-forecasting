# ARIMA-Based Network Cable Demand Forecasting for Inventory Planning

A Python and Vue.js forecasting application that uses historical network-cable sales to generate a 90-day daily demand forecast. The project was developed as an undergraduate Information Systems thesis project and explores how time-series forecasting can support inventory-planning decisions.

> **Scope clarification:** the model forecasts daily sales quantity as a proxy for demand. It does not calculate on-hand inventory, reorder points, safety stock, or an optimal purchase quantity. The project investigates support for inventory planning; it does not demonstrate a measured reduction in actual stockouts.

## Project at a glance

| Item | Details |
|---|---|
| Forecasting task | Daily network-cable sales-quantity forecasting |
| Forecast horizon | 90 days |
| Selected model | ARIMA(6, 0, 3) |
| Research methodology | CRISP-DM |
| Dataset period | 2017–2023 |
| Raw dataset size | 3,947 transaction rows and 9 original columns |
| Modelling fields | `Date` and `Quantity` |
| Backend | Python, Flask, Pandas, Statsmodels, Scikit-learn |
| Frontend | Vue.js 3, Axios, Vue Router, Tailwind CSS |

## Business context

The thesis examined the risk of network-cable stockouts at an anonymized IT Network Infrastructure distributor (`PT XYZ`). Historical sales records were used to build a daily time series and estimate future sales quantities. The intended decision-support use is to give inventory planners an additional demand signal when reviewing replenishment needs.

The original transaction-level dataset is not included in this repository. It contains company-specific sales information and should not be redistributed without the data owner's authorization. A clearly labelled synthetic CSV is provided under [`sample-data/`](sample-data/) for local software testing; it is not the thesis dataset and does not reproduce the reported evaluation results.

## Research results

The thesis compared two ARIMA specifications. The reported evaluation results are reproduced below from the academic study; they are not a guarantee that every new CSV upload will produce the same error value.

| Model | Training MAPE | Testing MAPE | AIC |
|---|---:|---:|---:|
| **ARIMA(6, 0, 3)** | **6.9%** | **5.0%** | **23,966.563** |
| ARIMA(4, 0, 1) | 8.0% | 6.0% | 24,041.268 |

ARIMA(6, 0, 3) was selected in the thesis based on the lower reported testing MAPE and AIC. The thesis describes stationarity assessment, ACF/PACF inspection, and an AutoARIMA comparison as part of the research process. The current application endpoint uses the selected ARIMA(6, 0, 3) order directly; it does not repeat those model-selection steps dynamically for each upload.

## How the application works

1. The user uploads a CSV containing transaction dates and sales quantities.
2. The Flask API validates the file and reads the two required fields.
3. The preprocessing module parses dates, aggregates transaction quantities by day, sorts the time series, and fills missing calendar dates with zero quantity.
4. The daily series is split chronologically into an 80% training segment and a 20% testing segment.
5. ARIMA(6, 0, 3) is fitted on the training segment for a 90-day holdout evaluation. The API calculates MAPE on the first 90 observations in the test segment.
6. The same selected order is fitted on the complete available daily series to generate the next 90 days of forecasts.
7. The Vue.js interface displays the forecast table and the backtest MAPE, and allows the user to download the 90-day forecast as a CSV file. The project author confirms that the application was demonstrated using Docker during the thesis defense and that the download workflow worked in that presentation. The current repository snapshot has been cleaned up and should be re-tested end to end before publication.

## Input data format

The uploaded file must be a CSV with these columns:

| Column | Required format | Description |
|---|---|---|
| `Date` | `DD/MM/YYYY` | Transaction date |
| `Quantity` | Numeric | Quantity sold in the transaction |

Column names are trimmed and a UTF-8 byte-order mark is handled. Each row represents a transaction; multiple transactions on the same date are summed during preprocessing. Dates with no recorded transactions between the first and last observations are represented with a quantity of zero.

Do not upload confidential company data to a public deployment. Use appropriately authorized, anonymized, or synthetic data when demonstrating the application.

## Repository structure

```text
.
├── backend-forecasting/
│   ├── app.py
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── .env.example
│   ├── controller/
│   │   └── data_forecasting.py
│   └── data_preparation/
│       ├── data_cleansing.py
│       └── data_modeling.py
├── frontend-forecasting/
│   ├── package.json
│   ├── .env.example
│   ├── public/
│   └── src/
│       ├── components/
│       └── router/
├── docs/
│   ├── GITHUB_METADATA.md
│   ├── DEPLOYMENT.md
│   ├── METHODOLOGY_AND_MODEL.md
│   └── REPOSITORY_NOTES.md
├── sample-data/
│   ├── README.md
│   └── synthetic_network_cable_sales.csv
├── .env.docker.example
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Run locally

### 1. Start the backend

Use Python 3.12 or a compatible Python environment.

```bash
cd backend-forecasting
python -m venv .venv
```

Activate the virtual environment, then install the backend dependencies:

```bash
# Windows PowerShell
.venv\Scripts\Activate.ps1

# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
```

The backend loads variables from `.env` when present; the default CORS origin is `http://localhost:8080`. Copy `.env.example` to `.env` only when you need to override the defaults. Start the API:

```bash
python app.py
```

The API health check is available at `http://localhost:5000/`.

### 2. Start the frontend

In a second terminal:

```bash
cd frontend-forecasting
npm install
```

Copy `.env.example` to `.env` when you need to change the API address; Vue CLI loads this build-time variable automatically. Then run:

```bash
npm run serve
```

Open the local Vue development URL shown in the terminal (Vue CLI defaults to `http://localhost:8080`). Select a correctly formatted CSV file and click **Forecast**.

## Run with Docker

The application was demonstrated using Docker during the thesis defense. This repository includes an updated Docker Compose setup for repeatable local execution:

```bash
cp .env.docker.example .env
docker compose up --build
```

Open the frontend at `http://localhost:8080`. The backend health endpoint is `http://localhost:5000/`. On Windows PowerShell, use `Copy-Item .env.docker.example .env` instead of `cp`. See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for configuration and deployment notes. The Compose files are a refreshed setup for this repository; the historical Compose configuration used at the thesis defense was not included in the reviewed source materials.

## API reference

### `POST /predict`

Accepts `multipart/form-data` with a file field named `file`.

**Example response shape**

```json
{
  "data": {
    "history": {
      "index": ["2023-12-16", "2023-12-17"],
      "Quantity": [8, 0]
    },
    "forecast": {
      "index": ["2024-01-01", "2024-01-02"],
      "predicted_mean": [12, 13]
    },
    "last_data_historical": "2023-12-31",
    "error": 5.12,
    "metric": "MAPE",
    "forecast_horizon_days": 90,
    "model": "ARIMA(6, 0, 3)"
  }
}
```

The dates and numeric values above are illustrative response examples, not results from the thesis dataset. Invalid file types, missing required columns, invalid dates, and non-numeric quantities return a client error response.

## Technology stack

**Data processing and modelling:** Python, Pandas, Statsmodels, Scikit-learn.

**Backend API:** Flask, Flask-CORS.

**Frontend:** Vue.js 3, JavaScript, Axios, Vue Router, Tailwind CSS.

The repository also retains the original `LineChart.vue` component and chart-related package dependencies. That component is not currently integrated into the forecast result modal, so an interactive chart is not presented as an active application feature.

## Limitations and next steps

- The model is univariate and uses historical daily sales quantity; external demand drivers are not included.
- The application does not use current on-hand stock, supplier lead times, safety stock, purchase orders, or replenishment constraints.
- ARIMA(6, 0, 3) is fixed in the current forecasting endpoint; automated model selection is not run on every upload.
- The thesis reports a 5.0% testing MAPE for its evaluation dataset. A new input file will produce its own backtest metric.
- The original business dataset is intentionally excluded from the public repository.
- Production deployment, authentication, automated scheduled retraining, and integration with an inventory management system are outside the current implementation scope.

## Contribution and acknowledgement

I was primarily responsible for the data preparation, time-series analysis, ARIMA model development and evaluation, and Python forecasting implementation. I acknowledge [@mftzk](https://github.com/mftzk) for providing assistance with the Vue.js frontend development.


