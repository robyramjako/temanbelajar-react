const DOT = { Ringan: "dot-light", Sedang: "dot-medium", Berat: "dot-heavy" };
const BADGE = { tersedia: "badge-tersedia", dikerjakan: "badge-dikerjakan", selesai: "badge-selesai" };
const LABEL = { tersedia: "Tersedia", dikerjakan: "Dikerjakan", selesai: "Selesai" };

export default function KartuTugas({ tugas, onKlaim, onSelesai }) {
  const milikSaya = tugas.pemilik === "Rian (Kamu)";

  return (
    <article className="task-card">
      <div className="task-info">
        <div className="task-title-row">
          <span className="task-code mono-text">{tugas.id}</span>
          <h3 className="task-title">{tugas.judul}</h3>
          <span className={`status-badge ${BADGE[tugas.status]}`}>{LABEL[tugas.status]}</span>
        </div>
        <div className="task-meta">
          <span className="meta-item">
            <span className={`weight-dot ${DOT[tugas.beban]}`}></span>Beban: {tugas.beban}
          </span>
          <span className="meta-item mono-text">Tenggat: {tugas.tenggat}</span>
          <span className="meta-item task-pic">
            Penanggung Jawab: <strong>{tugas.pemilik ?? "Belum ada"}</strong>
          </span>
        </div>
      </div>

      <div className="task-actions">
        {tugas.status === "tersedia" && (
          <button type="button" className="btn-primary btn-claim" onClick={() => onKlaim(tugas.id)}>
            Klaim Tugas
          </button>
        )}
        {tugas.status === "dikerjakan" && milikSaya && (
          <button type="button" className="btn-secondary btn-complete" onClick={() => onSelesai(tugas.id)}>
            Tandai Selesai
          </button>
        )}
        {tugas.status === "dikerjakan" && !milikSaya && (
          <span className="owner-pill">Dikerjakan {tugas.pemilik}</span>
        )}
      </div>
    </article>
  );
}