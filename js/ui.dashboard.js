(function ($) {
    $.widget('ui.dashboard', $.ui.template, {
        page: "./html/dashboard.html",
        backend: null,

        _init: function () {
            this._super();

            // Vérifier les prérequis
            if (!this.backend) {
                console.error("No backend defined");
            }
        },

        destroy: function () {
            this._super();
        },

        _onPageLoaded: function () {
            // Retrieve and display user statistics using ui.backend.js
            this.displayUserStats();
        },

        displayUserStats: function () {
            var self = this;
            // Call the getUsersStats function from ui.backend.js
            this.backend.getUsersStats()
                .done(function (stats) {
                    // Display the statistics on the dashboard page
                    self.renderStatsChart(stats);
                })
                .fail(function (error) {
                    // Handle any errors that occur during the AJAX request
                    console.error('Error fetching user stats:', error);
                });
        },

        renderStatsChart: function (statsData) {

            // Extract data from the statsData object
            var countries = statsData.countryStats.map(function (stat) {
                return stat.country;
            });

            var maleCounts = statsData.countryStats.map(function (stat) {
                return stat.maleCount;
            });

            var femaleCounts = statsData.countryStats.map(function (stat) {
                return stat.femaleCount;
            });

            // Create a data object for the chart
            var chartData = {
                labels: countries,
                datasets: [
                    {
                        label: 'Male Count',
                        backgroundColor: 'rgba(54, 162, 235, 0.6)',
                        data: maleCounts
                    },
                    {
                        label: 'Female Count',
                        backgroundColor: 'rgba(255, 99, 132, 0.6)',
                        data: femaleCounts
                    }
                ]
            };

            var canvas = this.element.find('#statsChartContainer')[0]; // Access the canvas element using jQuery [0]
            var ctx = canvas.getContext('2d');
            // Create the new chart
            var statsChart = new Chart(ctx, {
                type: 'bar',
                data: chartData,
                options: {
                    scales: {
                        y: {
                            beginAtZero: true,
                            title: {
                                display: true,
                                text: 'Count'
                            }
                        }
                    },
                    plugins: {
                        legend: {
                            display: true,
                            position: 'top'
                        }
                    }
                }
            });

            // Store the chart instance as a data attribute on the canvas
            //canvas.data('chart', statsChart);
        }
    });
})(jQuery);
