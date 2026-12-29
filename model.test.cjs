const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate("https://trail.example/").count, 1));
test("same origin", () =>
  assert.equal(calculate("https://a.example/\nhttps://b.example/\nhttp://a.example/").count, 1));
test("escape ampersand", () =>
  assert.match(calculate("https://example.com/?a=1&b=2").text, /&amp;b/));
test("skip fragments", () => assert.equal(calculate("https://a.example/#a").text, ""));
test("normalize and deduplicate", () =>
  assert.equal(calculate("https://a.example/\nhttps://A.example").count, 1));
