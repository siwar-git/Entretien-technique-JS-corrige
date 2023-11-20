$.widget('ui.users', $.ui.template, {
    page: "./html/users.html",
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

        // Page-specific initialization for the users page
        this.element.find('#users').html('<h1>List of users</h1>');
        this.fetchUsers();
    },

    fetchUsers: function () {
        var self = this;
        // Use this.backend.getUsers() to fetch user data
        this.backend.getUsers()
            .done(function (data) {
                // Clear the table body
                self.element.find('#table-users tbody').empty();

                // Iterate through the user data and populate the table
                $.each(data, function (index, user) {
                    var row = '<tr>' +
                        '<td>' + user.firstname + '</td>' +
                        '<td>' + user.lastname + '</td>' +
                        '<td>' + user.country + '</td>' +
                        '<td>' + user.gender + '</td>' +
                        '</tr>';
                    $('#table-users tbody').append(row);
                });
            })
            .fail(function () {
                // Handle error
                console.error('Failed to fetch user data.');
            });
    }

});