// TODO: Ambil elemen DOM berdasarkan ID nya
// - todoInput (id: "todoInput")
// - addBtn (id: "addBtn")
// - todoList (id: "todoList")
// - emptyMessage (id: "emptyMessage")
// - clearCompletedBtn (id: "clearCompletedBtn")
// - filterAll (id: "filterAll")
// - filterActive (id: "filterActive")
// - filterCompleted (id: "filterCompleted")
// - totalTasks (id: "totalTasks")
// - activeTasks (id: "activeTasks")
// - completedTasks (id: "completedTasks")


// TODO: Buat variabel state
// - todos = [] (array untuk menyimpan objek todo)
// - currentFilter = "all" (filter saat ini: "all", "active", atau "completed")
// - nextId = 1 (counter untuk membuat ID unik)


// TODO: Buat fungsi createTodoElement yang menerima objek todo dan mengembalikan elemen DOM
// 1. Buat elemen li dengan class Tailwind yang sesuai
// 2. Set dataset.id ke todo.id
// 3. Tambahkan opacity jika todo.completed
// 4. Set innerHTML dengan checkbox, span text, dan tombol hapus
// 5. Tambahkan event listener ke checkbox yang memanggil toggleTodo(todo.id)
// 6. Tambahkan event listener ke tombol hapus yang memanggil deleteTodo(todo.id)
// 7. Return elemen li


// TODO: Buat fungsi addTodo yang:
// 1. Mengambil dan trim nilai input
// 2. Validasi input tidak kosong (tampilkan alert jika kosong)
// 3. Buat objek todo baru dengan { id: nextId++, text: text, completed: false }
// 4. Push todo baru ke array todos
// 5. Kosongkan input dan fokuskan
// 6. Panggil renderTodos()


// TODO: Buat fungsi toggleTodo yang menerima id
// 1. Cari todo dengan id tersebut
// 2. Toggle properti completed nya
// 3. Panggil renderTodos()


// TODO: Buat fungsi deleteTodo yang menerima id
// 1. Filter array todos untuk menghapus todo dengan id tersebut
// 2. Panggil renderTodos()


// TODO: Buat fungsi clearCompleted yang:
// 1. Filter array todos untuk hanya menyimpan todo yang tidak selesai
// 2. Panggil renderTodos()


// TODO: Buat fungsi getFilteredTodos yang:
// 1. Return todo aktif jika currentFilter === "active"
// 2. Return todo selesai jika currentFilter === "completed"
// 3. Return semua todo jika lainnya


// TODO: Buat fungsi updateStats yang:
// 1. Hitung total todos
// 2. Hitung todo aktif (yang belum selesai)
// 3. Hitung todo selesai
// 4. Update textContent dari totalTasks, activeTasks, dan completedTasks
// 5. Tampilkan clearCompletedBtn jika ada todo selesai, sembunyikan jika tidak


// TODO: Buat fungsi updateFilterButtons yang:
// 1. Update style tombol berdasarkan currentFilter
// 2. Tombol filter aktif harus punya bg-blue-600 dan text-white
// 3. Tombol tidak aktif harus punya bg-gray-200 dan text-gray-700


// TODO: Buat fungsi renderTodos yang:
// 1. Kosongkan innerHTML todoList
// 2. Dapatkan filtered todos
// 3. Jika tidak ada todos, tampilkan emptyMessage dengan teks yang sesuai berdasarkan filter
// 4. Jika ada, sembunyikan emptyMessage dan buat elemen untuk setiap todo
// 5. Panggil updateStats() dan updateFilterButtons()


// TODO: Buat fungsi setFilter yang menerima string filter
// 1. Set currentFilter ke filter tersebut
// 2. Panggil renderTodos()


// TODO: Tambahkan event listener
// - click addBtn memanggil addTodo
// - keypress todoInput (jika Enter) memanggil addTodo
// - click clearCompletedBtn memanggil clearCompleted
// - click filterAll memanggil setFilter("all")
// - click filterActive memanggil setFilter("active")
// - click filterCompleted memanggil setFilter("completed")


// TODO: Buat fungsi loadTodos yang:
// 1. Ambil "todos" dari localStorage
// 2. Jika ada, parse JSON dan set array todos dan nextId
// 3. Panggil renderTodos()


// TODO: Buat fungsi saveTodos yang:
// 1. Simpan { todos, nextId } ke localStorage sebagai JSON


// TODO: Modifikasi renderTodos untuk auto-save setelah rendering
// Hint: Simpan renderTodos asli, lalu reassign renderTodos untuk memanggil asli + saveTodos


// TODO: Inisialisasi aplikasi
// - Panggil loadTodos()
// - Fokuskan todoInput
