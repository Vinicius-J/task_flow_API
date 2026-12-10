const { describe, test } = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");

const FindAllTasksService = require("../../../src/services/FindAllTasksService");

describe("FindAllTasksService", () => {
  test("shoul return all tasks", async () => {
    const exampleTasks = [
      { id: crypto.randomUUID(), task: "Task 1", completed: false },
      { id: crypto.randomUUID(), task: "Task 2", completed: true },
    ];

    const repository = {
      findAll: async () => {
        return exampleTasks;
      },
    };

    const service = FindAllTasksService(repository);

    const tasks = await service.execute();

    await assert.deepEqual(tasks, exampleTasks);
  });

  test("should return an empty array when there are not tasks in the repository", async () => {
    const repository = {
      findAll: async () => {
        return [];
      },
    };

    const service = FindAllTasksService(repository);

    const emptyRepository = await service.execute();

    assert.deepEqual(emptyRepository, []);
  });

  test("should propagate repository errors", async () => {
    const expectedError = new Error("Database error");

    const repository = {
      findAll: async () => {
        throw expectedError;
      },
    };

    const service = FindAllTasksService(repository);

    await assert.rejects(service.execute(), expectedError);
  });
});
