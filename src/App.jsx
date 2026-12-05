import { useState } from "react";
import "./App.css";
import WorkloadPanel from "./components/WorkloadPanel";
import FilterTabs from "./components/FilterTabs";
import DaftarTugas from "./components/DaftarTugas";
import FormTambahTugas from "./components/FormTambahTugas";
import { ANGGOTA, AWAL_TUGAS } from "./data/AwalTugas";

export default function App() {
  const [tugas, setTugas] = useState(AWAL_TUGAS);
  const [filter, setFilter] = useState("all");

  const jumlah = {
    all: tugas.length,
    tersedia: tugas.filter((t) => t.status === "tersedia").length,
    dikerjakan: tugas.filter((t) => t.status === "dikerjakan").length,
    selesai: tugas.filter((t) => t.status === "selesai").length,
  };

  const tampil = tugas.filter((t) => filter === "all" || t.status === filter);

  function klaim(id) {
    setTugas((ts) =>
      ts.map((t) =>
        t.id === id ? { ...t, status: "dikerjakan", pemilik: "Rian (Kamu)" } : t
      )
    );
  }

  function selesai(id) {
    setTugas((ts) => ts.map((t) => (t.id === id ? { ...t, status: "selesai" } : t)));
  }

  function tambah(judul, beban, tenggat) {
    setTugas((ts) => [
      ...ts,
      {
        id: `TB-${String(ts.length + 1).padStart(2, "0")}`,
        judul,
        status: "tersedia",
        pemilik: null,
        beban,
        tenggat,
      },
    ]);
  }

  return (
    <div className="app-layout">
      <main className="main-content">
        <section className="page-view" aria-label="Task Manager Kelompok">
          <header className="page-header">
            <h1 className="page-title">Task Manager Kelompok</h1>
            <p className="page-subtitle">Kelola beban sub-tugas anggota TemanBelajar.</p>
          </header>

          <WorkloadPanel anggota={ANGGOTA} tugas={tugas} />
          <FilterTabs filter={filter} jumlah={jumlah} onGanti={setFilter} />
          <DaftarTugas tugas={tampil} onKlaim={klaim} onSelesai={selesai} />
          <FormTambahTugas onTambah={tambah} />
        </section>
      </main>
    </div>
  );
}