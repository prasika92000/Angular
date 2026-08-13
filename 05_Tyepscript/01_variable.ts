let found:boolean=false; 
let first_name:string="ajay"; 
let scores:number[]=[10,20,30,40,50]; 
 
console.log(found); 
console.log(first_name); 
 
scores.forEach(score=>{ 
    console.log(score); 
}); 
 
let sum:number=scores.reduce((acc,currentValue)=>{ 
    return acc+currentValue 
},0);
