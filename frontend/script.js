const API = "http://localhost:5000/notes";
let editId = null;

// Load all notes when page loads
function loadNotes() {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("notes");
      list.innerHTML = "";

      data.forEach(note => {
        list.innerHTML += `
          <li>
            <b>${note.title}</b><br>
            ${note.content}<br><br>

            <button onclick="editNote('${note._id}', '${note.title}', '${note.content}')">
              Edit
            </button>

            <button onclick="deleteNote('${note._id}')">
              Delete
            </button>
          </li>
        `;
      });
    })
    .catch(err => console.error("Error loading notes:", err));
}

// Add or Update note
function addNote() {
  const titleInput = document.getElementById("title");
  const contentInput = document.getElementById("content");
  const button = document.getElementById("addBtn");

  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (!title || !content) {
    alert("Please enter title and note");
    return;
  }

  // UPDATE
  if (editId) {
    fetch(`${API}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content })
    })
      .then(() => {
        editId = null;
        button.innerText = "Add Note";
        loadNotes();
      })
      .catch(err => console.error("Update error:", err));
  }
  // CREATE
  else {
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content })
    })
      .then(() => loadNotes())
      .catch(err => console.error("Create error:", err));
  }

  titleInput.value = "";
  contentInput.value = "";
}

// Edit note
function editNote(id, title, content) {
  editId = id;
  document.getElementById("title").value = title;
  document.getElementById("content").value = content;
  document.getElementById("addBtn").innerText = "Update Note";
}

// Delete note
function deleteNote(id) {
  if (!confirm("Delete this note?")) return;

  fetch(`${API}/${id}`, { method: "DELETE" })
    .then(() => loadNotes())
    .catch(err => console.error("Delete error:", err));
}

// Initial load
loadNotes();
