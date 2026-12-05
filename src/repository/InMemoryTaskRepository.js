const crypto = require("node:crypto");

let tasks = [
  { id: crypto.randomUUID(), task: "Tarefa 1", completed: false },
  { id: crypto.randomUUID(), task: "Tarefa 2", completed: true },
  { id: crypto.randomUUID(), task: "Tarefa 3", completed: false },
  { id: crypto.randomUUID(), task: "Tarefa 4", completed: true },
  { id: crypto.randomUUID(), task: "Tarefa 5", completed: true },
];

const InMemoryTaskRepository = {
  create: async function ({ task, completed }) {
    const taskPersisten = { id: crypto.randomUUID(), task, completed };
    return Promise.resolve(tasks.push(taskPersisten)).then(function () {
      return taskPersisten;
    });
  },
  findAll: async function () {
    return Promise.resolve(tasks);
  },
  findById: async function (id) {
    return Promise.resolve(tasks.find((task) => task.id === Number(id)));
  },
  update: async function (id, updatedTask) {
    return Promise.resolve(tasks.find((task) => task.id === Number(id))).then(
      function (task) {
        task.task = updatedTask;
        return task;
      },
    );
  },
  deleteTask: async function (id) {
    return Promise.resolve(tasks.filter((task) => task.id !== Number(id))).then(
      function (newTasks) {
        tasks = newTasks;
      },
    );
  },
};

module.exports = InMemoryTaskRepository;
