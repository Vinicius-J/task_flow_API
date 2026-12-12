const { describe, test } = require("node:test");
const assert = require("node:assert/strict");

const makeFindTaskByIdService = require("../../../src/factories/makeFindTaskByIdService");

describe("makeFindTaskByIdService", () => {
  test("should retunr a FindAllTasksService instance", () => {
    const service = makeFindTaskByIdService();

    assert.equal(typeof service.execute, "function");
  });
});
