
# Retail Sales Analytics

**End-to-End Data Analytics and Business Intelligence Project**

An end-to-end retail sales analytics project demonstrating how Python, SQL, interactive web dashboards, and Power BI can transform transaction data into meaningful business insights.

The project covers synthetic data generation, data cleaning, SQL-based analysis, interactive dashboard development, and business intelligence reporting.

---

## Project Overview

Retail businesses generate large amounts of transaction data through their daily operations. Analysing this data helps businesses understand sales performance, identify purchasing patterns, evaluate product performance, and support informed business decisions.

Retail Sales Analytics simulates a retail business environment using Python-generated synthetic transaction data. It demonstrates a complete analytics workflow, from data generation and preparation to business analysis and interactive reporting.

This project was developed as an individual portfolio project to demonstrate practical skills in data analytics, SQL, data visualisation, and business intelligence.

## Project Objectives

- Generate and prepare structured retail transaction data.
- Clean and transform data using Python.
- Perform business analysis using SQL queries.
- Identify sales performance trends and patterns.
- Analyse revenue by product category, city, and payment method.
- Identify top-performing products.
- Develop interactive dashboards for business performance monitoring.
- Present meaningful business insights through visual reports.

## Technologies Used

### Programming & Data Analysis
- Python
- Pandas
- Matplotlib

### Database & Querying
- SQLite
- SQL

### Web Technologies
- HTML
- CSS
- JavaScript
- Chart.js

### Business Intelligence & Visualisation
- Microsoft Power BI

### Development Environment & Tools
- Visual Studio Code
- Jupyter Notebook
- Power BI Desktop
- Git & GitHub

## Dataset Information

The project uses **3,000 synthetically generated retail sales transactions**.

**Dataset Period:** 1 January 2025 – 28 August 2026

The dataset was generated for educational and portfolio demonstration purposes. It does not represent actual transactions from a real retail company.

The dataset contains the following information:

- Order ID
- Order Date
- Product
- Product Category
- City
- Quantity
- Total Sales
- Payment Method

## Data Analytics Workflow

The project follows an end-to-end data analytics workflow.

1. **Data Generation** – Generate synthetic retail transaction records using Python.
2. **Data Cleaning** – Inspect, clean, and prepare the dataset for analysis.
3. **Data Processing** – Organise the cleaned data into a structured format.
4. **SQL Analysis** – Perform business-focused queries to investigate sales performance.
5. **Data Visualisation** – Develop charts and interactive dashboards.
6. **Business Intelligence** – Create a Power BI report to monitor key performance indicators and analyse sales trends.
7. **Business Insights** – Interpret the analytical results to understand business performance.

## Key Performance Indicators

The complete dataset produces the following results:

| KPI | Value |
|---|---:|
| Total Revenue | LKR 168,990,387.50 |
| Total Orders | 3,000 |
| Average Order Value | LKR 56,330.13 |

These values represent the complete dataset before applying dashboard filters.

## Interactive Web Dashboard

The project includes a web-based dashboard developed using HTML, CSS, JavaScript, and Chart.js.

The dashboard presents retail sales information through interactive data visualisations and provides a visual overview of business performance.

### Dashboard Visualisations

- Monthly Sales Revenue Trend
- Sales Revenue by Category
- Sales Revenue by City
- Top 10 Products by Sales Revenue

The dashboard uses prepared analytical data to present sales performance in an accessible visual format.

## Power BI Dashboard

The Power BI report provides an interactive overview of retail sales performance.

### Key Performance Indicators

- Total Revenue
- Total Orders
- Average Order Value
- Total Quantity Sold

### Data Visualisations

- Monthly Sales Revenue Trend (2025–2026)
- Sales Revenue by Category
- Sales Revenue by City
- Top 10 Products by Sales Revenue

### Interactive Filters

The dashboard includes three interactive slicers:

- City
- Category
- Payment Method

Users can select different values to explore sales performance across different business segments. The KPI cards and charts update dynamically based on the selected filters.

### Dashboard Preview

![Retail Sales Analytics Power BI Dashboard](screenshots/powerbi_dashboard.png)

**Power BI Report:** [Open Power BI Report](powerbi/Retail_Sales_Analytics.pbix)

**PDF Report:** [View PDF Report](powerbi/Retail_Sales_Analytics.pdf)

The PBIX file contains the interactive Power BI report and can be opened using Power BI Desktop. The PDF provides a static version of the dashboard for convenient viewing and sharing.

## Business Questions Addressed

This project explores the following retail business questions:

1. What is the overall revenue generated?
2. How many orders were recorded?
3. What is the average order value?
4. How does sales revenue change over time?
5. Which product categories generate the highest revenue?
6. Which cities contribute to sales revenue?
7. Which products are the top 10 revenue performers?
8. How does sales revenue vary across payment methods?
9. How can interactive dashboards support business performance monitoring?

## Business Value

The analysis demonstrates how retail transaction data can support business understanding and decision-making.

The dashboard and analytical workflow can help businesses:

- Monitor overall sales performance.
- Identify high-performing product categories.
- Understand geographical sales distribution.
- Evaluate product revenue contribution.
- Monitor monthly sales trends.
- Compare performance across transaction segments.

These are potential business applications demonstrated through synthetic data, rather than verified findings from an actual retail company.

## Project Structure

```text
Retail-Sales-Analytics/
│
├── dashboard/
│   ├── charts/
│   │   ├── monthly_sales_trend.png
│   │   ├── sales_by_category.png
│   │   ├── sales_by_city.png
│   │   └── top_10_products.png
│   ├── dashboard_data.json
│   ├── dashboard.js
│   ├── index.html
│   └── style.css
│
├── data/
│   ├── clean_sales_data.csv
│   └── sales_data.csv
│
├── powerbi/
│   ├── Retail_Sales_Analytics.pbix
│   └── Retail_Sales_Analytics.pdf
│
├── python/
│   ├── create_charts.py
│   ├── create_dashboard_data.py
│   ├── create_database.py
│   ├── data_cleaning.py
│   ├── generate_data.py
│   ├── run_sql_queries.py
│   └── sales_analysis.ipynb
│
├── screenshots/
│   └── powerbi_dashboard.png
│
├── sql/
│   ├── retail_sales.db
│   └── sales_queries.sql
│
├── .gitignore
└── README.md
```

## Skills Demonstrated

- Python programming
- Data generation and preparation
- Data cleaning and transformation
- Exploratory data analysis
- SQL querying and business analysis
- SQLite database management
- KPI development
- Data visualisation
- Interactive dashboard development
- Power BI reporting
- Business insight communication
- Data-driven decision support

## Synthetic Data Disclaimer

All 3,000 transactions used in this project are synthetically generated for educational and portfolio purposes. They are not actual company sales records or real customer information.

The project demonstrates an analytics workflow that can be adapted to real business environments using appropriately authorised company data.

For real-world implementation, the workflow would need to be adapted to an organisation's actual data sources, business rules, data quality requirements, and applicable privacy and security requirements. Results should also be validated before being used for business decisions.

## Author

**Parami Sandarenu Perera**

Computer Sciences and Technology Undergraduate

Aspiring Business Analyst | Data Analyst | Software Developer

**GitHub:** [paramisandarenu](https://github.com/paramisandarenu)

---

*Developed as an individual Data Analytics and Business Intelligence portfolio project.*
