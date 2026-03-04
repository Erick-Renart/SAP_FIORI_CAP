//const { Fragment } = require("react/jsx-runtime");

sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/ui/core/Fragment"
], 
(Controller,MessageBox,Fragment) => {
    "use strict";

    return Controller.extend("app104.controller.home_view_104", {
        onInit: function() {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.getRoute("Routedashboard").attachPatternMatched(this._onObjectMatched,this);
            //initialize the model
            var oUserModel = new sap.ui.model.json.JSONModel();
            this.getView().setModel(oUserModel, "oUserModel");
        },
        _onObjectMatched: function(oEvent){
            var user_name=oEvent.getParameter("arguments").name;
            var pass_word=oEvent.getParameter("arguments").pass;
            var oUserModel = this.getView().getModel("oUserModel");
            oUserModel.setProperty("/username",user_name)
            oUserModel.setProperty("/password",pass_word)
        },
        loginButton: function(){
            let username = this.getView().byId("input1").getValue();
            let password = this.getView().byId("input2").getValue();
            if(username == '' || password == ''){
                MessageBox.error("Invalid Username/Password");
            }
            else{
                let oModel = this.getView().getModel();
                oModel.read("/Employees",{
                    filters: [
                        new sap.ui.model.Filter("FirstName",sap.ui.model.FilterOperator.EQ, username),
                        new sap.ui.model.Filter("Extension",sap.ui.model.FilterOperator.EQ, password)
                    ],
                    success: function(oData){
                        if(oData.results.length > 0){
                            MessageBox.success("correct credentials");
                            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                            oRouter.navTo("Routedashboard",{
                                name:username,
                                pass:password
                        });
                        }
                        else{
                            MessageBox.error("Incorrect Username/Password")
                        }
                    }.bind(this),
                    error: function(oError){
                        MessageBox.error("Failed to fetch data from Northwind Service")
                    }
                })
            }
        },
        profile_dropdown: function(){
            var oView = this.getView(),
            oButton = oView.byId("profile_button");
            if(!this._oMenuFragment){
                this._oMenuFragment = Fragment.load({
                    id:oView.getId(),
                    name: "app104.view.profile_dropdown",
                    controller:this
                }).then(function(oMenu){
                    oMenu.openBy(oButton);
                    this._oMenuFragment = oMenu;
                    return this._oMenuFragment;
                }.bind(this));
            }else{
                this._oMenuFragment.openBy(oButton);
            }
        },
        logout: function(){
                var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                oRouter.navTo("Routehome_view_104");
        }
    });
});