(function ($) {

    $.widget('ui.user', $.ui.template, {
        page: "./html/user.html",
        backend: null,
        action: 'view',

        _init: function () {
            this._super();

            // Check prerequisites
            if (!this.backend) {
                console.error("No backend defined");
            }
        },

        destroy: function () {
            this._super();
        },

        _onPageLoaded: function () {
            var self = this;

            // Page-specific initialization for the user page
            var userContainer = this.element.find('#user');
            userContainer.html('<h1>' + this.action + ' user</h1>');

            // Load form from user.html if action is 'add'
            if (this.action === 'add') {
                this.displayForm(userContainer);
            }
        },

        displayForm: function (container) {
            var self = this;

            container.append('<div id="addUserFormContainer"></div>');
            $('#addUserFormContainer').load(this.page + ' form#addUserForm', function () {
                
                $('#addUserForm').submit(function (event) {
                    event.preventDefault();

                    // Collect form data
                    var userData = {
                        firstname: $('#firstname').val(),
                        lastname: $('#lastname').val(),
                        age: $('#age').val(),
                        country: $('#country').val(),
                        gender: $('#gender').val()
                    };

                    // Call backend to add user
                    self.backend.addUser(userData);
                });
            });
        },

    });
})(jQuery);
