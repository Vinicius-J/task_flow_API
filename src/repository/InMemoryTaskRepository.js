const crypto = require("node:crypto");

function InMemoryTaskRepository(initialTasks = []) {
  let tasks = initialTasks.map((task) => ({ ...task }));

  return {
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
      return Promise.resolve(tasks.find((task) => task.id === String(id)));
    },
    update: async function (id, updatedTask) {
      return Promise.resolve(tasks.find((task) => task.id === String(id))).then(
        function (oldTask) {
          if (oldTask) {
            oldTask.task = updatedTask;
          }
          return oldTask;
        },
      );
    },
    deleteTask: async function (id) {
      return Promise.resolve(
        tasks.filter((task) => task.id !== String(id)),
      ).then(function (newTasks) {
        tasks = newTasks;
        return newTasks;
      });
    },
  };
}

module.exports = InMemoryTaskRepository;
