import KartuTugas from "./KartuTugas";

export default function DaftarTugas({ tugas, onKlaim, onSelesai }) {
  if (tugas.length === 0) {
    return <p className="empty-state">Belum ada sub-tugas pada kategori status ini.</p>;
  }

  return (
    <section className="task-list-section" aria-label="Daftar sub-tugas kelompok">
      <div className="task-cards">
        {tugas.map((t) => (
          <KartuTugas key={t.id} tugas={t} onKlaim={onKlaim} onSelesai={onSelesai} />
        ))}
      </div>
    </section>
  );
}