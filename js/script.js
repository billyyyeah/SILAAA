/* ================================
   JAVASCRIPT LANJUTAN — SILA
   DOM, Event Handling, CRUD, localStorage
   ================================ */

//
//
//
//
//
//
//
//

// 1. Inisiasi date

// Format tanggal ke format "DD MMMM YYYY" (contoh: "12 Januari 2024")
// Fungsi ini digunakan untuk menampilkan tanggal dengan format yang lebih user-friendly di tabel riwayat
// Input: String tanggal dalam format "YYYY-MM-DD" (contoh: "2024-01-12")
// Output: String tanggal dalam format "DD MMMM YYYY" (contoh: "12 Januari 2024")

function formatTanggal(dateStr) {
    const bulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const d = new Date(dateStr);
    return d.getDate() + ' ' + bulan[d.getMonth()] + ' ' + d.getFullYear();
}

//
//
//
//
//
//
//
//

// 2. Data Layer and Handling pada LocalStorage

// Fungsi untuk mengambil data dari localStorage

function getData() { 
    // Ambil data mentah dar localStorage dengan key 'sila_data'
    const raw = localStorage.getItem('sila_data');
    return raw ? JSON.parse(raw) : [];
    // Jika data ada = Parse data dari JSON ke array objek
    // Jika data tidak ada = Kembalikan array kosong
}

function saveData(data) { // Simpan data ke localStorage dengan key 'sila_data'
    localStorage.setItem('sila_data', JSON.stringify(data)); //
}
// Key getData dan key saveData harus SAMA

//
//
//
//
//
//
//
//

// 3. Form Handling (Tambah | ADD
//                   Ubah | EDIT)

// Fungsi untuk menginisialisasi form Pengajuan dan menangani
// a. Tambah data
// b. Ubah data

function initForm() {
    // Ambil referensi elemen form dengan ID 'formPengajuan'
    const form = document.getElementById('formPengajuan');
    // Cari ID dengan nama 'form Pengajuan'
    if (!form) return; 
    // Jika form tidak ada atau tidak ditemukan, maka hentikan eksekusi lanjutan

    // Cek : Apakah URL memiliki parameter 'edit' untuk mode edit atau tambah
    const urlParams = new URLSearchParams(window.location.search);
    const editId = urlParams.get('edit'); 
    let editMode = false;
    // Nilai awal edit -> Edit : OFF

    // Pre-fill data lama ke dalam form jika mode edit
    if (editId) { 
    // Jika editId ada atau tersedia, maka akan mencari editId yang sama dengan data untuk dilakukan perubahan data
        const data = getData();
        
        
        const itemToEdit = data.find(function (item) { return item.id == editId; });
        // Apakah editId-nya ada pada local storage (menurut function getData)
        // Jika editId-nya ada yang sama : Lakukan edit data
        if (itemToEdit) {
            editMode = true;
            // Aktifkan mode : Edit

            // Jika ada : Memasukkan data pada form yang sudah tersimpan ke masing-masibg inputan.
            // Jika tidak ada : Gunakan string kosong sebagai nilai default
            document.getElementById('nama').value = itemToEdit.nama || '';
            document.getElementById('nim').value = itemToEdit.nim || '';
            const prodiEl = document.getElementById('prodi'); // 
            if (prodiEl && itemToEdit.prodi) prodiEl.value = itemToEdit.prodi;
            const layananEl = document.getElementById('layanan');
            if (layananEl && itemToEdit.layanan) layananEl.value = itemToEdit.layanan;
            document.getElementById('tanggal').value = itemToEdit.tanggal || '';
            document.getElementById('keterangan').value = itemToEdit.keterangan || '';

            // Ubah tulisan pada tombol menjadi 'Simpan Perubahan'; sebagai trigger bahwa halaman sedang dalam mode edit.
            const btnSubmit = form.querySelector('button[type="submit"]'); 
            if (btnSubmit) btnSubmit.innerHTML = '✏️ Simpan Perubahan';
        }
    }

    //
//
//
//
//
//
//
//

// 4. Event Listening 

// Event Listener: Submit Form
// Ketika form disubmit, kita akan menangani
// a. tambah data baru
// b. perubahan data lama yang sedang aktif (mode edit)
// Kemudian, melakukan validasi form
    form.addEventListener('submit', function (e) {
        e.preventDefault(); 
        // Mencegah data di form tersubmit secara default yang menyebabkan halaman reload

        // Mendapatkan referensi semua inputan
        const nama = document.getElementById('nama').value.trim();
        const nim = document.getElementById('nim').value.trim();
        const prodi = document.getElementById('prodi').value;
        const layanan = document.getElementById('layanan').value;
        const tanggal = document.getElementById('tanggal').value;
        const keterangan = document.getElementById('keterangan').value.trim();
        const errorEl = document.getElementById('formError');

        errorEl.textContent = '';

        // Validasi 1 : Semua inputan pada field di form wajib diisi
        // Salah satu tidak diisi, error akan muncul
        if (!nama || !nim || !prodi || !layanan || !tanggal) {
            errorEl.textContent = '❌ Semua field wajib harus diisi!'; 
            return;
        }
  
        // Validasi 2 :
        // a. Pastikan NIM terdiri dari 8 digit
        // b. Pastikan NIM berupa angka
        if (nim.length !== 8 || isNaN(nim)) {
            errorEl.textContent = '❌ NIM harus terdiri dari 8 digit angka!';
            return;
        }

        const data = getData();

        // ── CRUD LOGIKA: TAMBAH (CREATE) DIUTAMAKAN ──
        // Jika nggak ada di mode edit, tambah data baru
        if (!editMode) {
            // Buat objek item data baru dengan 
            // a. Properti ID yang unik dengan tambahan ID baru
            // b. Properti lainnya dari input pada form
            const item = {
                id: Date.now(), 
                // ID unik direpresentasikan dengan timestamp
                nama: nama,
                nim: nim,
                prodi: prodi,
                layanan: layanan,
                tanggal: tanggal,
                keterangan: keterangan
            };
            data.push(item);
            // Tambahkan data objek item baru ke dalam array data yang sudah ada, sehingga data baru akan disimpan bersamaan dengan data lama lainnya di localStorage
        } 
        // ── CRUD LOGIKA: UBAH DATA LAMA (UPDATE) KEDUA ──
        // Cari item yang memiliki ID yang sama dengan editID di dalam array data
        // Jika ditemukan, update properti ID dengan nilai baru dari form input
        else {
            for (let i = 0; i < data.length; i++) {
                if (data[i].id == editId) {
                    data[i].nama = nama;
                    data[i].nim = nim;
                    data[i].prodi = prodi;
                    data[i].layanan = layanan;
                    data[i].tanggal = tanggal;
                    data[i].keterangan = keterangan;
                    break; 
                    // setelah menemukan dan update item yang sesuai, keluar dari perulangan ke ID selanjutnya untuk menghindari infinite loop
                }
            }
        }
        
        saveData(data); // Simpan data
        form.reset(); // Reset Form
        errorEl.textContent = ''; // Kosongkn pesan error
        alert(editMode ? '✅ Perubahan berhasil disimpan!' : '✅ Pengajuan berhasil disimpan!');
        // Berikan pesan berhasil
        // a. Jika mode edit : Pesan1
        // b. Jika bukan mode edit : Pesan2
        
        // Tampilkan Data
        console.log('Data berhasil disimpan ke localStorage:', getData())
        window.location.href = 'riwayat.html';
        // Pindah ke halaman riwayat.htnl
        
    });
}


// ════════════════════════════════
// M13 - TABEL RIWAYAT & LOGIKA HAPUS
// ════════════════════════════════
function initRiwayat() { 
    const tbody = document.getElementById('tableBody');
    const emptyState = document.getElementById('emptyState');
    const dataCount = document.getElementById('dataCount');
    const btnHapusSemua = document.getElementById('btnHapusSemua');

    if (!tbody) return; 

    renderTable();

    if (btnHapusSemua) { 
        btnHapusSemua.addEventListener('click', function () {
            if (confirm('Apakah Anda yakin ingin menghapus semua data?')) {
                saveData([]);
                renderTable();
            }
        });
    }

    function renderTable() { 
        const data = getData();

        if (dataCount) {
            dataCount.textContent = data.length + ' pengajuan';
        }

        if (data.length === 0) {
            tbody.innerHTML = '';
            if (emptyState) emptyState.style.display = 'block';
            if (btnHapusSemua) btnHapusSemua.style.display = 'none';
            return;
        }

        if (emptyState) emptyState.style.display = 'none'; 
        if (btnHapusSemua) btnHapusSemua.style.display = 'inline-block'; 

        tbody.innerHTML = ''; 
        for (let i = 0; i < data.length; i++) { 
            const item = data[i];
            const tr = document.createElement('tr');

            tr.innerHTML =
                '<td>' + (i + 1) + '</td>' +
                '<td>' + item.nama + '</td>' +
                '<td>' + item.nim + '</td>' +
                '<td>' + item.layanan + '</td>' +
                '<td>' + formatTanggal(item.tanggal) + '</td>' +
                '<td>' +
                '<button class="btn-edit" data-id="' + item.id + '">✏️ Edit</button> ' +
                '<button class="btn-hapus" data-id="' + item.id + '">🗑 Hapus</button>' +
                '</td>';

            tbody.appendChild(tr);
        }

        // Event Listener Tombol Edit Per Baris
        const btnEdit = document.querySelectorAll('.btn-edit');
        btnEdit.forEach(function (btn) {
            btn.addEventListener('click', function () { 
                const id = this.getAttribute('data-id');
                window.location.href = 'layanan.html?edit=' + id;
            });
        });

        // Event Listener Tombol Hapus Per Baris (DELETE)
        const btnHapus = document.querySelectorAll('.btn-hapus'); 
        btnHapus.forEach(function (btn) { 
            btn.addEventListener('click', function () {
                const id = Number(this.getAttribute('data-id'));
                if (confirm('Hapus pengajuan ini?')) {
                    let currentData = getData();
                    currentData = currentData.filter(function (item) { 
                        return item.id !== id; 
                    });
                    saveData(currentData); 
                    renderTable();
                }
            });
        });
    }
}

// ════════════════════════════════
// INIT (Inisialisasi)
// ════════════════════════════════

// Params : event, function
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('formPengajuan')) {
        initForm(); // Jika pada halaman layanan.html atau Form
    }
    else if (document.getElementById('tableBody')) {
        initRiwayat(); // Jika pada halaman riwayat.html atau Tables
    }
})

// Constraint
// 1. Key nama nim dll dihubungkan dengan const dari nama keynya

// Quest : 1. NIM jangan sama dengan yang lain
// 2. Quest di Teams modul

// Ujian : No edit or hapus, no localS, tampilkan aja isinya