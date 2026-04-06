sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/ValueState"
], (Controller,MessageToast, JSONModel, ValueState) => {
    "use strict";

    return Controller.extend("demo.practice.ux402practice.controller.View4", {

        onInit : function () {
            var oModel = new JSONModel({
                password: "",
                inputType: "Password",
                length : 0,
                buttonText: "Show password"
            });
            this.getView().setModel(oModel);
            
        },
        
        onTogglePassword : function() {
            var oModel = this.getView().getModel();
            var sCurrentType = oModel.getProperty("/inputType");

            

            if (sCurrentType === "Password") {
                oModel.setProperty("/inputType","Text");
                oModel.setProperty("/buttonText","hide Password");
            } else {
                oModel.setProperty("/inputType", "Password");
                oModel.setProperty("/buttonText", "Show Password");
            }

        },
        onSubmit : function (){
            MessageToast.show("Good Boy");
        }
    });
});