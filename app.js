const results = document.getElementById("results");

function test(name, fn) {
  try {
    fn();
    results.innerHTML += `<p class="pass">✔ ${name}</p>`;
  } catch (e) {
    results.innerHTML += `<p class="fail">✖ ${name} → ${e.message}</p>`;
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const capitalizeText = (input) => {
  if (typeof input !== "string"){
    throw new TypeError("parameter should be string")
  }
  return input.toUpperCase();
};

const createArray = (number) => Array.from(Array(number).keys());

let obj = {id:1};
let obj1 = {x:obj};
let obj2 = {x:obj};

function CheckPositivity(x){
  return x > 0;
}

function MathUtils() {}

MathUtils.prototype.sum = function (n1, n2) {
  if(arguments.length !== 2) throw new Error("enter 2 params");
  if(typeof n1 !== "number" || typeof n2 !== "number") throw new Error("numbers only");
  return n1 + n2;
};

MathUtils.sub = function(n1,n2){
  return n1 - n2;
}

function Mult(x){
  return x * 2;
}

let obj3 = {a: {b: [{x: 1}]}};