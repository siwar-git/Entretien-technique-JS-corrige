$.widget("ui.template", {
    page: null,

    _init: function () {
        // Verify that ui is defined
        if (!this.page) {
            console.warn("widget " + this.widgetFullName + " has no template (neither this.page nor this.html_template is defined)");
        }

        // Verify that _onPageLoaded() method is implemented in children
        if (!this["_onPageLoaded"]) {
            console.error("widget " + this.widgetFullName + " must implement _onPageLoaded() method");
        }
        //Copy the options as parameters of the widget systematically
        for (var i in this.options) {
            if (typeof i != "undefined") {
                this[i] = this.options[i];
            }
        }

        this.loadTemplate();
    },

    loadTemplate: function () {
        if (this.page) {
            $.ajax(this.page, {
                dataType: "text",
                mimeType: "text/plain; charset=utf-8",
                success: $.proxy(this, "_onTemplateLoaded") // Use $.proxy to maintain the correct context
            });
        }
    },

    _onTemplateLoaded: function (templateContent) {
        // Process the loaded template content here
        // You can implement any logic needed for handling the loaded template
        this.element.html(templateContent);
        // After processing, call the _onPageLoaded method
        this._onPageLoaded();
    }

});
