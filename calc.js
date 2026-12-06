/*
 * Petrol vs CNG cost over the years you keep the car.
 * Works in the browser (window.carCost) and in Node (require) for tests.
 */
(function (root) {
  "use strict";

  function compare(input) {
    var years = input.years;
    var fuelPetrol = input.petrolPrice * (input.kmPerYear / input.petrolMileage) * years;
    var fuelCng = input.cngPrice * (input.kmPerYear / input.cngMileage) * years;
    var extraForCng = input.priceCng - input.pricePetrol;
    // Buying petrol leaves the CNG premium in an FD; count its simple interest.
    var interest = (extraForCng * input.fdRate * years) / 100;

    var petrolTotal = input.pricePetrol + fuelPetrol - interest;
    var cngTotal = input.priceCng + fuelCng;
    var saving = Math.abs(petrolTotal - cngTotal);

    return {
      petrol: { price: input.pricePetrol, fuel: fuelPetrol, interest: interest, total: petrolTotal },
      cng: { price: input.priceCng, fuel: fuelCng, total: cngTotal },
      better: cngTotal < petrolTotal ? "CNG" : petrolTotal < cngTotal ? "Petrol" : "Either",
      saving: saving,
      // km a year where both cost the same (null if CNG never pays back)
      breakEvenKmPerYear: breakEven(input, interest)
    };
  }

  function breakEven(input, interest) {
    var perKmSaving = input.petrolPrice / input.petrolMileage - input.cngPrice / input.cngMileage;
    if (!(perKmSaving > 0) || !(input.years > 0)) return null;
    var extraCost = input.priceCng - input.pricePetrol + interest;
    return Math.max(0, extraCost / (perKmSaving * input.years));
  }

  var api = { compare: compare };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.carCost = api;
})(this);
