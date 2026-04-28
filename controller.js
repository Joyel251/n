const Controller = {

  init() {
    if (localStorage.getItem("loggedIn") === "true") {
      document.getElementById("loginSection").style.display = "none";
      document.getElementById("mainSection").style.display = "block";
      Controller.renderTable();
    }
  },

  login() {
    const u = document.getElementById("username").value;
    const p = document.getElementById("password").value;

    if (Model.login(u, p)) {
      localStorage.setItem("loggedIn", "true");
      document.getElementById("loginSection").style.display = "none";
      document.getElementById("mainSection").style.display = "block";
      Controller.renderTable();
    } else {
      document.getElementById("loginMsg").innerText = "Invalid credentials!";
    }
  },

  logout() {
    localStorage.removeItem("loggedIn");
    document.getElementById("loginSection").style.display = "block";
    document.getElementById("mainSection").style.display = "none";
  },

  submitForm() {
    const id = document.getElementById("editId").value;
    const record = {
      name: document.getElementById("name").value,
      detail: document.getElementById("detail").value
    };

    if (!record.name || !record.detail) {
      alert("Please fill all fields!");
      return;
    }

    if (id) {
      Model.update(id, record);
    } else {
      Model.add(record);
    }

    Controller.resetForm();
    Controller.renderTable();
  },

  edit(id) {
    const record = Model.getAll().find(r => r.id == id);
    document.getElementById("editId").value = record.id;
    document.getElementById("name").value = record.name;
    document.getElementById("detail").value = record.detail;
  },

  delete(id) {
    if (confirm("Delete this record?")) {
      Model.delete(id);
      Controller.renderTable();
    }
  },

  resetForm() {
    document.getElementById("editId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("detail").value = "";
  },

  renderTable() {
    const records = Model.getAll();
    const tbody = document.getElementById("tableBody");
    tbody.innerHTML = "";

    if (records.length === 0) {
      tbody.innerHTML = `<tr><td colspan="3" style="text-align:center;">No records found</td></tr>`;
      return;
    }

    records.forEach(r => {
      tbody.innerHTML += `
        <tr>
          <td>${r.name}</td>
          <td>${r.detail}</td>
          <td>
            <button onclick="Controller.edit(${r.id})">Edit</button>
            <button onclick="Controller.delete(${r.id})" style="background:#e74c3c;">Delete</button>
          </td>
        </tr>`;
    });
  }
};