# LCPI prototype (Team 2)

Opens with invented sample prices at Outlet A, B and C. No real store prices are included: the project rule is sample data only. No accounts, no keys, nothing is sent anywhere. To donate a real receipt, use https://lcpi.site/donate.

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

Prices in sample_data.csv are invented, so its outlets are labelled Outlet A, B and C. The supermarket list in Contribute and Store visit comes from online directories, is not verified and has no prices.

## Simulated or not built
Camera barcode scanning, real sync, receipt upload and reading of the photo.
Importing a new CSV clears the basket and the demo visit.
