function TaskItem({ task }) {
  function onDragStart(e) {
    e.dataTransfer.setData("taskId", task.id);
  }

  return (
    <div
      className="task-card"
      draggable
      onDragStart={onDragStart}
    >
      <span className="task-title">{task.title}</span>
      <span className="task-status">({task.status})</span>
    </div>
  );
}

export default TaskItem;
