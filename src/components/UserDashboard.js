import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { getTasks, saveTasks } from "../utils/storage";

function UserDashboard() {
  const { currentUser } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  function completeTask(id) {
    const updated = tasks.map(t =>
      t.id === id ? { ...t, status: "Completed" } : t
    );
    setTasks(updated);
    saveTasks(updated);
  }

  const myTasks = tasks.filter(t => t.assigneeId === currentUser.id);

  return (
    <div className="user-dashboard">
      <h2 className="user-dashboard-title">User Dashboard</h2>

      {myTasks.length === 0 && (
        <p className="no-tasks-text">No tasks assigned yet.</p>
      )}

      <div className="task-list">
        {myTasks.map(task => (
          <div key={task.id} className="user-task-card">
            <div className="user-task-info">
              <span className="user-task-title">{task.title}</span>
              <span
                className={
                  "user-task-status " +
                  (task.status === "Completed"
                    ? "status-completed"
                    : "status-pending")
                }
              >
                {task.status}
              </span>
            </div>

            {task.status !== "Completed" && (
              <button
                className="user-task-complete-btn"
                onClick={() => completeTask(task.id)}
              >
                Complete
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserDashboard;
