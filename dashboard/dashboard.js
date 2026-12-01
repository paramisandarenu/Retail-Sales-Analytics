
console.log("Retail Sales Analytics Dashboard Connected.");


fetch("dashboard_data.json")

    .then(response => {

        if (!response.ok) {
            throw new Error("Could not load dashboard_data.json");
        }

        return response.json();

    })

    .then(data => {

        // =========================================
        // 1. GLOBAL CHART STYLING
        // =========================================

        Chart.defaults.color = "#B8C5DC";
        Chart.defaults.font.family = "Inter, sans-serif";
        Chart.defaults.font.size = 11;

        Chart.defaults.plugins.legend.labels.color = "#B8C5DC";

        Chart.defaults.plugins.tooltip.backgroundColor = "#10192B";
        Chart.defaults.plugins.tooltip.titleColor = "#FFFFFF";
        Chart.defaults.plugins.tooltip.bodyColor = "#DCE5F5";
        Chart.defaults.plugins.tooltip.borderColor = "#394967";
        Chart.defaults.plugins.tooltip.borderWidth = 1;
        Chart.defaults.plugins.tooltip.padding = 12;
        Chart.defaults.plugins.tooltip.cornerRadius = 8;


        // =========================================
        // 2. HTML ELEMENTS
        // =========================================

        const cityFilter = document.getElementById("cityFilter");

        const categoryFilter = document.getElementById("categoryFilter");

        const resetFilters = document.getElementById("resetFilters");

        const revenueElement = document.getElementById("totalRevenue");

        const ordersElement = document.getElementById("totalOrders");

        const averageElement = document.getElementById("averageOrder");

        const quantityElement = document.getElementById("totalQuantity");


        // =========================================
        // 3. GET SALES RECORDS
        // =========================================

        const salesRecords = data.records;

        // Store the currently filtered records
let currentFilteredRecords = salesRecords;

        if (!Array.isArray(salesRecords) || salesRecords.length === 0) {
            throw new Error("No sales records found in JSON data.");
        }


        // =========================================
        // 4. POPULATE FILTER DROPDOWNS
        // =========================================

        const cities = [...new Set(
            salesRecords.map(record => record.City)
        )].sort();

        const categories = [...new Set(
            salesRecords.map(record => record.Category)
        )].sort();


        cities.forEach(city => {

            const option = document.createElement("option");

            option.value = city;
            option.textContent = city;

            cityFilter.appendChild(option);

        });


        categories.forEach(category => {

            const option = document.createElement("option");

            option.value = category;
            option.textContent = category;

            categoryFilter.appendChild(option);

        });


        // =========================================
        // 5. COMMON CHART OPTIONS
        // =========================================

        const commonOptions = {

            responsive: true,

            maintainAspectRatio: false,

            interaction: {
                mode: "index",
                intersect: false
            },

            plugins: {

                legend: {
                    display: true,

                    position: "top",

                    labels: {
                        color: "#B8C5DC",
                        usePointStyle: true,
                        pointStyle: "circle",
                        padding: 18
                    }
                },

                tooltip: {
                    enabled: true
                }
            },

            scales: {

                x: {

                    ticks: {
                        color: "#9CAAC2"
                    },

                    grid: {
                        color: "rgba(255,255,255,0.04)"
                    }

                },

                y: {

                    beginAtZero: true,

                    ticks: {
                        color: "#9CAAC2"
                    },

                    grid: {
                        color: "rgba(255,255,255,0.07)"
                    }

                }

            }

        };


        // =========================================
        // 6. MONTHLY SALES TREND
        // =========================================

        const monthlyChart = new Chart(

            document.getElementById("monthlySalesChart"),

            {

                type: "line",

                data: {

                    labels: [],

                    datasets: [

                        {

                            label: "Monthly Sales (LKR)",

                            data: [],

                            borderColor: "#36B9F2",

                            backgroundColor: "rgba(54,185,242,0.15)",

                            borderWidth: 3,

                            tension: 0.4,

                            fill: true,

                            pointRadius: 4,

                            pointHoverRadius: 7,

                            pointBackgroundColor: "#36B9F2",

                            pointBorderColor: "#FFFFFF",

                            pointBorderWidth: 1,

                            pointHitRadius: 15

                        }

                    ]

                },

                options: {

                    ...commonOptions,

                    scales: {

                        ...commonOptions.scales,

                        y: {

                            beginAtZero: true,

                            ticks: {

                                color: "#9CAAC2",

                                callback: function(value) {

                                    return "LKR " +
                                        (value / 1000000).toFixed(1) + "M";

                                }

                            },

                            grid: {
                                color: "rgba(255,255,255,0.07)"
                            }

                        }

                    }

                }

            }

        );


        // =========================================
        // 7. SALES BY CATEGORY
        // =========================================

        const categoryChart = new Chart(

            document.getElementById("categorySalesChart"),

            {

                type: "bar",

                data: {

                    labels: [],

                    datasets: [

                        {

                            label: "Sales by Category (LKR)",

                            data: [],

                            backgroundColor: [
                                "#8B7CF6",
                                "#36B9F2",
                                "#36C99B",
                                "#EC70B7",
                                "#F4B860"
                            ],

                            borderRadius: 7,

                            borderSkipped: false

                        }

                    ]

                },

                options: {

                    ...commonOptions,

                    plugins: {

                        ...commonOptions.plugins,

                        tooltip: {

                            callbacks: {

                                label: function(context) {

                                    return "LKR " +
                                        context.raw.toLocaleString("en-US", {
                                            maximumFractionDigits: 2
                                        });

                                }

                            }

                        }

                    },

                    scales: {

                        ...commonOptions.scales,

                        y: {

                            beginAtZero: true,

                            ticks: {

                                color: "#9CAAC2",

                                callback: function(value) {

                                    return "LKR " +
                                        (value / 1000000).toFixed(1) + "M";

                                }

                            },

                            grid: {
                                color: "rgba(255,255,255,0.07)"
                            }

                        }

                    }

                }

            }

        );


        // =========================================
        // 8. SALES BY CITY
        // =========================================

        const cityChart = new Chart(

            document.getElementById("citySalesChart"),

            {

                type: "bar",

                data: {

                    labels: [],

                    datasets: [

                        {

                            label: "Sales by City (LKR)",

                            data: [],

                            backgroundColor: "rgba(54,201,155,0.75)",

                            hoverBackgroundColor: "#36C99B",

                            borderRadius: 6,

                            borderSkipped: false

                        }

                    ]

                },

                options: {

                    ...commonOptions,

                    plugins: {

                        ...commonOptions.plugins,

                        tooltip: {

                            callbacks: {

                                label: function(context) {

                                    return "LKR " +
                                        context.raw.toLocaleString("en-US", {
                                            maximumFractionDigits: 2
                                        });

                                }

                            }

                        }

                    },

                    scales: {

                        ...commonOptions.scales,

                        y: {

                            beginAtZero: true,

                            ticks: {

                                color: "#9CAAC2",

                                callback: function(value) {

                                    return "LKR " +
                                        (value / 1000000).toFixed(1) + "M";

                                }

                            },

                            grid: {
                                color: "rgba(255,255,255,0.07)"
                            }

                        }

                    }

                }

            }

        );


        // =========================================
        // 9. TOP 10 PRODUCTS
        // =========================================

        const productChart = new Chart(

            document.getElementById("topProductsChart"),

            {

                type: "bar",

                data: {

                    labels: [],

                    datasets: [

                        {

                            label: "Quantity Sold",

                            data: [],

                            backgroundColor: "rgba(236,112,183,0.78)",

                            hoverBackgroundColor: "#EC70B7",

                            borderRadius: 6,

                            borderSkipped: false

                        }

                    ]

                },

                options: {

                    ...commonOptions,

                    plugins: {

                        ...commonOptions.plugins,

                        tooltip: {

                            callbacks: {

                                label: function(context) {

                                    return "Quantity: " +
                                        context.raw.toLocaleString();

                                }

                            }

                        }

                    },

                    scales: {

                        ...commonOptions.scales,

                        y: {

                            beginAtZero: true,

                            ticks: {

                                color: "#9CAAC2",

                                stepSize: 50

                            },

                            grid: {
                                color: "rgba(255,255,255,0.07)"
                            }

                        }

                    }

                }

            }

        );


        // =========================================
        // 10. UPDATE DASHBOARD FUNCTION
        // =========================================

        function updateDashboard() {

            // Selected filter values

            const selectedCity = cityFilter.value;

            const selectedCategory = categoryFilter.value;


            // Filter sales records

            const filteredRecords = salesRecords.filter(record => {

                const matchesCity =
                    selectedCity === "all" ||
                    record.City === selectedCity;

                const matchesCategory =
                    selectedCategory === "all" ||
                    record.Category === selectedCategory;

                return matchesCity && matchesCategory;

            });

currentFilteredRecords = filteredRecords;
            // =====================================
            // CALCULATE KPI VALUES
            // =====================================

            const totalRevenue = filteredRecords.reduce(

                (total, record) =>
                    total + Number(record.TotalSales),

                0

            );


            const totalOrders = filteredRecords.length;


            const totalQuantity = filteredRecords.reduce(

                (total, record) =>
                    total + Number(record.Quantity),

                0

            );


            const averageOrderValue = totalOrders > 0
                ? totalRevenue / totalOrders
                : 0;


            // Display KPI values

            revenueElement.textContent =
                "LKR " + (totalRevenue / 1000000).toFixed(2) + "M";


            ordersElement.textContent =
                totalOrders.toLocaleString();


            averageElement.textContent =
                "LKR " + averageOrderValue.toLocaleString(
                    "en-US",
                    {
                        maximumFractionDigits: 0
                    }
                );


            quantityElement.textContent =
                totalQuantity.toLocaleString();



// =====================================
// UPDATE EXECUTIVE SUMMARY
// =====================================

const summarySelection =
    document.getElementById("summarySelection");

const summaryRevenue =
    document.getElementById("summaryRevenue");

const summaryOrders =
    document.getElementById("summaryOrders");

const summaryMessage =
    document.getElementById("summaryMessage");


summarySelection.textContent =
    (selectedCity === "all" ? "All Cities" : selectedCity) +
    " · " +
    (selectedCategory === "all" ? "All Categories" : selectedCategory);


summaryRevenue.textContent =
    "LKR " + (totalRevenue / 1000000).toFixed(2) + "M";


summaryOrders.textContent =
    totalOrders.toLocaleString();


if (totalOrders === 0) {

    summaryMessage.textContent =
        "No sales transactions match the selected filters. Try another selection.";

} else {

    summaryMessage.textContent =
        "The selected dataset contains " +
        totalOrders.toLocaleString() +
        " orders, generating LKR " +
        totalRevenue.toLocaleString("en-US", {
            maximumFractionDigits: 2
        }) +
        " in revenue, with " +
        totalQuantity.toLocaleString() +
        " units sold.";

}

            // =====================================
            // MONTHLY SALES DATA
            // =====================================

            const monthlySales = {};

            filteredRecords.forEach(record => {

                const month = record.OrderDate.substring(0, 7);

                monthlySales[month] =
                    (monthlySales[month] || 0) +
                    Number(record.TotalSales);

            });


            const monthlyLabels = Object.keys(monthlySales).sort();

            const monthlyValues = monthlyLabels.map(
                month => monthlySales[month]
            );


            monthlyChart.data.labels = monthlyLabels;

            monthlyChart.data.datasets[0].data = monthlyValues;

            monthlyChart.update();


            // =====================================
            // CATEGORY SALES DATA
            // =====================================

            const categorySales = {};

            filteredRecords.forEach(record => {

                const category = record.Category;

                categorySales[category] =
                    (categorySales[category] || 0) +
                    Number(record.TotalSales);

            });


            const categoryEntries = Object.entries(categorySales)
                .sort((a, b) => b[1] - a[1]);


            categoryChart.data.labels = categoryEntries.map(
                item => item[0]
            );

            categoryChart.data.datasets[0].data = categoryEntries.map(
                item => item[1]
            );

            categoryChart.update();


            // =====================================
            // CITY SALES DATA
            // =====================================

            const citySales = {};

            filteredRecords.forEach(record => {

                const city = record.City;

                citySales[city] =
                    (citySales[city] || 0) +
                    Number(record.TotalSales);

            });


            const cityEntries = Object.entries(citySales)
                .sort((a, b) => b[1] - a[1]);


            cityChart.data.labels = cityEntries.map(
                item => item[0]
            );

            cityChart.data.datasets[0].data = cityEntries.map(
                item => item[1]
            );

            cityChart.update();


            // =====================================
            // TOP 10 PRODUCTS DATA
            // =====================================

            const productSales = {};

            filteredRecords.forEach(record => {

                const product = record.ProductName;

                productSales[product] =
                    (productSales[product] || 0) +
                    Number(record.Quantity);

            });


            const topProducts = Object.entries(productSales)

                .sort((a, b) => b[1] - a[1])

                .slice(0, 10);


            productChart.data.labels = topProducts.map(
                item => item[0]
            );


            productChart.data.datasets[0].data = topProducts.map(
                item => item[1]
            );


            productChart.update();


            // =====================================
            // CONSOLE INFORMATION
            // =====================================

            console.log(
                "Dashboard updated successfully.",
                "Filtered records:",
                filteredRecords.length
            );

        }


        // =========================================
        // 11. FILTER EVENT LISTENERS
        // =========================================

        cityFilter.addEventListener(
            "change",
            updateDashboard
        );


        categoryFilter.addEventListener(
            "change",
            updateDashboard
        );


        // =========================================
        // 12. RESET FILTERS
        // =========================================

        resetFilters.addEventListener("click", function() {

            cityFilter.value = "all";

            categoryFilter.value = "all";

            updateDashboard();

        });


// =========================================
// 13. EXPORT FILTERED SALES REPORT
// =========================================

const exportCSV = document.getElementById("exportCSV");

exportCSV.addEventListener("click", function() {

    if (currentFilteredRecords.length === 0) {

        alert("No sales records available to export.");

        return;

    }

    // CSV column headings

    const headers = Object.keys(currentFilteredRecords[0]);

    // Convert records into CSV rows

    const csvRows = currentFilteredRecords.map(record => {

        return headers.map(header => {

            const value = record[header] ?? "";

            // Escape double quotes and protect CSV formatting

            return '"' +
                String(value).replace(/"/g, '""') +
                '"';

        }).join(",");

    });

    // Create complete CSV content

    const csvContent = [
        headers.join(","),
        ...csvRows
    ].join("\r\n");

    // Add UTF-8 BOM for spreadsheet compatibility

    const blob = new Blob(
        ["\uFEFF" + csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    // Create temporary download link

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "Retail_Sales_Report.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    console.log("CSV report exported successfully.");

});

        // =========================================
        // 13. INITIAL DASHBOARD DISPLAY
        // =========================================

        updateDashboard();


        console.log("All dashboard charts loaded successfully.");

        console.log("Interactive filters are working.");

    })


    // =========================================
    // 14. ERROR HANDLING
    // =========================================

    .catch(error => {

        console.error(
            "Dashboard loading error:",
            error
        );

    });
