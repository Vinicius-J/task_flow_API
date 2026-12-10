const { describe, test } = require("node:test");
const assert = require("node:assert/strict");

const CreateTaskService = require("../../../src/services/CreateTaskService");

describe("CreateTaskService", async () => {
  test("should create a correctly task", async () => {
    const repositoryMock = {
      create: async (newTask) => newTask,
    };

    const service = CreateTaskService(repositoryMock);

    const result = await service.execute("Task 1");

    assert.equal(result.task, "Task 1");
    assert.equal(result.completed, false);
  });

  test("should call repository.create with the correct data", async () => {
    let receivedTask;
    let callCount = 0;

    const repositoryMock = {
      create: async (newTask) => {
        receivedTask = newTask;
        callCount++;

        return newTask;
      },
    };

    const service = CreateTaskService(repositoryMock);

    const result = await service.execute("Task 1");

    assert.equal(callCount, 1);

    assert.equal(result.task, "Task 1");
    assert.equal(result.completed, false);
  });

  test("should propagate repository errors", async () => {
    const expectedError = new Error("Database error");

    const repository = {
      create: async () => {
        throw expectedError;
      },
    };

    const service = CreateTaskService(repository);

    await assert.rejects(service.execute("Study Node.js"), expectedError);
  });
});
