const test = require("node:test");
const assert = require("node:assert/strict");
const { compare } = require("../calc.js");

const defaults = {
  pricePetrol: 1500000, priceCng: 1570000, petrolPrice: 96, cngPrice: 76,
  petrolMileage: 14.5, cngMileage: 24, kmPerYear: 10000, fdRate: 8, years: 5,
};

test("page defaults: CNG is cheaper", () => {
  const r = compare(defaults);
  assert.equal(Math.round(r.petrol.fuel), 331034);   // 96 x 10000/14.5 x 5
  assert.equal(Math.round(r.cng.fuel), 158333);      // 76 x 10000/24 x 5
  assert.equal(r.petrol.interest, 28000);            // 70000 x 8% x 5
  assert.equal(Math.round(r.petrol.total), 1803034);
  assert.equal(Math.round(r.cng.total), 1728333);
  assert.equal(r.better, "CNG");
  assert.equal(Math.round(r.saving), 74701);
});

test("CNG fuel uses the CNG price and the CNG car's price", () => {
  const r = compare({ ...defaults, cngPrice: 0, priceCng: 2000000 });
  assert.equal(r.cng.fuel, 0);
  assert.equal(r.cng.total, 2000000);
});

test("low driving makes petrol the better choice", () => {
  const r = compare({ ...defaults, kmPerYear: 2000 });
  assert.equal(r.better, "Petrol");
});

test("break-even km gives equal totals", () => {
  const be = compare(defaults).breakEvenKmPerYear;
  const r = compare({ ...defaults, kmPerYear: be });
  assert.ok(Math.abs(r.petrol.total - r.cng.total) < 1e-6);
  assert.ok(compare({ ...defaults, kmPerYear: be + 100 }).better === "CNG");
  assert.ok(compare({ ...defaults, kmPerYear: be - 100 }).better === "Petrol");
});

test("no break-even when CNG costs more per km", () => {
  const r = compare({ ...defaults, cngPrice: 200 });
  assert.equal(r.breakEvenKmPerYear, null);
  assert.equal(r.better, "Petrol");
});

test("equal totals say Either", () => {
  const r = compare({ ...defaults, priceCng: 1500000, cngPrice: 96, cngMileage: 14.5 });
  assert.equal(r.better, "Either");
  assert.equal(r.saving, 0);
});
