const { describe, test } = require("node:test");
const assert = require("node:assert/strict");

const makeCreateTaskService = require("../../../src/factories/makeCreateTaskService");

describe("makeCreateTaskService", () => {
  test("should return a CreateTaskService instance", () => {
    const service = makeCreateTaskService();

    assert.equal(typeof service.execute, "function");
  });

  test("should create a task", async () => {
    const service = makeCreateTaskService();

    const result = await service.execute("Task 1");

    assert.equal(typeof result.id, "string");
    assert.equal(result.task, "Task 1");
    assert.equal(result.completed, false);
  });
});
