var found = false;
var first_name = "ajay";
var scores = [10, 20, 30, 40, 50];
console.log(found);
console.log(first_name);
scores.forEach(function (score) {
    console.log(score);
});
var sum = scores.reduce(function (acc, currentValue) {
    return acc + currentValue;
}, 0);
