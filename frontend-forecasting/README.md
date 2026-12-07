# Frontend — ARIMA-Based Network Cable Demand Forecasting

This directory contains the Vue.js frontend for the network-cable sales-demand forecasting application developed as part of an undergraduate Information Systems thesis project.

The frontend allows a user to select a CSV file, submit it to the Flask forecasting API, and display the returned 90-day forecast and backtest error in a result modal.

## Technology

- Vue.js 3
- Vue Router 4
- Axios
- Tailwind CSS 3
- Chart.js 4 and vue-chartjs 5 (dependencies retained; the chart component is not integrated into the forecast result modal)

## Run locally

Prerequisites: Node.js and npm.

1. Start the Flask backend separately. The frontend currently sends requests to `http://localhost:5000/predict`.
2. From this directory, install the dependencies:

   ```bash
   npm ci
   ```

3. Start the Vue development server:

   ```bash
   npm run serve
   ```

4. Open the local URL printed by Vue CLI (the default is `http://localhost:8080`). Select a CSV file and click **Forecast**.

## Expected API integration

The frontend sends the selected file as `multipart/form-data` using the form field `file` to `POST /predict`.

The current component reads these response fields from the API:

- `data.history.Date`
- `data.history.Quantity`
- `data.forecast.predicted_mean`
- `data.forecast.index`
- `data.last_data_historical`
- `data.error`

The API address is hard-coded in `src/components/ForecastingInventory.vue`. Update that URL before using a backend hosted somewhere other than the local machine.

## Build

Create a production build with:

```bash
npm run build
```

The build output is generated in `dist/`. It is intentionally not committed to this source package because it can be regenerated from the source and dependencies.

## Current source notes

This package preserves the frontend source files from the thesis APK archive. It intentionally does not silently change application behavior while preparing the source for publication.

- The `Download` button is present in `ModalForecasting.vue`, but the source file in the APK does not attach a download handler to it. The prebuilt `dist` bundle in the APK also did not contain a download implementation. Therefore, this source snapshot should not be documented as having an operational download feature until it is implemented and tested.
- The upload method opens the result modal after the request attempt, including after a caught request error. Error feedback is currently written to the browser console rather than presented as a dedicated user-facing error state.
- The API URL is fixed to `http://localhost:5000/predict`.
- `LineChart.vue` and the chart dependencies are retained from the source, but the chart is not integrated into the forecast result modal.
- The production build completed when checked from the APK source. It emitted warnings about the Tailwind configuration format, outdated Browserslist data, and bundle-size recommendations.

## Source attribution

The frontend source was prepared with permission to publish. The main repository README should retain the acknowledgement for frontend development assistance.
