# Petrol or CNG? Car cost calculator

Live at **[car.splk.in](https://car.splk.in)**.

Compares the full cost of a petrol car and its CNG version over the years you keep it:

- **Car price:** the on-road price of each model.
- **Fuel:** price per litre or kg, mileage and how far you drive.
- **FD interest:** buying petrol leaves the CNG premium in a fixed deposit, so its interest counts in petrol's favour.

It also shows how many km a year you need to drive for CNG to pay off.

## Run locally

It's one static page with no dependencies. Open `index.html`, or:

```bash
python3 -m http.server 8000
```

## Test

```bash
node --test
```

The calculation lives in `calc.js` and is tested in `test/calc.test.js`.
