# LCPI prototype (Team 2)

Opens with real prices for Happy – Dekwaneh, read on 24 December 2026 from the public page lcpi.site/prices. A button switches to invented sample prices at Outlet A, B and C, which are needed to compare baskets. The two sets are never mixed. No accounts, no keys, nothing is sent anywhere.

## Run on a phone
1. Create a free GitHub repository and upload every file in this folder.
2. Repository Settings > Pages > deploy from the main branch.
3. Open the Pages link on the phone, then "Add to Home Screen".
4. Open it once while online; it then opens in airplane mode.

## Flows
- Compare: search, category filter, prices by outlet, basket (only complete baskets ranked)
- Contribute: receipt photo, consent, check lines against the printed total (no upload)
- More > Store visit: outlet, barcode number or list, save price offline, demo sync
- More > My records and weekly sample CSV import

Prices in sample_data.csv are invented, so its outlets are labelled Outlet A, B and C. Prices in lcpi_prices_2026-12-24.csv are real. Add #sample to the app link to open the sample outlets directly. The supermarket list in Contribute and Store visit comes from online directories, is not verified and has no prices.

## Simulated or not built
Camera barcode scanning, real sync, receipt upload and reading of the photo.
Importing a new CSV clears the basket and the demo visit.
