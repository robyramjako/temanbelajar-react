import { useState } from "react";

export default function FormTambahTugas({ onTambah }) {
  const [judul, setJudul] = useState("");
  const [beban, setBeban] = useState("");
  const [tenggat, setTenggat] = useState("");
  const [error, setError] = useState("");

  function kirim(e) {
    e.preventDefault();
    if (!judul.trim() || !beban || !tenggat.trim()) {
      setError("Nama sub-tugas, bobot beban, dan tenggat wajib diisi.");
      return;
    }
    onTambah(judul.trim(), beban, tenggat.trim());
    setJudul("");
    setBeban("");
    setTenggat("");
    setError("");
  }

  return (
    <section className="card-box quick-add-box" aria-labelledby="quick-add-heading">
      <h2 className="section-subheading" id="quick-add-heading">Tambah Sub-Tugas Kelompok Baru</h2>

      <form className="quick-add-form" onSubmit={kirim} noValidate>
        <div className="quick-add-grid">
          <div className="field-wrap">
            <label htmlFor="task-title-input">Nama Sub-Tugas</label>
            <input
              id="task-title-input"
              type="text"
              placeholder="Contoh: Menyusun Skenario Usability Testing"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
            />
          </div>

          <div className="field-wrap">
            <label htmlFor="task-weight-input">Bobot Beban</label>
            <select id="task-weight-input" value={beban} onChange={(e) => setBeban(e.target.value)}>
              <option value="">Pilih bobot</option>
              <option value="Ringan">Ringan</option>
              <option value="Sedang">Sedang</option>
              <option value="Berat">Berat</option>
            </select>
          </div>

          <div className="field-wrap">
            <label htmlFor="task-deadline-input">Tenggat</label>
            <input
              id="task-deadline-input"
              type="text"
              placeholder="Contoh: 2 Nov"
              value={tenggat}
              onChange={(e) => setTenggat(e.target.value)}
            />
          </div>

          <div className="field-action">
            <button type="submit" className="btn-primary">+ Tambah Tugas</button>
          </div>
        </div>

        {error && <p className="form-error" role="alert">{error}</p>}
      </form>
    </section>
  );
}