/*global QUnit*/

sap.ui.define([
	"app104/controller/home_view_104.controller"
], function (Controller) {
	"use strict";

	QUnit.module("home_view_104 Controller");

	QUnit.test("I should test the home_view_104 controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
