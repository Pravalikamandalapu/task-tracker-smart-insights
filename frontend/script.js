document.addEventListener("DOMContentLoaded", () => {
  const API_URL = "http://localhost:3000/api/insights"; // backend URL

  // Select form and list elements
  const form = document.querySelector("form");
  const titleInput = document.querySelector("#title");
  const descInput = document.querySelector("#description");
  const priorityInput = document.querySelector("#priority");
  const dateInput = document.querySelector("#date");
  const taskList = document.querySelector("#taskList");
  const insightsSection = document.querySelector("#insights");

  if (!form) {
    console.error("❌ Form not found in HTML");
    return;
  }

  // Add task
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const task = {
      title: titleInput.value,
      description: descInput.value,
      priority: priorityInput.value,
      due_date: dateInput.value,
    };

    try {
      const res = await fetch(`${API_URL}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task),
      });

      if (res.ok) {
        alert("✅ Task added successfully!");
        form.reset();
        loadTasks();
        loadInsights();
      } else {
        alert("❌ Failed to add task");
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Server not responding");
    }
  });

  // Load all tasks
  async function loadTasks() {
    try {
      const res = await fetch(`${API_URL}/tasks`);
      const tasks = await res.json();

      taskList.innerHTML = "";

      if (tasks.length === 0) {
        taskList.innerHTML = "<p>No tasks yet.</p>";
        return;
      }

      tasks.forEach((task) => {
        const div = document.createElement("div");
        div.classList.add("task-item");
        div.innerHTML = `
          <strong>${task.title}</strong> - ${task.priority}<br>
          ${task.description || ""}<br>
          <small>Due: ${task.due_date || "N/A"}</small>
        `;
        taskList.appendChild(div);
      });
    } catch (error) {
      console.error("Error loading tasks:", error);
    }
  }

  // Load insights
  async function loadInsights() {
    try {
      const res = await fetch(`${API_URL}/`);
      const data = await res.json();

      if (data && data.message) {
        insightsSection.innerHTML = `<p>${data.message}</p>`;
      } else {
        insightsSection.innerHTML = "<p>No insights yet!</p>";
      }
    } catch (error) {
      console.error("Error loading insights:", error);
    }
  }

  // Run on page load
  loadTasks();
  loadInsights();
});
