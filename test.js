// Problem 1
test("capitalize string", () => {
  assert(capitalizeText("hamada") === "HAMADA", "not capitalized");
});

test("throw error on number", () => {
  let errorThrown = false;
  try {
    capitalizeText(12);
  } catch(e) {
    errorThrown = true;
  }
  assert(errorThrown, "no error thrown");
});

// Problem 2
test("create array", () => {
  let arr = createArray(3);
  assert(Array.isArray(arr), "not array");
  assert(arr.length === 3, "wrong length");
  assert(arr.includes(1), "missing element");
});

// async test
setTimeout(() => {
  test("delayed test", () => {
    assert(JSON.stringify(createArray(2)) === JSON.stringify([0,1]), "wrong array");
  });
}, 2000);

// Problem 3
test("objects deep equal", () => {
  assert(JSON.stringify(obj1) === JSON.stringify(obj2), "not equal");
});

// Problem 4
test("positivity", () => {
  assert(CheckPositivity(4) === true, "4 should be true");
  assert(CheckPositivity(-1) === false, "-1 should be false");
  assert(CheckPositivity(0) === false, "0 should be false");
});

// Problem 5
test("MathUtils functions", () => {
  let m = new MathUtils();
  assert(typeof m.sum === "function", "sum missing");
  assert(typeof MathUtils.sub === "function", "sub missing");
});

test("MathUtils instance", () => {
  let m = new MathUtils();
  assert(m instanceof MathUtils, "not instance");
});

test("MathUtils validation", () => {
  let m = new MathUtils();
  let error = false;
  try { m.sum(1); } catch(e){ error = true; }
  assert(error, "no error for params");
});

// Problem 6
test("Mult positive", () => {
  assert(Mult(5) > 0, "result not positive");
});

// Problem 7
test("nested object", () => {
  assert(JSON.stringify(obj3.a.b).includes('"x":1'), "not found");
});