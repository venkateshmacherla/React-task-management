function UserCard({ user, reassignTask }) {
  function onDrop(e) {
    const taskId = Number(e.dataTransfer.getData("taskId"));
    reassignTask(taskId, user.id);
  }

  return (
    <div
      className="user-dropzone"
      onDragOver={e => e.preventDefault()}
      onDrop={onDrop}
    >
      <span className="user-name">{user.username}</span>
    </div>
  );
}

export default UserCard;
