import { useState } from "react";
import { appointments } from "../data";

const statusFilters = ["Tous", "Nouveaux", "Confirmés", "Terminés", "Annulés"];

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long" }) + " " + d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
}

function StatusBadge({ status }) {
  const colors = {
    Nouveau: "badge-blue",
    Confirmé: "badge-green",
    Terminé: "badge-gray",
    Annulé: "badge-red",
  };
  return <span className={`badge ${colors[status] || "badge-gray"}`}>{status}</span>;
}

export default function Appointments({ onSelect }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tous");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [visible, setVisible] = useState(5);

  const filtered = appointments.filter(a => {
    const matchSearch = search === "" ||
      a.client.toLowerCase().includes(search.toLowerCase()) ||
      a.phone.includes(search) ||
      a.email.includes(search) ||
      a.vehicle.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "Tous" ||
      (filter === "Nouveaux" && a.status === "Nouveau") ||
      (filter === "Confirmés" && a.status === "Confirmé") ||
      (filter === "Terminés" && a.status === "Terminé") ||
      (filter === "Annulés" && a.status === "Annulé");
    const apptDate = new Date(a.date);
    const matchFrom = !dateFrom || apptDate >= new Date(dateFrom);
    const matchTo = !dateTo || apptDate <= new Date(dateTo);
    return matchSearch && matchFilter && matchFrom && matchTo;
  });

  return (
    <div className="page">
      <h1>Rendez-vous &amp; clients</h1>
      <p className="subtitle">Gérez les demandes et rendez-vous pris via Votre Moteur, comme dans une petite CRM.</p>

      <div className="card">
        <h2>Demandes &amp; rendez-vous</h2>
        <p className="card-subtitle">Liste des derniers clients qui ont contacté votre garage via la plateforme.</p>

        <div className="filters-row">
          <input
            className="search-input"
            placeholder="Rechercher par nom, téléphone, email, véhicule..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className="date-filters">
            <span>Du</span>
            <input type="date" className="date-input" value={dateFrom} onChange={e => setDateFrom(e.target.value)} />
            <span>au</span>
            <input type="date" className="date-input" value={dateTo} onChange={e => setDateTo(e.target.value)} />
          </div>
        </div>

        <div className="status-filters">
          {statusFilters.map(f => (
            <button key={f} className={`filter-btn ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>

        <p className="count-label">{filtered.length} rendez-vous au total</p>

        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Client</th>
              <th>Véhicule</th>
              <th>Date du rdv</th>
              <th>Catégorie</th>
              <th>Prestation</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, visible).map(a => (
              <tr key={a.id} className="table-row" onClick={() => onSelect(a.id)}>
                <td>{a.id}</td>
                <td className="client-name">{a.client}</td>
                <td className="vehicle-name">{a.vehicle}</td>
                <td>{formatDate(a.date)}</td>
                <td className="category-text">{a.category}</td>
                <td>{a.service}</td>
                <td><StatusBadge status={a.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>

        {visible < filtered.length && (
          <div className="load-more-wrap">
            <button className="btn-load-more" onClick={() => setVisible(v => v + 5)}>
              Charger plus de rendez-vous
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
