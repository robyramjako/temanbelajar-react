const TAB = [
  { id: "all", label: "Semua" },
  { id: "tersedia", label: "Tersedia" },
  { id: "dikerjakan", label: "Dikerjakan" },
  { id: "selesai", label: "Selesai" },
];

export default function FilterTabs({ filter, jumlah, onGanti }) {
  return (
    <div className="filter-tabs" role="tablist" aria-label="Filter status sub-tugas">
      {TAB.map((t) => {
        const aktif = filter === t.id;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            className={`filter-tab${aktif ? " active" : ""}`}
            aria-selected={aktif}
            onClick={() => onGanti(t.id)}
          >
            {t.label} <span className="tab-count mono-text">{jumlah[t.id]}</span>
          </button>
        );
      })}
    </div>
  );
}