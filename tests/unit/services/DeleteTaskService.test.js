const { describe, test } = require("node:test");
const assert = require("node:assert/strict");

const DeleteTaskService = require("../../../src/services/DeleteTaskService");

describe("DeleteTaskService", () => {
  test("should reject the delete operation when the ID is missing or is not a string", async () => {
    const repository = {
      findById: async (id) => id,
      delete: async (id) => id,
    };

    const service = DeleteTaskService(repository);

    assert.throws(() => service.execute(""), {
      message: "Task ID invalid",
    });

    assert.throws(() => service.execute(123), {
      message: "Task ID invalid",
    });
  });

  test("should rejects when the task does not exist", async () => {
    const repository = {
      findById: async (id) => undefined,
    };

    const service = DeleteTaskService(repository);

    await assert.rejects(service.execute("nonexistentid"), {
      message: "Task not found",
    });
  });

  test("should delete the task without affecting other tasks and return undefined", async () => {
    let exampleTasks = [
      { id: "task-1", task: "Task 1", completed: false },
      { id: "task-2", task: "Task 2", completed: false },
      { id: "task-3", task: "Task 3", completed: false },
    ];

    const repository = {
      findById: async (id) => {
        return exampleTasks.find((task) => task.id === String(id));
      },
      delete: async (id) => {
        let newTasks = exampleTasks.filter((task) => task.id !== String(id));
        exampleTasks = newTasks;
        return exampleTasks;
      },
    };

    const service = DeleteTaskService(repository);

    const deleteTask = await service.execute("task-2");

    assert.deepEqual(deleteTask, exampleTasks);
    assert.equal(exampleTasks.length, 2);
    assert.deepEqual(exampleTasks, [
      { id: "task-1", task: "Task 1", completed: false },
      { id: "task-3", task: "Task 3", completed: false },
    ]);
  });

  test("should propagate database errors", async () => {
    const expectedError = new Error("Database error");

    const repository = {
      findById: async () => {
        throw expectedError;
      },
    };

    const service = DeleteTaskService(repository);

    await assert.rejects(service.execute("idvalid"), expectedError);
  });
});
