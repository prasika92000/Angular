"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var circle_1 = require("./circle");
var rectangle_1 = require("./rectangle");
var circle = new circle_1.Circle(10, 20, 30);
var rectangle = new rectangle_1.Rectangle(10, 20, 30, 40);
var shapes = [];
shapes.push(circle);
shapes.push(rectangle);
shapes.forEach(function (shape) {
    console.log(shape.getInfo());
    console.log(shape.calculateArea());
    console.log("----------------");
});
