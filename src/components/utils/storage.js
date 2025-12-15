export function initData() {
  if (!localStorage.getItem("users")) {
    localStorage.setItem(
      "users",
      JSON.stringify([
        { id: 1, username: "admin", password: "admin123", role: "admin" },
        { id: 2, username: "user1", password: "user123", role: "user" },
        { id: 3, username: "user2", password: "user123", role: "user" }
      ])
    );
  }

  if (!localStorage.getItem("tasks")) {
    localStorage.setItem("tasks", JSON.stringify([]));
  }
}

export function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

export function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

export function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
