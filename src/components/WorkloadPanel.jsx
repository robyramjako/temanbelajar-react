export default function WorkloadPanel({ anggota, tugas }) {
  return (
    <section className="card-box workload-box" aria-labelledby="workload-heading">
      <div className="workload-top-bar">
        <h2 className="section-subheading" id="workload-heading">Kapasitas Beban Tugas Anggota</h2>
        <span className="workload-hint">Target ideal: 1 sampai 2 tugas per anggota</span>
      </div>

      <div className="workload-grid">
        {anggota.map((a) => {
          const jumlah = tugas.filter((t) => t.pemilik === a.nama).length;
          return (
            <div className="member-workload-card" key={a.id}>
              <div className="member-meta">
                <div className="member-ident-sm">
                  <span className={`avatar-chip-sm ${a.kelas}`}>{a.inisial}</span>
                  <span className="member-name">{a.nama}</span>
                </div>
                <span className="member-count mono-text">{jumlah} tugas</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${Math.min(100, jumlah * 45)}%` }}></div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}