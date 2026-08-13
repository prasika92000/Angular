import { Shape } from "./shape";

export class Rectangle extends Shape{
    constructor(thex:number,they:number,private _height:number,private _width:number){
        super(thex,they);
    }

    public getInfo(): string {
        // console.log("Height:"+this._height);
        // console.log("Width:"+this._width);
        
        return super.getInfo()+`height:${this._height} and width:${this._width}`
    }
    public calculateArea(): number {
        return this._height*this._width;
    }
}