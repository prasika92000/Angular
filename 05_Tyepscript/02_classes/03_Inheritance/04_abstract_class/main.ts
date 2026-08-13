import { Shape } from "./shape";
import {Circle  } from "./circle";
import {  Rectangle} from "./rectangle";

let circle=new Circle(10,20,30);
let rectangle=new Rectangle(10,20,30,40);

let shapes : Shape[]=[];

shapes.push(circle);
shapes.push(rectangle);

shapes.forEach(shape=>{
    console.log(shape.getInfo());
    console.log(shape.calculateArea());
    console.log("----------------");
})