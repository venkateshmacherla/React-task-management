import { useEffect, useState } from "react";
import { getUsers, getTasks, saveTasks } from "../utils/storage";
import TaskItem from "./TaskItem";
import UserCard from "./UserCard";
import "../App.css";

function AdminDashboard() {
  const [tasks, setTasks] = useState([]);
  const users = getUsers().filter((u) => u.role === "user");

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  function addTask() {
    const newTask = {
      id: Date.now(),
      title: "New Task",
      assigneeId: users[0]?.id,
      status: "Pending",
    };

    const updated = [...tasks, newTask];
    setTasks(updated);
    saveTasks(updated);
  }

  function reassignTask(taskId, userId) {
    const updated = tasks.map((t) =>
      t.id === taskId ? { ...t, assigneeId: userId } : t
    );
    setTasks(updated);
    saveTasks(updated);
  }

  return (
    <div className="container">
      <h2 className="dashboard-title">Admin Dashboard</h2>

      <button className="primary-btn" onClick={addTask}>
        Add Task
      </button>

      <div className="tasks">
        <h3>Tasks</h3>
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} className="task-item" />
        ))}
      </div>

      <div className="users">
        <h3>Users</h3>
        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            reassignTask={reassignTask}
            className="user-card"
          />
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
