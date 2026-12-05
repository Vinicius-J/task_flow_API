function CreateTaskService(repository) {
  const _repository = repository;
  return {
    execute(task) {
      const newTask = { task, completed: false };
      return _repository.create(newTask).then(function (task) {
        return task;
      });
    },
  };
}

module.exports = CreateTaskService;
