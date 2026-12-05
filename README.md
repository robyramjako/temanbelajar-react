# TemanBelajar — Task Manager (React + Vite)

Versi React dari halaman **Task Manager Kelompok** pada Tugas 2 (wireframe TemanBelajar),
dibuat ulang dengan komponen, props, dan state React.

## Fitur

- Daftar sub-tugas dengan status **Tersedia / Dikerjakan / Selesai**
- Filter status dengan badge jumlah tugas
- Klaim tugas dan tandai selesai (update state imutabel)
- Form tambah sub-tugas dengan validasi
- Panel beban anggota yang dihitung otomatis dari state (data turunan)

## Teknologi

- React 19 + Vite
- CSS dari Tugas 2 (`App.css`) — tanpa framework CSS
- State lokal dengan `useState`, tanpa library state management

## Struktur

```
src/
├── App.jsx                  # pemilik state tugas & filter
├── App.css                  # stylesheet TemanBelajar
├── data/awalTugas.js        # data anggota + tugas awal
└── components/
    ├── KartuTugas.jsx
    ├── DaftarTugas.jsx
    ├── FilterTabs.jsx
    ├── WorkloadPanel.jsx
    └── FormTambahTugas.jsx
```

## Komponen

| Komponen | Props | State |
|---|---|---|
| `WorkloadPanel` | `anggota`, `tugas` | — |
| `FilterTabs` | `filter`, `jumlah`, `onGanti` | — |
| `DaftarTugas` | `tugas`, `onKlaim`, `onSelesai` | — |
| `KartuTugas` | `tugas`, `onKlaim`, `onSelesai` | — |
| `FormTambahTugas` | `onTambah` | `judul`, `beban`, `tenggat`, `error` |

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

## Catatan

Data disimpan di state React (belum ada localStorage/backend), jadi refresh halaman
mengembalikan daftar ke data awal.
