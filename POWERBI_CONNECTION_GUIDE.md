# Power BI Connection Guide to MongoDB Atlas SQL Interface

This guide provides step-by-step instructions to connect Power BI Desktop and Power BI Server to the Federated Database "sample_mflix" using the MongoDB Atlas SQL Interface.

## Prerequisites
- Power BI Desktop installed (download from [Microsoft Power BI](https://powerbi.microsoft.com/desktop/)).
- Power BI Server (if applicable) with appropriate permissions.
- MongoDB Atlas account with access to the "sample_mflix" database.
- MongoDB Atlas SQL ODBC Driver installed (see installation steps below).

## Connection Details
- **Database Name**: sample_mflix
- **Connection URL**: mongodb://atlas-sql-6979a5551ac6622b62cbbee5-bqazes.g.query.mongodb.net/sample_mflix?ssl=true&authSource=admin
- **Username**: cepikunaefi32_db_user
- **Password**: AhmadGiandraAl-Fatih2015-

## Step 1: Install MongoDB Atlas SQL ODBC Driver
1. Download the MongoDB Atlas SQL ODBC Driver from the [MongoDB Atlas SQL ODBC Driver page](https://www.mongodb.com/docs/atlas/data-federation/query/sql/drivers/odbc/).
2. Run the installer and follow the on-screen instructions to install the driver on your Windows machine.
3. Verify installation by checking the ODBC Data Sources in Windows (search for "ODBC Data Sources" in Start menu).

## Step 2: Configure ODBC DSN
1. Open the ODBC Data Source Administrator (64-bit) from the Start menu.
2. Go to the "System DSN" tab and click "Add".
3. Select "MongoDB Atlas SQL ODBC Driver" from the list and click "Finish".
4. Configure the DSN:
   - **Data Source Name (DSN)**: Enter a name, e.g., "AtlasSQL_sample_mflix".
   - **Description**: Optional description.
   - **Server**: atlas-sql-6979a5551ac6622b62cbbee5-bqazes.g.query.mongodb.net
   - **Port**: 27017 (default for MongoDB).
   - **Database**: sample_mflix
   - **Username**: cepikunaefi32_db_user
   - **Password**: AhmadGiandraAl-Fatih2015-
   - **SSL Mode**: Require SSL (since ssl=true in URL).
   - **Authentication Database**: admin (as per authSource=admin).
5. Click "Test" to verify the connection.
6. Click "OK" to save the DSN.

## Step 3: Connect Power BI Desktop
1. Open Power BI Desktop.
2. Click "Get Data" > "More..." > Search for "ODBC" and select "ODBC".
3. Choose the DSN you created (e.g., "AtlasSQL_sample_mflix") from the list.
4. Enter credentials if prompted (use the username and password above).
5. Select the database and tables you want to import or connect to.
6. Click "Load" or "Transform Data" to proceed.

## Step 4: Connect Power BI Server
1. Publish your Power BI report to Power BI Service if not already done.
2. In Power BI Service, go to the dataset settings.
3. Under "Data source credentials", update the credentials for the ODBC connection.
4. If using an on-premises gateway:
   - Install and configure the On-premises data gateway.
   - Add the ODBC data source in the gateway settings with the DSN details.
   - Map the data source in Power BI Service.
5. Refresh the dataset to ensure the connection works.

## Troubleshooting
- Ensure the MongoDB Atlas cluster allows connections from your IP address.
- Verify SSL settings and authentication details.
- Check firewall settings for port 27017.
- For Power BI Server, ensure the gateway is running and configured correctly.

## Additional Notes
- The MongoDB Atlas SQL Interface allows querying MongoDB data using SQL syntax, but some MongoDB-specific features may not be fully supported.
- For large datasets, consider using DirectQuery mode in Power BI for real-time data.
- Refer to [MongoDB Atlas SQL Documentation](https://www.mongodb.com/docs/atlas/data-federation/query/sql/) for more details.
