import test from "node:test";
import assert from "node:assert/strict";
import { calculateFunnel } from "../dist/index.js";

test("calculates a commercial funnel", () => {
  const result = calculateFunnel({ visits: 10000, leadRate: 0.05, closeRate: 0.08, spend: 2000000, ticket: 350000 });
  assert.equal(result.leads, 500);
  assert.equal(result.sales, 40);
  assert.equal(result.revenue, 14000000);
  assert.equal(result.roas, 7);
});