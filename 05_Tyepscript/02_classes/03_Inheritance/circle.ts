import { Shape } from "./shape";

export class Circle extends Shape{
    constructor(thex:number,they:number,private _radius:number){
        super(thex,they);
    }

    public getInfo(): string {
        return super.getInfo()+`radius: ${this._radius}`
    }
}