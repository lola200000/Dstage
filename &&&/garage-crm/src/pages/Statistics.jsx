import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { visitStats, appointments } from "../data";

const periods = ["1 j", "7 j", "30 j", "60 j", "Tout"];
const servicePeriods = ["7 jours", "30 jours", "12 mois"];

export default function Statistics() {
  const [visitPeriod, setVisitPeriod] = useState("7 j");
  const [servicePeriod, setServicePeriod] = useState("7 jours");

  const total = appointments.length;
  const confirmed = appointments.filter(a => a.status === "Confirmé").length;
  const terminated = appointments.filter(a => a.status === "Terminé").length;

  return (
    <div className="page">
      <h1>Statistiques du garage</h1>
      <p className="subtitle">Suivez les visites de votre profil et les rendez-vous pris via Votre Moteur.</p>

      <div className="card">
        <h3>Vue d'ensemble</h3>
        <p className="card-subtitle">Indicateurs globaux pour votre garage.</p>
        <div className="stats-grid">
          <div className="stat-box">
            <div className="stat-label">Visites du profil garage</div>
            <div className="stat-value">33</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Rendez-vous au total</div>
            <div className="stat-value">{total}</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Rendez-vous confirmés</div>
            <div className="stat-value">{confirmed}</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Rendez-vous terminés</div>
            <div className="stat-value">{terminated}</div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Évolution des visites</h3>
        <p className="card-subtitle">Nombre de visites de votre page garage par jour.</p>
        <div className="chart-header">
          <span className="chart-meta">Période : 7 derniers jours · 1 vue</span>
          <div className="period-btns">
            {periods.map(p => (
              <button key={p} className={`period-btn ${visitPeriod === p ? "active" : ""}`} onClick={() => setVisitPeriod(p)}>{p}</button>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={visitStats}>
            <defs>
              <linearGradient id="visitGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Area type="monotone" dataKey="visits" stroke="#3b82f6" fill="url(#visitGrad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h3>Prestations les plus demandées</h3>
        <p className="card-subtitle">Les services qui reviennent le plus souvent dans vos rendez-vous.</p>
        <div className="chart-header">
          <span className="chart-meta">Période : 7 derniers jours · 1 rendez-vous</span>
          <div className="period-btns">
            {servicePeriods.map(p => (
              <button key={p} className={`period-btn ${servicePeriod === p ? "active" : ""}`} onClick={() => setServicePeriod(p)}>{p}</button>
            ))}
          </div>
        </div>
        <div className="service-item">Vidange moteur + filtre</div>
      </div>
    </div>
  );
}
