const menuUtama = document.querySelector('.kotak-utama');
const halamanCatatan = document.getElementById('halamanCatatan');
const halamanLink = document.getElementById('halamanLink');
const halamanStorage = document.getElementById('halamanStorage'); 

const areaCatatan = document.getElementById('catatanUtama'); 

const linkNama = document.getElementById('linkNama');
const linkURL = document.getElementById('linkURL');
const daftarLink = document.getElementById('daftarLink');

const fileInput = document.getElementById('fileInput');
const statusFile = document.getElementById('statusFile');
const downloadBtn = document.getElementById('downloadBtn');
const hapusBtn = document.getElementById('hapusBtn');

const music = document.getElementById('backgroundMusic');
const musicBtn = document.getElementById('musicToggleBtn');
// function halaman utama
function kembaliKeMenu() {
    halamanCatatan.style.display = 'none';
    halamanLink.style.display = 'none'; 
    halamanStorage.style.display = 'none'; 
    menuUtama.style.display = 'block'; 
}

// function catatan
function bukaCatatan() {
    menuUtama.style.display = 'none';
    halamanLink.style.display = 'none';
    halamanStorage.style.display = 'none'; 
    halamanCatatan.style.display = 'block';
    
    const savedNotes = localStorage.getItem('semuaCatatan');
    areaCatatan.value = savedNotes || ''; 
}

function simpanSemuaCatatan() {
    const textYangBaru = areaCatatan.value;
    localStorage.setItem('semuaCatatan', textYangBaru);
    alert('Catatan berhasil disimpan ke browser Anda!');
}

// function link website
function bukaLink() {
    menuUtama.style.display = 'none';
    halamanCatatan.style.display = 'none'; 
    halamanStorage.style.display = 'none';
    halamanLink.style.display = 'block';
    
    tampilkanLink(); 
}

function dapatkanDaftarLink() {
    const linkJSON = localStorage.getItem('daftarLink');
    return linkJSON ? JSON.parse(linkJSON) : []; 
}

function simpanDaftarLink(linkArray) {
    localStorage.setItem('daftarLink', JSON.stringify(linkArray));
}

function tambahLink(event) {
    event.preventDefault(); 
    const nama = linkNama.value.trim();
    const url = linkURL.value.trim();

    if (nama === '' || url === '') {
        alert("Nama dan URL harus diisi!");
        return;
    }

    const daftar = dapatkanDaftarLink();
    daftar.unshift({ nama: nama, url: url }); 

    simpanDaftarLink(daftar);
    linkNama.value = '';
    linkURL.value = '';
    tampilkanLink();
}

function tampilkanLink() {
    const daftar = dapatkanDaftarLink();
    daftarLink.innerHTML = ''; 
    
    if (daftar.length === 0) {
        daftarLink.innerHTML = '<p style="text-align: center; color: #777;">Belum ada link tersimpan.</p>';
        return;
    }

    daftar.forEach((link, index) => {
        const item = document.createElement('div');
        item.classList.add('link-item');
        
        const linkTag = document.createElement('a');
        linkTag.href = link.url;
        linkTag.textContent = link.nama;
        linkTag.target = '_blank'; 
        
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Hapus';
        deleteBtn.classList.add('hapus-link');
        
        deleteBtn.onclick = () => hapusLink(index);
        
        item.appendChild(linkTag);
        item.appendChild(deleteBtn);

        daftarLink.appendChild(item);
    });
}

function hapusLink(index) {
    if (confirm('Yakin ingin menghapus link ini?')) {
        const daftar = dapatkanDaftarLink();
        daftar.splice(index, 1);
        simpanDaftarLink(daftar);
        tampilkanLink(); 
    }
}

// function storage sederhana
function bukaStorage() {
    menuUtama.style.display = 'none';
    halamanCatatan.style.display = 'none'; 
    halamanLink.style.display = 'none';
    halamanStorage.style.display = 'block'; 

    periksaStatusFile(); 
}

function periksaStatusFile() {
    const fileName = localStorage.getItem('namaFile');

    if (fileName) {
        statusFile.textContent = `File tersimpan: ${fileName}`;
        downloadBtn.style.display = 'block';
        hapusBtn.style.display = 'block';
    } else {
        statusFile.textContent = "Belum ada file tersimpan di browser Anda.";
        downloadBtn.style.display = 'none';
        hapusBtn.style.display = 'none';
    }
}

function uploadFileLokal() {
    const file = fileInput.files[0];
    if (!file) {
        alert("Pilih file teks (.txt) terlebih dahulu!");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const fileContent = e.target.result;

        try {
            localStorage.setItem('fileContent', fileContent);
            localStorage.setItem('namaFile', file.name);

            alert(`File "${file.name}" berhasil disimpan di browser Anda!`);
            fileInput.value = '';
            periksaStatusFile();
        } catch (error) {
            alert("ERROR: File terlalu besar atau penyimpanan browser penuh!");
            console.error("Local storage error:", error);
        }
    };

    reader.readAsText(file);
}

function downloadFileLokal() {
    const content = localStorage.getItem('fileContent');
    const filename = localStorage.getItem('namaFile') || 'downloaded_file.txt';

    if (!content) {
        alert("Tidak ada file yang tersimpan untuk diunduh.");
        return;
    }
    
    const element = document.createElement('a');
    
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', filename);

    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

function hapusFileLokal() {
    if (confirm("Anda yakin ingin menghapus file yang tersimpan?")) {
        localStorage.removeItem('fileContent');
        localStorage.removeItem('namaFile');
        alert("File berhasil dihapus dari penyimpanan browser.");
        periksaStatusFile();
    }
}

function toggleMusic() {
    if (music.paused) {
        music.play();
        musicBtn.innerHTML = '<i class="fas fa-pause"></i>'; 
    } else {
        music.pause();
        musicBtn.innerHTML = '<i class="fas fa-play"></i>';
    }
}