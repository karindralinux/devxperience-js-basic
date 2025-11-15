// Ambil elemen DOM
const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const emptyMessage = document.getElementById("emptyMessage");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const filterAll = document.getElementById("filterAll");
const filterActive = document.getElementById("filterActive");
const filterCompleted = document.getElementById("filterCompleted");
const totalTasks = document.getElementById("totalTasks");
const activeTasks = document.getElementById("activeTasks");
const completedTasks = document.getElementById("completedTasks");

// State
let todos = [];
let currentFilter = "all"; // all, active, completed
let nextId = 1;

// Buat elemen todo
const createTodoElement = (todo) => {
  const li = document.createElement("li");
  li.className = `flex items-center gap-3 bg-gray-50 p-4 rounded-lg border border-gray-200 transition hover:shadow-md ${
    todo.completed ? "opacity-60" : ""
  }`;
  li.dataset.id = todo.id;

  li.innerHTML = `
    <input 
      type="checkbox" 
      class="todo-checkbox w-5 h-5 text-green-600 rounded focus:ring-2 focus:ring-green-500 cursor-pointer"
      ${todo.completed ? "checked" : ""}
    >
    <span class="flex-1 ${todo.completed ? "line-through text-gray-500" : "text-gray-800"}">
      ${todo.text}
    </span>
    <button class="delete-btn bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition font-semibold">
      Hapus
    </button>
  `;

  // Event checkbox
  const checkbox = li.querySelector(".todo-checkbox");
  checkbox.addEventListener("change", () => toggleTodo(todo.id));

  // Event tombol hapus
  const deleteBtn = li.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

  return li;
};

// Tambah todo
const addTodo = () => {
  const text = todoInput.value.trim();

  if (!text) {
    alert("Silakan masukkan tugas");
    return;
  }

  const newTodo = {
    id: nextId++,
    text: text,
    completed: false
  };

  todos.push(newTodo);
  todoInput.value = "";
  todoInput.focus();
  renderTodos();
};

// Toggle selesai todo
const toggleTodo = (id) => {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    renderTodos();
  }
};

// Hapus todo
const deleteTodo = (id) => {
  todos = todos.filter((t) => t.id !== id);
  renderTodos();
};

// Hapus todo yang selesai
const clearCompleted = () => {
  todos = todos.filter((t) => !t.completed);
  renderTodos();
};

// Filter todos
const getFilteredTodos = () => {
  if (currentFilter === "active") {
    return todos.filter((t) => !t.completed);
  } else if (currentFilter === "completed") {
    return todos.filter((t) => t.completed);
  }
  return todos;
};

// Update statistik
const updateStats = () => {
  const total = todos.length;
  const active = todos.filter((t) => !t.completed).length;
  const completed = todos.filter((t) => t.completed).length;

  totalTasks.textContent = `Total: ${total}`;
  activeTasks.textContent = `Aktif: ${active}`;
  completedTasks.textContent = `Selesai: ${completed}`;

  // Tampilkan/sembunyikan tombol hapus yang selesai
  if (completed > 0) {
    clearCompletedBtn.classList.remove("hidden");
  } else {
    clearCompletedBtn.classList.add("hidden");
  }
};

// Update tombol filter
const updateFilterButtons = () => {
  const buttons = [filterAll, filterActive, filterCompleted];
  const filters = ["all", "active", "completed"];

  buttons.forEach((btn, index) => {
    if (filters[index] === currentFilter) {
      btn.classList.remove("bg-gray-200", "text-gray-700");
      btn.classList.add("bg-blue-600", "text-white");
    } else {
      btn.classList.remove("bg-blue-600", "text-white");
      btn.classList.add("bg-gray-200", "text-gray-700");
    }
  });
};

// Render todos
const renderTodos = () => {
  todoList.innerHTML = "";
  const filteredTodos = getFilteredTodos();

  if (filteredTodos.length === 0) {
    emptyMessage.classList.remove("hidden");
    if (currentFilter === "active") {
      emptyMessage.textContent = "Tidak ada tugas aktif!";
    } else if (currentFilter === "completed") {
      emptyMessage.textContent = "Tidak ada tugas yang selesai!";
    } else {
      emptyMessage.textContent = "Belum ada tugas. Tambahkan di atas!";
    }
  } else {
    emptyMessage.classList.add("hidden");
    filteredTodos.forEach((todo) => {
      const todoElement = createTodoElement(todo);
      todoList.appendChild(todoElement);
    });
  }

  updateStats();
  updateFilterButtons();
};

// Set filter
const setFilter = (filter) => {
  currentFilter = filter;
  renderTodos();
};

// Event listener
addBtn.addEventListener("click", addTodo);
todoInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTodo();
  }
});

clearCompletedBtn.addEventListener("click", clearCompleted);

filterAll.addEventListener("click", () => setFilter("all"));
filterActive.addEventListener("click", () => setFilter("active"));
filterCompleted.addEventListener("click", () => setFilter("completed"));

// Muat dari localStorage
const loadTodos = () => {
  const saved = localStorage.getItem("todos");
  if (saved) {
    const data = JSON.parse(saved);
    todos = data.todos || [];
    nextId = data.nextId || 1;
    renderTodos();
  }
};

// Simpan ke localStorage
const saveTodos = () => {
  localStorage.setItem("todos", JSON.stringify({ todos, nextId }));
};

// Auto-save saat ada perubahan
const originalRenderTodos = renderTodos;
renderTodos = () => {
  originalRenderTodos();
  saveTodos();
};

// Inisialisasi
loadTodos();
todoInput.focus();
