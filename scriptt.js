// DOM refs
const foodSelect = document.getElementById('foodSelect');
const gramsInput = document.getElementById('grams');
const calcBtn = document.getElementById('calcBtn');
const editBtn = document.getElementById('editBtn');
const saveBtn = document.getElementById('saveBtn');
const deleteBtn = document.getElementById('deleteBtn');
const historyList = document.getElementById('historyList');

const rName = document.getElementById('r-name');
const rGrams = document.getElementById('r-grams');
const rCal = document.getElementById('r-cal');
const rProt = document.getElementById('r-prot');
const rCarb = document.getElementById('r-carb');
const rSugar = document.getElementById('r-sugar');

let currentResult = null;
let makananList = [];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded');
  loadMakanan();
  loadRiwayat();
  setupListeners();
});

function setupListeners() {
  calcBtn.addEventListener('click', handleCalculate);
  saveBtn.addEventListener('click', handleSave);
  editBtn.addEventListener('click', handleEdit);
  deleteBtn.addEventListener('click', handleDelete);
}

function loadMakanan() {
  fetch('api/get_makanan.php')
    .then(response => response.json())
    .then(data => {
      console.log('Makanan loaded:', data);
      makananList = data;
      populateFoodSelect();
    })
    .catch(error => {
      console.error('Error loading makanan:', error);
      alert('Gagal load data makanan. Pastikan database sudah dibuat.');
    });
}

function populateFoodSelect() {
  foodSelect.innerHTML = '<option value="">-- pilih makanan --</option>';
  
  makananList.forEach(makanan => {
    const option = document.createElement('option');
    option.value = makanan.id;
    option.textContent = makanan.nama;
    option.dataset.kalori = makanan.kalori;
    option.dataset.protein = makanan.protein;
    option.dataset.karbohidrat = makanan.karbohidrat;
    option.dataset.gula = makanan.gula;
    foodSelect.appendChild(option);
  });
}

function handleCalculate() {
  const foodId = foodSelect.value;
  const grams = parseFloat(gramsInput.value);

  if (!foodId) {
    alert('Pilih makanan terlebih dahulu');
    return;
  }
  
  if (!grams || grams <= 0) {
    alert('Masukkan gram/porsi yang valid');
    return;
  }

  const food = makananList.find(f => f.id == foodId);
  if (!food) {
    alert('Makanan tidak ditemukan');
    return;
  }

  const kaloriHasil = (food.kalori * grams / 100).toFixed(2);
  const proteinHasil = (food.protein * grams / 100).toFixed(2);
  const karbohidratHasil = (food.karbohidrat * grams / 100).toFixed(2);
  const gulaHasil = (food.gula * grams / 100).toFixed(2);

  rName.textContent = food.nama;
  rGrams.textContent = grams + ' g';
  rCal.textContent = kaloriHasil + ' kcal';
  rProt.textContent = proteinHasil + ' g';
  rCarb.textContent = karbohidratHasil + ' g';
  rSugar.textContent = gulaHasil + ' g';

  currentResult = {
    makanan_id: foodId,
    gram: grams,
    kalori_hasil: kaloriHasil,
    protein_hasil: proteinHasil,
    karbohidrat_hasil: karbohidratHasil,
    gula_hasil: gulaHasil
  };
}

function handleSave() {
  if (!currentResult) {
    alert('Hitung nutrisi terlebih dahulu');
    return;
  }

  fetch('api/save_riwayat.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(currentResult)
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      alert('Riwayat berhasil tersimpan');
      resetForm();
      loadRiwayat();
    } else {
      alert('Error: ' + data.message);
    }
  })
  .catch(error => {
    console.error('Error:', error);
    alert('Gagal simpan riwayat');
  });
}

function handleEdit() {
  alert('Fitur edit sedang dikembangkan');
}

function handleDelete() {
  if (!currentResult) {
    alert('Belum ada hasil untuk dihapus');
    return;
  }
  
  if (confirm('Hapus hasil saat ini?')) {
    resetForm();
  }
}

function loadRiwayat() {
  fetch('api/get_riwayat.php')
    .then(r => r.json())
    .then(data => {
      historyList.innerHTML = '';
      if (!data || data.length === 0) {
        historyList.innerHTML = '<li style="color:#999">Belum ada riwayat</li>';
        return;
      }
      data.forEach(item => {
        const li = document.createElement('li');
        li.className = 'history-item';
        li.innerHTML = `
          <div class="info"><strong>${item.nama}</strong> - ${item.gram}g | ${item.kalori_hasil} kcal</div>
          <div style="display: flex; gap: 10px; align-items: center;">
            <div class="time">${new Date(item.created_at).toLocaleString('id-ID')}</div>
            <button class="btn-delete-small" onclick="deleteRiwayat(${item.id})">Hapus</button>
          </div>
        `;
        historyList.appendChild(li);
      });
    })
    .catch(e => console.error('Error:', e));
}

function deleteRiwayat(id) {
  if (!confirm('Yakin hapus riwayat ini?')) {
    return;
  }

  fetch('api/delete_riwayat.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({id: id})
  })
  .then(r => r.json())
  .then(data => {
    if (data.success) {
      alert('Riwayat dihapus');
      loadRiwayat();
    } else {
      alert('Error: ' + data.message);
    }
  })
  .catch(e => {
    console.error('Error:', e);
    alert('Gagal hapus riwayat');
  });
}

function resetForm() {
  foodSelect.value = '';
  gramsInput.value = '';
  rName.textContent = '-';
  rGrams.textContent = '-';
  rCal.textContent = '-';
  rProt.textContent = '-';
  rCarb.textContent = '-';
  rSugar.textContent = '-';
  currentResult = null;
}