# Sample data

`synthetic_network_cable_sales.csv` is a deterministic, generated example dataset for testing the API and frontend. It is **not** the original PT XYZ dataset and does not reproduce the thesis results.

- Columns: `Date` (`DD/MM/YYYY`) and `Quantity` (numeric).
- Granularity: transaction rows; multiple transactions may occur on one date.
- Date coverage: 1 January 2020 to 31 December 2023.
- Intended use: local demonstration and smoke testing only.

The original company dataset is excluded because it contains business information. The thesis-reported MAPE values should not be expected from this synthetic data.
