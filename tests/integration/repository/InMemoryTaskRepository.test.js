const crypto = require("node:crypto");
const { describe, test, mock } = require("node:test");
const assert = require("node:assert/strict");

const InMemoryTaskRepository = require("../../../src/repository/InMemoryTaskRepository");

describe("InMemoryTaskRepository", () => {
  test("should create and persist a task", async () => {
    const repository = InMemoryTaskRepository();

    const result = await repository.create({
      task: "Task 1",
      completed: false,
    });

    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    assert.match(result.id, uuidRegex);
    assert.equal(result.task, "Task 1");
    assert.equal(result.completed, false);

    const foundTask = await repository.findById(result.id);

    assert.deepEqual(foundTask, result);
  });

  test("should find all tasks", async () => {
    let tasks = [
      { id: crypto.randomUUID(), task: "Task 1", completed: false },
      { id: crypto.randomUUID(), task: "Task 2", completed: true },
    ];

    const repository = InMemoryTaskRepository(tasks);

    assert.deepEqual(await repository.findAll(), tasks);
  });

  test("should return an empty array when there are no tasks", async () => {
    const repository = InMemoryTaskRepository();

    assert.deepEqual(await repository.findAll(), []);
  });

  test("should find task by id", async () => {
    const repository = InMemoryTaskRepository();

    const task = await repository.create({ task: "Task 1", completed: false });

    const result = await repository.findById(task.id);

    assert.deepEqual(result, task);
  });

  test("should return undefined when task does not exist", async () => {
    const repository = InMemoryTaskRepository();

    const result = await repository.findById("nonexistentid");

    assert.equal(result, undefined);
  });

  test("should update task", async () => {
    const repository = InMemoryTaskRepository();

    const task = await repository.create({
      task: "Task 1",
      completed: false,
    });

    const updatedTask = await repository.update(task.id, "Task 2");

    assert.equal(updatedTask.id, task.id);
    assert.equal(updatedTask.task, "Task 2");
    assert.equal(updatedTask.completed, false);

    const foundTask = await repository.findById(task.id);

    assert.equal(foundTask.id, task.id);
    assert.equal(foundTask.task, "Task 2");
    assert.equal(updatedTask.completed, false);
  });

  test("should return undefined when updating a non-existent task", async () => {
    const repository = InMemoryTaskRepository();

    const updatedTask = await repository.update("nonexistentid", "Task update");

    assert.equal(updatedTask, undefined);
  });

  test("should delete task without affecting other tasks", async () => {
    const mockTask = [
      { id: "task-1", task: "Task 1", completed: false },
      { id: "task-2", task: "Task 2", completed: true },
    ];

    const repository = InMemoryTaskRepository(mockTask);

    await repository.deleteTask("task-1");

    assert.equal(await repository.findById("task-1"), undefined);

    assert.deepEqual(await repository.findAll(), [mockTask[1]]);
  });

  test("should ignore delete task when deleting a non-existem task", async () => {
    const mockTask = [
      { id: "task-1", task: "Task 1", completed: false },
      { id: "task-2", task: "Task 2", completed: true },
    ];

    const repository = InMemoryTaskRepository(mockTask);
    assert.deepEqual(await repository.deleteTask("nonexistentid"), mockTask);

    const allTasks = await repository.findAll();
    assert.deepEqual(allTasks, mockTask);
  });
});
