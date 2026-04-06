sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/ValueState"
], (Controller,MessageToast, JSONModel, ValueState) => {
    "use strict";

    return Controller.extend("demo.practice.ux402practice.controller.View3", {

        onInit : function () {
            var oModel = new JSONModel({
                inputText: "",
                length : 0
            });
            this.getView().setModel(oModel);
            this.maxLength =10;
        },
        
        onLiveChange : function(oEvent) {
            var sValue = oEvent.getParameter("value");
            var oInput = this.byId("inputFields");

            this.getView().getModel().setProperty("/length", sValue.length);

            if (sValue.length > this.maxLength) {
                oInput.setValueState(ValueState.Error);
                oInput.setValueStateText("Zyada over na ho samjhe");
            } else {
                oInput.setValueState(ValueState.Success);
                oInput.setValueStateText("Good Boy");
            }

        },
        onSubmit : function (){
            MessageToast.show("Good Boy");
        }
    });
});