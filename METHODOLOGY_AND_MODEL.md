# Methodology and model notes

## Research workflow

The thesis follows CRISP-DM and applies a quantitative time-series approach to historical network-cable sales data.

## Dataset and target

- Coverage stated in the thesis: 2017–2023.
- Original dataset size: 3,947 transaction records and 9 columns.
- Fields selected for the forecasting process: `Date` and `Quantity`.
- Target series: daily aggregated sales quantity.
- Multiple transactions on the same date are summed.
- Missing calendar dates between the first and last observations are assigned zero quantity.

The target should be interpreted as observed sales quantity (a demand proxy), not the company's physical on-hand inventory balance.

## Preprocessing and model evaluation

The application code performs daily aggregation and uses a chronological 80/20 split. It fits the fixed ARIMA(6, 0, 3) model on the training segment, forecasts the first 90 days of the holdout segment, and calculates MAPE on those 90 days. It then fits the same ARIMA order on the complete historical daily series to produce a 90-day forward forecast.

The thesis reports the following comparison:

| Model | Train MAPE | Test MAPE | AIC |
|---|---:|---:|---:|
| ARIMA(6, 0, 3) | 6.9% | 5.0% | 23,966.563 |
| ARIMA(4, 0, 1) | 8.0% | 6.0% | 24,041.268 |

ARIMA(4, 0, 1) is described in the thesis as the AutoARIMA candidate. The active API code currently hardcodes ARIMA(6, 0, 3); it does not run ADF, ACF/PACF, AutoARIMA, or AIC-based model comparison on each request. Those belong to the documented research process, not the live request path.

## Interpretation

A lower MAPE indicates lower average percentage error on the evaluated holdout data. The 5.0% value is specific to the thesis dataset and evaluation setup. It should not be presented as a guaranteed production accuracy level or a result for any arbitrary uploaded dataset.

The forecast can be used as one input to inventory planning. A complete stock replenishment recommendation would also require inventory-on-hand, open purchase orders, lead times, safety-stock policy, service levels, and other operational constraints, which are not modelled in this project.
