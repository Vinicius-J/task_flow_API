function DeleteTaskService(repository) {
  const _repository = repository;
  return {
    execute(id) {
      if (!id || typeof id !== "string") {
        throw new Error("Task ID invalid");
      }
      return _repository.findById(id).then(function (task) {
        if (!task) throw new Error("Task not found");
        return _repository.delete(id).then(function (tasks) {
          return tasks;
        });
      });
    },
  };
}

module.exports = DeleteTaskService;
