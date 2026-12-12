const { describe, test } = require("node:test");
const assert = require("node:assert/strict");

const makeUpdateTaskService = require("../../../src/factories/makeUpdateTaskService");

describe("makeUpdateTaskService", () => {
  test("should retunr a FindAllTasksService instance", () => {
    const service = makeUpdateTaskService();

    assert.equal(typeof service.execute, "function");
  });
});
