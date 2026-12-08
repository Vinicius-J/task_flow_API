const crypto = require("node:crypto");

let tasks = [
  { id: crypto.randomUUID(), task: "Tarefa 1", completed: false },
  { id: crypto.randomUUID(), task: "Tarefa 2", completed: true },
  { id: crypto.randomUUID(), task: "Tarefa 3", completed: false },
  { id: crypto.randomUUID(), task: "Tarefa 4", completed: true },
  { id: crypto.randomUUID(), task: "Tarefa 5", completed: true },
];

function InMemoryTaskRepository(initialTasks = tasks) {
  let tasksInMemory = initialTasks.map((task) => ({ ...task }));

  return {
    create: async function ({ task, completed }) {
      const taskPersisten = { id: crypto.randomUUID(), task, completed };
      return Promise.resolve(tasksInMemory.push(taskPersisten)).then(
        function () {
          return taskPersisten;
        },
      );
    },
    findAll: async function () {
      return Promise.resolve(tasksInMemory);
    },
    findById: async function (id) {
      return Promise.resolve(
        tasksInMemory.find((task) => task.id === String(id)),
      );
    },
    update: async function (id, updatedTask) {
      return Promise.resolve(
        tasksInMemory.find((task) => task.id === String(id)),
      ).then(function (task) {
        task.task = updatedTask;
        return task;
      });
    },
    deleteTask: async function (id) {
      return Promise.resolve(
        tasksInMemory.filter((task) => task.id !== String(id)),
      ).then(function (newTasks) {
        tasksInMemory = newTasks;
      });
    },
  };
}

module.exports = InMemoryTaskRepository;
