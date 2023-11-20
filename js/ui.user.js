(function ($) {

    $.widget('ui.user', $.ui.template, {
        page: "./html/user.html",
        backend: null,
        action: 'view',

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

            // Page-specific initialization for the user page
            this.element.find('#user').html('<h1>' + this.action + ' user</h1>');
        }
    });
})(jQuery);