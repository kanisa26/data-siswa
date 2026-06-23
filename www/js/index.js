let bootstrapModal;

// Browser
document.addEventListener(
    'DOMContentLoaded',
    initApp
);

// Cordova
document.addEventListener(
    'deviceready',
    initApp,
    false
);

function initApp() {

    bootstrapModal =
        new bootstrap.Modal(
            document.getElementById('modalSiswa')
        );

    tampilkanData();
}

// MODAL TAMBAH
function bukaModalTambah() {

    document.getElementById('editIndex').value = "";
    document.getElementById('nama').value = "";
    document.getElementById('alamat').value = "";
    document.getElementById('nohp').value = "";

    document.getElementById('warningNama')
        .classList.add('d-none');

    document.getElementById('warningNoHp')
        .classList.add('d-none');

    document.getElementById('modalTitle').innerText =
        "Tambah Siswa";

    bootstrapModal.show();
}

// VALIDASI NAMA
function validasiNama() {

    let input =
        document.getElementById('nama');

    let warning =
        document.getElementById('warningNama');

    if (/[0-9]/.test(input.value)) {

        warning.classList.remove('d-none');

        input.value =
            input.value.replace(/[0-9]/g, '');

    } else {

        warning.classList.add('d-none');

    }
}

// VALIDASI NO HP
function validasiNoHp() {

    let input =
        document.getElementById('nohp');

    let warning =
        document.getElementById('warningNoHp');

    let value = input.value;

    // Hapus huruf
    if (/[^0-9+]/.test(value)) {

        warning.innerText =
            "No HP tidak boleh huruf";

        warning.classList.remove('d-none');

        input.value =
            value.replace(/[^0-9+]/g, '');

        return;
    }

    // +62
    if (value.startsWith("+62")) {

        if (value.length > 15) {

            warning.innerText =
                "No HP +62 maksimal 15 digit";

            warning.classList.remove('d-none');

        } else {

            warning.classList.add('d-none');

        }

    }

    // 08
    else if (value.startsWith("08")) {

        if (value.length > 12) {

            warning.innerText =
                "No HP 08 maksimal 12 digit";

            warning.classList.remove('d-none');

        } else {

            warning.classList.add('d-none');

        }

    }

    else {

        warning.classList.add('d-none');

    }
}

// SIMPAN
function simpanData() {

    let nama =
        document.getElementById('nama').value.trim();

    let alamat =
        document.getElementById('alamat').value.trim();

    let nohp =
        document.getElementById('nohp').value.trim();

    let editIndex =
        document.getElementById('editIndex').value;

    if (
        nama === "" ||
        alamat === "" ||
        nohp === ""
    ) {

        alert("Semua input wajib diisi!");

        return;
    }

    // VALIDASI NAMA
    let regexHuruf =
        /^[a-zA-Z\s]+$/;

    if (!regexHuruf.test(nama)) {

        alert("Nama hanya boleh huruf!");

        return;
    }

    // VALIDASI NO HP
    if (nohp.startsWith("+62")) {

        if (nohp.length > 15) {

            alert("No HP +62 maksimal 15 digit");

            return;
        }

    }

    else if (nohp.startsWith("08")) {

        if (nohp.length > 12) {

            alert("No HP 08 maksimal 12 digit");

            return;
        }

    }

    else {

        alert("No HP harus diawali +62 atau 08");

        return;
    }

    let listSiswa =
        JSON.parse(
            localStorage.getItem('databaseSiswa')
        ) || [];

    let dataSiswa = {
        nama,
        alamat,
        nohp
    };

    // TAMBAH
    if (editIndex === "") {

        listSiswa.push(dataSiswa);

    }

    // EDIT
    else {

        listSiswa[editIndex] = dataSiswa;

    }

    localStorage.setItem(
        'databaseSiswa',
        JSON.stringify(listSiswa)
    );

    bootstrapModal.hide();

    triggerAlert(
        "Data berhasil disimpan!"
    );

    tampilkanData();
}

// TAMPILKAN DATA
function tampilkanData() {

    let listSiswa =
        JSON.parse(
            localStorage.getItem('databaseSiswa')
        ) || [];

    let keyword =
        document.getElementById('cariSiswa')
        .value
        .toLowerCase();

    let tabel =
        document.getElementById('tabelSiswa');

    tabel.innerHTML = "";

    let nomor = 1;

    listSiswa.forEach((siswa, index) => {

        if (
            siswa.nama.toLowerCase()
            .includes(keyword)
        ) {

            tabel.innerHTML += `
            
            <tr>

                <td>${nomor++}</td>

                <td class="fw-semibold">
                    ${siswa.nama}
                </td>

                <td class="text-center">

                    <div class="d-flex justify-content-center gap-1">

                        <!-- LIHAT -->
                        <button
                            class="btn btn-info btn-action text-white"
                            onclick="lihatData(${index})">

                            <i class="bi bi-eye-fill"></i>

                        </button>

                        <!-- EDIT -->
                        <button
                            class="btn btn-warning btn-action text-white"
                            onclick="persiapanEdit(${index})">

                            <i class="bi bi-pencil-square"></i>

                        </button>

                        <!-- HAPUS -->
                        <button
                            class="btn btn-danger btn-action"
                            onclick="hapusData(${index})">

                            <i class="bi bi-trash"></i>

                        </button>

                    </div>

                </td>

            </tr>
            `;
        }
    });

    if (tabel.innerHTML === "") {

        tabel.innerHTML = `
        
        <tr>

            <td colspan="3"
                class="text-center text-muted py-3">

                Tidak ada data siswa

            </td>

        </tr>
        `;
    }
}

// LIHAT DATA
function lihatData(index) {

    let listSiswa =
        JSON.parse(
            localStorage.getItem('databaseSiswa')
        ) || [];

    let siswa =
        listSiswa[index];

    alert(
        "Nama: " + siswa.nama +
        "\nAlamat: " + siswa.alamat +
        "\nNo HP: " + siswa.nohp
    );
}

// EDIT
function persiapanEdit(index) {

    let listSiswa =
        JSON.parse(
            localStorage.getItem('databaseSiswa')
        ) || [];

    let siswa =
        listSiswa[index];

    document.getElementById('nama').value =
        siswa.nama;

    document.getElementById('alamat').value =
        siswa.alamat;

    document.getElementById('nohp').value =
        siswa.nohp;

    document.getElementById('editIndex').value =
        index;

    document.getElementById('modalTitle').innerText =
        "Edit Data Siswa";

    bootstrapModal.show();
}

// HAPUS
function hapusData(index) {

    if (
        confirm("Yakin ingin menghapus data?")
    ) {

        let listSiswa =
            JSON.parse(
                localStorage.getItem('databaseSiswa')
            ) || [];

        listSiswa.splice(index, 1);

        localStorage.setItem(
            'databaseSiswa',
            JSON.stringify(listSiswa)
        );

        triggerAlert(
            "Data berhasil dihapus!"
        );

        tampilkanData();
    }
}

// ALERT
function triggerAlert(pesan) {

    let alertBox =
        document.getElementById('alertSukses');

    alertBox.innerText = pesan;

    alertBox.classList.remove('d-none');

    setTimeout(() => {

        alertBox.classList.add('d-none');

    }, 3000);
}