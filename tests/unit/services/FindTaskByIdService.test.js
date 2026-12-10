const { describe, test } = require("node:test");
const assert = require("node:assert/strict");

const FindTaskByIdService = require("../../../src/services/FindTaskByIdService");

describe("FindTaskByIdService", () => {
  test("should return a task", async () => {
    let tasks = [
      { id: "task-1", task: "Task1", completed: false },
      { id: "task-2", task: "Task2", completed: false },
      { id: "task-3", task: "Task3", completed: false },
      { id: "task-4", task: "Task4", completed: false },
      { id: "task-5", task: "Task5", completed: false },
    ];

    const repository = {
      findById: async (id) => {
        return await tasks.find((task) => task.id === String(id));
      },
    };

    const service = FindTaskByIdService(repository);

    const task = await service.execute("task-2");

    assert.deepEqual(task, tasks[1]);
  });

  test("should reject when does not exist task", async () => {
    const repository = {
      findById: async (id) => undefined,
    };

    const service = FindTaskByIdService(repository);

    await assert.rejects(service.execute("nonexistentid"), {
      message: "Task not found",
    });
  });

  test("should propagate repository errors", async () => {
    const expectedError = new Error("Database error");

    const repository = {
      findById: async (id) => {
        throw expectedError;
      },
    };

    const service = FindTaskByIdService(repository);

    await assert.rejects(service.execute("nonexistentid"), expectedError);
  });
});
