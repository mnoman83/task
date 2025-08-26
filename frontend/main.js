const API_BASE = "http://localhost:8080/tasks"; 
const TOKEN = "100-token"; 

// Load tasks on page load
document.addEventListener("DOMContentLoaded", loadTasks);

// Handle form submission
document.getElementById("taskForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const status = document.getElementById("status").value;

  try {
    await axios.post(API_BASE, { title, description, status }, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });
    e.target.reset();
    loadTasks();
  } catch (error) {
    alert("Error creating task: " + error);
  }
});

// Load tasks
async function loadTasks() {
  const filterStatus = document.getElementById("filterStatus").value;
  let url = API_BASE;
  if (filterStatus !== "") {
    url += `?status=${filterStatus}`;
  }

  try {
    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });
    const tasks = response.data;
    const tbody = document.getElementById("taskTableBody");
    tbody.innerHTML = "";

    tasks.forEach(task => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${task.title}</td>
        <td>${task.status == 1 ? "✅ Completed" : "⏳ Pending"}</td>
        <td>${task.created_at}</td>
        <td>
          <button class="btn btn-sm btn-success" onclick="toggleStatus(${task.id}, ${task.status})">Toggle</button>
          <button class="btn btn-sm btn-danger" onclick="deleteTask(${task.id})">Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } catch (error) {
    alert("Error loading tasks: " + error);
  }
}

// Delete a task
async function deleteTask(id) {
  if (!confirm("Are you sure you want to delete this task?")) return;

  try {
    await axios.delete(`${API_BASE}/${id}`, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });
    loadTasks();
  } catch (error) {
    alert("Error deleting task: " + error);
  }
}

// Toggle task status
async function toggleStatus(id, currentStatus) {
  const newStatus = currentStatus === 1 ? 0 : 1;
  try {
    await axios.put(`${API_BASE}/${id}`, { status: newStatus }, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });
    loadTasks();
  } catch (error) {
    alert("Error updating task: " + error);
  }
}
