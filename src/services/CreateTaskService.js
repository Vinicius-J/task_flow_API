function CreateTaskService(repository) {
  const _repository = repository;
  return {
    execute(task) {
      const newTask = { task, completed: false };
      return _repository.create(newTask);
    },
  };
}

module.exports = CreateTaskService;
