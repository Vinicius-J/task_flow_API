const { describe, test } = require("node:test");
const assert = require("node:assert/strict");

const UpdateTaskService = require("../../../src/services/UpdateTaskService");

describe("UpdateTaskService", () => {
  test("should update the task without affecting other tasks and return the updated task", async () => {
    const exampleTasks = [
      { id: "task-1", task: "Task 1", completed: false },
      { id: "task-2", task: "Task 2", completed: false },
    ];

    const repository = {
      findById: async (id) => {
        return exampleTasks.find((task) => task.id === String(id));
      },
      findAll: async () => {
        return exampleTasks;
      },
      update: async (id, updatedTask) => {
        return exampleTasks.map((oldTask) => {
          if (oldTask.id === String(id)) {
            return (oldTask.task = updatedTask);
          }
        });
      },
    };

    const service = UpdateTaskService(repository);

    const updateTask = await service.execute("task-2", "update-task");

    assert.equal(updateTask.id, "task-2");
    assert.equal(updateTask.task, "update-task");
    assert.equal(updateTask.completed, false);

    const task1 = await repository.findById("task-1");

    assert.equal(task1.id, "task-1");
    assert.equal(task1.task, "Task 1");
    assert.equal(task1.completed, false);
  });

  test("should reject the update when the ID is missing or is not a string", async () => {
    const repository = {
      update: (id, updateTask) => {
        (id, updateTask);
      },
    };

    const service = UpdateTaskService(repository);

    assert.throws(() => service.execute("", "update-task"), {
      message: "Task id invalid",
    });

    assert.throws(() => service.execute(123, "update-task"), {
      message: "Task id invalid",
    });
  });

  test("should reject the update when the new task is missing or is not a string", async () => {
    const repository = {
      update: (id, updateTask) => {
        (id, updateTask);
      },
    };

    const service = UpdateTaskService(repository);

    assert.throws(() => service.execute("idvalid", ""), {
      message: "Task is invalid",
    });

    assert.throws(() => service.execute("idvalid", 123), {
      message: "Task is invalid",
    });
  });

  test("should reject the update when the task does not exist", async () => {
    const repository = {
      findById: async (id) => undefined,
      update: (id, updateTask) => {
        (id, updateTask);
      },
    };

    const service = UpdateTaskService(repository);

    await assert.rejects(service.execute("idvalid", "taskvalid"), {
      message: "Task not found",
    });
  });

  test("should propagate database errors", async () => {
    const expectedError = new Error("Database error");

    const repository = {
      findById: async () => {
        throw expectedError;
      },
    };

    const service = UpdateTaskService(repository);

    await assert.rejects(
      service.execute("idvalid", "taskvalid"),
      expectedError,
    );
  });
});
