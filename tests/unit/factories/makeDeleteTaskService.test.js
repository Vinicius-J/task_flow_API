const { describe, test } = require("node:test");
const assert = require("node:assert/strict");

const makeDeleteTaskService = require("../../../src/factories/makeDeleteTaskService");

describe("makeDeleteTaskService", () => {
  test("should return a DeleteTaskService instance", () => {
    const service = makeDeleteTaskService();

    assert.equal(typeof service.execute, "function");
  });
});
