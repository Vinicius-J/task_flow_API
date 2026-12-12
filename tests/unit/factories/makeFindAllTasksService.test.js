const { describe, test } = require("node:test");
const assert = require("node:assert/strict");

const makeFindAllTasksService = require("../../../src/factories/makeFindAllTasksService");

describe("makeFindAllTasksService", () => {
  test("should retunr a FindAllTasksService instance", () => {
    const service = makeFindAllTasksService();

    assert.equal(typeof service.execute, "function");
  });
});
