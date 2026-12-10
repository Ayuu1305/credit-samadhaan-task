import assert from "node:assert/strict";
import { calcEmi, validate } from "./emi.ts";

const a = calcEmi(100000, 12, 12);
assert(Math.abs(a.emi - 8884.88) < 0.01, "12% / 12m EMI");
assert(Math.abs(a.totalInterest - 6618.55) < 0.01, "total interest");
assert.equal(calcEmi(1200, 0, 12).emi, 100, "0% rate");
assert.equal(Object.keys(validate({ amount: 0, rate: -1, months: 1.5 })).length, 3, "validation");
assert.equal(Object.keys(validate({ amount: 5e5, rate: 8.5, months: 60 })).length, 0, "valid input");
console.log("emi checks passed");
