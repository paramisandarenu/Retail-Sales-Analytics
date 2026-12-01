
console.log("Retail Sales Dashboard JavaScript is connected.");

fetch("dashboard_data.json")

    .then(response => {

        if (!response.ok) {
            throw new Error("Could not load dashboard_data.json");
        }

        return response.json();

    })

    .then(data => {

        // =====================================
        // 1. GET HTML ELEMENTS
        // =====================================

        const cityFilter = document.getElementById("cityFilter");
        const categoryFilter = document.getElementById("categoryFilter");
        const resetFilters = document.getElementById("resetFilters");

        const revenueElement = document.getElementById("totalRevenue");
        const ordersElement = document.getElementById("totalOrders");
        const averageElement = document.getElementById("averageOrder");
        const quantityElement = document.getElementById("totalQuantity");


        // =====================================
        // 2. GET ORIGINAL SALES RECORDS
        // =====================================

        const salesRecords = data.records;

        if (!Array.isArray(salesRecords) || salesRecords.length === 0) {
            throw new Error("No detailed sales records found in JSON data.");
        }


        // =====================================
        // 3. POPULATE FILTER DROPDOWNS
        // =====================================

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


        // =====================================
        // 4. CREATE CHARTS
        // =====================================

        const monthlyChart = new Chart(
            document.getElementById("monthlySalesChart"),
            {
                type: "line",

                data: {
                    labels: [],
                    datasets: [{
                        label: "Monthly Sales (LKR)",
                        data: [],
                        borderWidth: 3,
                        tension: 0.3,
                        fill: false,
                        pointRadius: 5,
                        pointHoverRadius: 8,
                        pointHitRadius: 15
                    }]
                },

                options: {
                    responsive: true,
                    maintainAspectRatio: false,

                    interaction: {
                        mode: "index",
                        intersect: false
                    },

                    plugins: {
                        legend: {
                            display: true
                        }
                    },

                    scales: {
                        y: {
                            beginAtZero: true,

                            ticks: {
                                callback: value =>
                                    "LKR " + (value / 1000000).toFixed(1) + "M"
                            }
                        }
                    }
                }
            }
        );


        const categoryChart = new Chart(
            document.getElementById("categorySalesChart"),
            {
                type: "bar",

                data: {
                    labels: [],
                    datasets: [{
                        label: "Sales by Category (LKR)",
                        data: [],
                        borderWidth: 1
                    }]
                },

                options: {
                    responsive: true,
                    maintainAspectRatio: false,

                    plugins: {
                        legend: {
                            display: true
                        },

                        tooltip: {
                            callbacks: {
                                label: context =>
                                    "LKR " + context.raw.toLocaleString("en-US")
                            }
                        }
                    },

                    scales: {
                        y: {
                            beginAtZero: true,

                            ticks: {
                                callback: value =>
                                    "LKR " + (value / 1000000).toFixed(1) + "M"
                            }
                        }
                    }
                }
            }
        );


        const cityChart = new Chart(
            document.getElementById("citySalesChart"),
            {
                type: "bar",

                data: {
                    labels: [],
                    datasets: [{
                        label: "Sales by City (LKR)",
                        data: [],
                        borderWidth: 1
                    }]
                },

                options: {
                    responsive: true,
                    maintainAspectRatio: false,

                    plugins: {
                        legend: {
                            display: true
                        },

                        tooltip: {
                            callbacks: {
                                label: context =>
                                    "LKR " + context.raw.toLocaleString("en-US")
                            }
                        }
                    },

                    scales: {
                        y: {
                            beginAtZero: true,

                            ticks: {
                                callback: value =>
                                    "LKR " + (value / 1000000).toFixed(1) + "M"
                            }
                        }
                    }
                }
            }
        );


        const productChart = new Chart(
            document.getElementById("topProductsChart"),
            {
                type: "bar",

                data: {
                    labels: [],
                    datasets: [{
                        label: "Quantity Sold",
                        data: [],
                        borderWidth: 1
                    }]
                },

                options: {
                    responsive: true,
                    maintainAspectRatio: false,

                    plugins: {
                        legend: {
                            display: true
                        },

                        tooltip: {
                            callbacks: {
                                label: context =>
                                    "Quantity: " + context.raw.toLocaleString()
                            }
                        }
                    },

                    scales: {
                        y: {
                            beginAtZero: true,

                            ticks: {
                                stepSize: 50
                            }
                        }
                    }
                }
            }
        );


        // =====================================
        // 5. UPDATE DASHBOARD
        // =====================================

        function updateDashboard() {

            // Get selected filter values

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


            // =================================
            // CALCULATE KPI VALUES
            // =================================

            const totalRevenue = filteredRecords.reduce(
                (total, record) => total + Number(record.TotalSales),
                0
            );

            const totalOrders = filteredRecords.length;

            const totalQuantity = filteredRecords.reduce(
                (total, record) => total + Number(record.Quantity),
                0
            );

            const averageOrderValue =
                totalOrders > 0 ? totalRevenue / totalOrders : 0;


            // Display KPI values

            revenueElement.textContent =
                "LKR " + (totalRevenue / 1000000).toFixed(2) + "M";

            ordersElement.textContent =
                totalOrders.toLocaleString();

            averageElement.textContent =
                "LKR " + averageOrderValue.toLocaleString(
                    "en-US",
                    { maximumFractionDigits: 0 }
                );

            quantityElement.textContent =
                totalQuantity.toLocaleString();


            // =================================
            // MONTHLY SALES TREND
            // =================================

            const monthlySales = {};

            filteredRecords.forEach(record => {

                const month = record.OrderDate.substring(0, 7);

                monthlySales[month] =
                    (monthlySales[month] || 0) + Number(record.TotalSales);

            });

            const monthlyLabels = Object.keys(monthlySales).sort();

            const monthlyValues = monthlyLabels.map(
                month => monthlySales[month]
            );

            monthlyChart.data.labels = monthlyLabels;
            monthlyChart.data.datasets[0].data = monthlyValues;

            monthlyChart.update();


            // =================================
            // SALES BY CATEGORY
            // =================================

            const categorySales = {};

            filteredRecords.forEach(record => {

                const category = record.Category;

                categorySales[category] =
                    (categorySales[category] || 0) + Number(record.TotalSales);

            });

            const categoryLabels = Object.keys(categorySales);

            const categoryValues = categoryLabels.map(
                category => categorySales[category]
            );

            categoryChart.data.labels = categoryLabels;
            categoryChart.data.datasets[0].data = categoryValues;

            categoryChart.update();


            // =================================
            // SALES BY CITY
            // =================================

            const citySales = {};

            filteredRecords.forEach(record => {

                const city = record.City;

                citySales[city] =
                    (citySales[city] || 0) + Number(record.TotalSales);

            });

            const cityLabels = Object.keys(citySales);

            const cityValues = cityLabels.map(
                city => citySales[city]
            );

            cityChart.data.labels = cityLabels;
            cityChart.data.datasets[0].data = cityValues;

            cityChart.update();


            // =================================
            // TOP 10 PRODUCTS
            // =================================

            const productSales = {};

            filteredRecords.forEach(record => {

                const product = record.ProductName;

                productSales[product] =
                    (productSales[product] || 0) + Number(record.Quantity);

            });

            const topProducts = Object.entries(productSales)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 10);

            productChart.data.labels = topProducts.map(
                product => product[0]
            );

            productChart.data.datasets[0].data = topProducts.map(
                product => product[1]
            );

            productChart.update();


            // Console information

            console.log(
                "Dashboard updated. Filtered records:",
                filteredRecords.length
            );

        }


        // =====================================
        // 6. FILTER EVENT LISTENERS
        // =====================================

        cityFilter.addEventListener("change", updateDashboard);

        categoryFilter.addEventListener("change", updateDashboard);


        // =====================================
        // 7. RESET FILTERS
        // =====================================

        resetFilters.addEventListener("click", function() {

            cityFilter.value = "all";
            categoryFilter.value = "all";

            updateDashboard();

        });


        // =====================================
        // 8. INITIAL DASHBOARD DISPLAY
        // =====================================

        updateDashboard();

        console.log("Interactive dashboard loaded successfully.");

    })


    // =====================================
    // ERROR HANDLING
    // =====================================

    .catch(error => {

        console.error("Dashboard loading error:", error);

    });
