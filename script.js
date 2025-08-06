let items = [];

document.getElementById("rab-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const item = document.getElementById("item").value;
  const qty = parseInt(document.getElementById("qty").value);
  const price = parseInt(document.getElementById("price").value);
  const total = qty * price;

  items.push({ item, qty, price, total });
  renderTable();
  this.reset();
});

function renderTable() {
  const tbody = document.querySelector("#rab-table tbody");
  tbody.innerHTML = "";

  let grandTotal = 0;

  items.forEach((entry, index) => {
    grandTotal += entry.total;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${entry.item}</td>
      <td>${entry.qty}</td>
      <td>Rp ${entry.price.toLocaleString()}</td>
      <td>Rp ${entry.total.toLocaleString()}</td>
      <td><button onclick="deleteItem(${index})">❌</button></td>
    `;
    tbody.appendChild(row);
  });

  document.getElementById("grand-total").textContent = grandTotal.toLocaleString();
}

function deleteItem(index) {
  items.splice(index, 1);
  renderTable();
}

function saveData() {
  localStorage.setItem("rabData", JSON.stringify(items));
  alert("Data berhasil disimpan!");
}

function loadData() {
  const saved = localStorage.getItem("rabData");
  if (saved) {
    items = JSON.parse(saved);
    renderTable();
  } else {
    alert("Tidak ada data tersimpan.");
  }
}

function clearData() {
  if (confirm("Yakin hapus semua data?")) {
    items = [];
    localStorage.removeItem("rabData");
    renderTable();
  }
}

function exportPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.text("Rencana Anggaran Biaya", 14, 20);

  let y = 30;
  let total = 0;

  items.forEach((item, i) => {
    doc.text(`${i + 1}. ${item.item} - Qty: ${item.qty} x Rp${item.price} = Rp${item.total}`, 14, y);
    y += 10;
    total += item.total;
  });

  doc.text(`Total: Rp${total}`, 14, y + 10);
  doc.save("RAB-Usaha.pdf");
}
