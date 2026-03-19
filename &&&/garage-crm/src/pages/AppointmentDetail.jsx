import { useState } from "react";
import { appointments } from "../data";

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("fr-FR") + " " + d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
}

function StatusBadge({ status }) {
  const colors = { Nouveau: "badge-blue", Confirmé: "badge-green", Terminé: "badge-gray", Annulé: "badge-red" };
  return <span className={`badge ${colors[status] || "badge-gray"}`}>{status}</span>;
}

export default function AppointmentDetail({ id, onBack }) {
  const appt = appointments.find(a => a.id === id);
  const [status, setStatus] = useState(appt?.status || "Nouveau");

  if (!appt) return <div className="page"><p>Rendez-vous introuvable.</p></div>;

  return (
    <div className="page">
      <h1>Détail du rendez-vous</h1>
      <p className="subtitle">Consultez les informations du client et mettez à jour le statut du rendez-vous.</p>

      <button className="back-btn" onClick={onBack}>← Retour</button>

      <div className="detail-top-grid">
        <div className="card">
          <h3>Statut du rendez-vous</h3>
          <p className="card-subtitle">Mettez à jour le statut pour suivre l'avancement de ce rendez-vous.</p>
          <button className="btn-confirm" onClick={() => setStatus("Confirmé")}>Confirmer le rendez-vous</button>
          <button className="btn-cancel" onClick={() => setStatus("Annulé")}>Annuler</button>
        </div>
        <div className="card">
          <h3>Résumé rapide</h3>
          <ul className="summary-list">
            <li>Créé le {formatDate(appt.createdAt)}</li>
            <li>Rendez-vous le {formatDate(appt.date)}</li>
            <li>Téléphone : {appt.phone}</li>
            <li>Véhicule : {appt.vehicle}</li>
            <li>Service : <strong>{appt.service}</strong></li>
          </ul>
        </div>
      </div>

      <div className="card">
        <div className="detail-header">
          <div>
            <h2>Rendez-vous #{appt.id}</h2>
            <p className="card-subtitle">Créé le {formatDate(appt.createdAt)}</p>
            <span className="date-badge">Rendez-vous le {formatDate(appt.date)}</span>
          </div>
          <StatusBadge status={status} />
        </div>

        <div className="detail-grid">
          <div>
            <h4>Client</h4>
            <div className="field-label">NOM</div>
            <div className="field-value">{appt.client}</div>
            <div className="field-label">CONTACT</div>
            <div className="field-value link">{appt.email}</div>
            <div className="field-value">{appt.phone}</div>
            <div className="field-label">VÉHICULE</div>
            <div className="field-value">{appt.vehicle}</div>
          </div>
          <div>
            <h4>Prestation</h4>
            <div className="field-value">{appt.service}</div>
            <div className="field-value muted">Catégorie: {appt.category}</div>
            <div className="field-label">DATE / HEURE</div>
            <div className="field-value">{formatDate(appt.date)}</div>
            <div className="field-label">MÉCANICIEN</div>
            <div className="field-value">{appt.mechanic}</div>
          </div>
        </div>

        {appt.message && (
          <div className="message-section">
            <h4>Message du client</h4>
            <div className="message-box">{appt.message}</div>
          </div>
        )}
      </div>
    </div>
  );
}
