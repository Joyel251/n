const Model = {
  login(username, password) {
    return username === "admin" && password === "admin123";
  },

  getAll() {
    return JSON.parse(localStorage.getItem("records") || "[]");
  },

  add(record) {
    const records = this.getAll();
    record.id = Date.now();
    records.push(record);
    localStorage.setItem("records", JSON.stringify(records));
  },

  update(id, updated) {
    let records = this.getAll();
    records = records.map(r => r.id == id ? { ...r, ...updated } : r);
    localStorage.setItem("records", JSON.stringify(records));
  },

  delete(id) {
    let records = this.getAll().filter(r => r.id != id);
    localStorage.setItem("records", JSON.stringify(records));
  }
};