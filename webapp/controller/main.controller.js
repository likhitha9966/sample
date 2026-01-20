sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("project6.controller.main", {
        onInit: function() {
            var oData={
                subscribe: true,
                country:"IN"
            };
            var oModel = new sap.ui.model.json.JSONModel(oData);
            this.getView().setModel(oModel);
        }
    });
});