// Navigasi antar halaman
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
}

// Tambahkan video motivasi
function addVideo() {
  const videoList = document.getElementById('video-list');
  const newCard = document.createElement('div');
  newCard.className = 'video-card';
  newCard.innerHTML = `
    <input type="text" placeholder="Judul video">
    <textarea placeholder="Deskripsi video"></textarea>
    <input type="file" accept="video/mp4,video/mov,video/webm" onchange="previewVideo(this)">
    <video controls width="100%" style="margin-top:10px; display:none;"></video>
    <button onclick="removeVideo(this)">Hapus</button>
  `;
  videoList.appendChild(newCard);
}

function previewVideo(input) {
  const file = input.files[0];
  if (file) {
    const video = input.nextElementSibling;
    video.src = URL.createObjectURL(file);
    video.style.display = "block";
  }
}

function removeVideo(button) {
  const card = button.parentElement;
  card.remove();
}

//Peduli mentalmu
function addMentalCard() {
  const grid = document.getElementById('mental-grid');
  const newCard = document.createElement('div');
  newCard.className = 'card';
  newCard.innerHTML = `<textarea placeholder="📖 Cerita atau 💡 Saran baru..."></textarea>`;
  grid.appendChild(newCard);
}

// Kalender sederhana Februari 2026
const calendarBody = document.getElementById('calendar-body');
let day = 1;
for (let i = 0; i < 4; i++) {
  let row = "<tr>";
  for (let j = 0; j < 7; j++) {
    if (day <= 28) {
      row += `<td onclick="selectDate(${day})">${day}</td>`;
      day++;
    } else {
      row += "<td></td>";
    }
  }
  row += "</tr>";
  calendarBody.innerHTML += row;
}

let selectedDate = null;
let selectedMood = "";
const moodData = {};

// Inisialisasi tahun
function initYearOptions() {
  const yearSelect = document.getElementById("year");
  const currentYear = new Date().getFullYear();
  for (let y = currentYear - 5; y <= currentYear + 5; y++) {
    const option = document.createElement("option");
    option.value = y;
    option.textContent = y;
    if (y === currentYear) option.selected = true;
    yearSelect.appendChild(option);
  }
}

// Render kalender sesuai bulan & tahun
function renderCalendar() {
  const month = parseInt(document.getElementById("month").value);
  const year = parseInt(document.getElementById("year").value);
  const calendarBody = document.getElementById("calendar-body");
  calendarBody.innerHTML = "";

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  let row = document.createElement("tr");
  for (let i = 0; i < firstDay; i++) {
    row.appendChild(document.createElement("td"));
  }

  for (let day = 1; day <= daysInMonth; day++) {
    if ((firstDay + day - 1) % 7 === 0 && day !== 1) {
      calendarBody.appendChild(row);
      row = document.createElement("tr");
    }
    const cell = document.createElement("td");
    cell.textContent = day;
    cell.onclick = () => selectDate(day, month, year);

    // tampilkan mood icon jika ada
    const key = `${year}-${month}-${day}`;
    if (moodData[key]) {
      let icon = "";
      if (moodData[key].mood === "Senang") icon = "😊";
      if (moodData[key].mood === "Biasa") icon = "😐";
      if (moodData[key].mood === "Sedih") icon = "😔";
      cell.innerHTML = `${day}<br><span>${icon}</span>`;
    }

    row.appendChild(cell);
  }
  calendarBody.appendChild(row);
}

// Pilih tanggal
function selectDate(d, m, y) {
  selectedDate = `${y}-${m}-${d}`;
  alert("Tanggal dipilih: " + d);

  if (moodData[selectedDate]) {
    selectedMood = moodData[selectedDate].mood;
    document.getElementById('reason').value = moodData[selectedDate].reason;
  } else {
    selectedMood = "";
    document.getElementById('reason').value = "";
  }
}

// Pilih mood
function selectMood(m) {
  selectedMood = m;
  alert("Mood dipilih: " + m);
}

// Simpan mood
function saveMood() {
  if (!selectedDate) {
    alert("Pilih tanggal dulu!");
    return;
  }
  const reason = document.getElementById('reason').value;
  moodData[selectedDate] = { mood: selectedMood, reason: reason };
  alert("Data tersimpan untuk " + selectedDate + ": " + selectedMood + " - " + reason);
  renderCalendar();
  updateChart();
}

// Update grafik mood
function updateChart() {
  const chart = document.getElementById('chart');
  chart.innerHTML = "";
  Object.keys(moodData).forEach(d => {
    let height = 50;
    if (moodData[d].mood === "Senang") height = 120;
    else if (moodData[d].mood === "Biasa") height = 80;
    else if (moodData[d].mood === "Sedih") height = 40;

    chart.innerHTML += `<div class="bar" style="height:${height}px;" title="${d}: ${moodData[d].reason}"></div>`;
  });
}

// Jalankan saat halaman dimuat
window.onload = function() {
  initYearOptions();
  renderCalendar();
};

// Update grafik mood
function updateChart() {
  const chart = document.getElementById('chart');
  chart.innerHTML = "";
  Object.keys(moodData).forEach(d => {
    let height = 50;
    if (moodData[d].mood === "Senang") height = 120;
    else if (moodData[d].mood === "Biasa") height = 80;
    else if (moodData[d].mood === "Sedih") height = 40;

    chart.innerHTML += `<div class="bar" style="height:${height}px;" title="Tanggal ${d}: ${moodData[d].reason}"></div>`;
  });
}

// Ganti akun
function changeAccount() {
  const newName = document.getElementById('newName').value;
  const newEmail = document.getElementById('newEmail').value;

  if (newName) document.getElementById('username').innerText = "Nama pengguna: " + newName;
  if (newEmail) document.getElementById('useremail').innerText = "Email: " + newEmail;

  alert("Akun berhasil diganti!");
}