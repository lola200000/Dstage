import { useState, useEffect } from "react"

const API = "http://localhost:3001"

function Badge({ status }) {
  let bg = "#f3f4f6"
  let color = "#6b7280"

  if (status === "Nouveau") {
    bg = "#dbeafe"
    color = "#1d4ed8"
  } else if (status === "Confirmé") {
    bg = "#dcfce7"
    color = "#16a34a"
  } else if (status === "Annulé") {
    bg = "#fee2e2"
    color = "#dc2626"
  }

  return (
    <span style={{ background: bg, color: color, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500 }}>
      {status}
    </span>
  )
}

function PageStats() {
  const [stats, setStats] = useState({ total: 0, confirmed: 0, terminated: 0 })

  useEffect(() => {
    fetch(API + "/api/appointments")
      .then(r => r.json())
      .then(data => {
        let confirmed = 0
        let terminated = 0
        for (let i = 0; i < data.length; i++) {
          if (data[i].status === "Confirmé") confirmed++
          if (data[i].status === "Terminé") terminated++
        }
        setStats({ total: data.length, confirmed, terminated })
      })
  }, [])

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 700 }}>Statistiques du garage</h1>
      <p style={{ color: "#6b7280", marginBottom: 24 }}>Suivez les visites de votre profil et les rendez-vous pris via Votre Moteur.</p>

      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 24, marginBottom: 20 }}>
        <h3 style={{ marginBottom: 4 }}>Vue d'ensemble</h3>
        <p style={{ color: "#6b7280", fontSize: 13, marginBottom: 16 }}>Indicateurs globaux pour votre garage.</p>
        {/* TODO: ajouter les visites du profil */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
          <div style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 16 }}>
            <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 8 }}>Visites du profil garage</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>33</div>
          </div>
          <div style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 16 }}>
            <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 8 }}>Rendez-vous au total</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{stats.total}</div>
          </div>
          <div style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding:16 }}>
            <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 8 }}>Rendez-vous confirmés</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{stats.confirmed}</div>
          </div>
          <div style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 16 }}>
            <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 8 }}>Rendez-vous terminés</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{stats.terminated}</div>
          </div>
        </div>
      </div>

      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 24 }}>
        <h3 style={{ marginBottom: 4 }}>Prestations les plus demandées</h3>
        <p style={{ color: "#6b7280", fontSize: 13, marginBottom: 16 }}>Les services qui reviennent le plus souvent dans vos rendez-vous.</p>
        <div style={{ fontWeight: 500 }}>Vidange moteur + filtre</div>
      </div>
    </div>
  )
}

function PageList({ onSelect }) {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("Tous")
  const [appointments, setAppointments] = useState([])

  useEffect(() => {
    fetch(API + "/api/appointments")
      .then(r => r.json())
      .then(data => setAppointments(data))
  }, [])

  const filters = ["Tous", "Nouveaux", "Confirmés", "Terminés", "Annulés"]

  const list = appointments.filter(a => {
    const q = search.toLowerCase()
    const matchSearch = !q || a.client.toLowerCase().includes(q) || a.phone.includes(q) || a.vehicle.toLowerCase().includes(q)

    let matchFilter = false
    if (filter === "Tous") {
      matchFilter = true
    } else if (filter === "Nouveaux" && a.status === "Nouveau") {
      matchFilter = true
    } else if (filter === "Confirmés" && a.status === "Confirmé") {
      matchFilter = true
    } else if (filter === "Terminés" && a.status === "Terminé") {
      matchFilter = true
    } else if (filter === "Annulés" && a.status === "Annulé") {
      matchFilter = true
    }

    return matchSearch && matchFilter
  })

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 700 }}>Rendez-vous & clients</h1>
      <p style={{ color: "#6b7280", marginBottom: 24 }}>Gérez les demandes et rendez-vous pris via Votre Moteur, comme dans une petite CRM.</p>

      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Demandes & rendez-vous</h2>
        <p style={{ color: "#6b7280", fontSize: 13, marginBottom: 16 }}>Liste des derniers clients qui ont contacté votre garage via la plateforme.</p>

        <input
          placeholder="Rechercher par nom, téléphone, email, véhicule..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ width: "100%", padding: "10px 14px", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 14, marginBottom: 12, outline: "none" }}
        />

        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{ padding: "6px 16px", borderRadius: 20, border: "1px solid #e5e7eb", cursor: "pointer", fontSize: 13,
                background: filter === f ? "#22c55e" : "#fff",
                color: filter === f ? "#fff" : "#374151"
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 12 }}>{list.length} rendez-vous au total</p>

        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: "10px 8px", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>#</th>
              <th style={{ textAlign: "left", padding: "10px 8px", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Client</th>
              <th style={{ textAlign: "left", padding: "10px 8px", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Véhicule</th>
              <th style={{ textAlign: "left", padding: "10px 8px", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Date du rdv</th>
              <th style={{ textAlign: "left", padding: "10px 8px", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Catégorie</th>
              <th style={{ textAlign: "left", padding: "10px 8px", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Prestation</th>
              <th style={{ textAlign: "left", padding: "10px 8px", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Statut</th>
            </tr>
          </thead>
          <tbody>
            {list.map(a => (
              <tr
                key={a.id}
                onClick={() => onSelect(a.id)}
                style={{ cursor: "pointer" }}
                onMouseEnter={e => e.currentTarget.style.background = "#f9fafb"}
                onMouseLeave={e => e.currentTarget.style.background = ""}
              >
                <td style={{ padding: "12px 8px", borderBottom: "1px solid #f3f4f6" }}>{a.id}</td>
                <td style={{ padding: "12px 8px", borderBottom: "1px solid #f3f4f6", fontWeight: 500 }}>{a.client}</td>
                <td style={{ padding: "12px 8px", borderBottom: "1px solid #f3f4f6", color: "#6b7280" }}>{a.vehicle}</td>
                <td style={{ padding: "12px 8px", borderBottom: "1px solid #f3f4f6" }}>{a.date}</td>
                <td style={{ padding: "12px 8px", borderBottom: "1px solid #f3f4f6", color: "#6b7280"}}>{a.category}</td>
                <td style={{ padding: "12px 8px", borderBottom: "1px solid #f3f4f6" }}>{a.service}</td>
                <td style={{ padding: "12px 8px", borderBottom: "1px solid #f3f4f6" }}><Badge status={a.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <button style={{ padding: "12px 28px", background: "#22c55e", color: "#fff", border: "none", borderRadius: 8, fontSize: 14, cursor: "pointer" }}>
            Charger plus de rendez-vous
          </button>
        </div>
      </div>
    </div>
  )
}

function PageDetail({ id, onBack }) {
  const [a, setA] = useState(null)
  const [status, setStatus] = useState("")

  useEffect(() => {
    fetch(API + "/api/appointments/" + id)
      .then(r => r.json())
      .then(data => {
        setA(data)
        setStatus(data.status)
      })
  }, [id])

  // TODO: ajouter une confirmation avant d'annuler
  function updateStatus(newStatus) {
    fetch(API + "/api/appointments/" + id, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus })
    })
      .then(r => r.json())
      .then(() => setStatus(newStatus))
  }

  if (!a) return <p style={{ padding: 32 }}>Chargement...</p>

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 700 }}>Détail du rendez-vous</h1>
      <p style={{ color: "#6b7280", marginBottom: 16 }}>Consultez les informations du client et mettez à jour le statut du rendez-vous.</p>

      <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 14, marginBottom: 20 }}>← Retour</button>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 24 }}>
          <h3 style={{ marginBottom: 4 }}>Statut du rendez-vous</h3>
          <p style={{ color: "#6b7280", fontSize: 13, marginBottom: 16 }}>Mettez à jour le statut pour suivre l'avancement de ce rendez-vous.</p>
          <button
            onClick={() => updateStatus("Confirmé")}
            style={{ width: "100%", padding: 12, background: "#2563eb", color: "#fff", border: "none", borderRadius: 8, fontSize: 14, cursor: "pointer", marginBottom: 10 }}
          >
            Confirmer le rendez-vous
          </button>
          <button
            onClick={() => updateStatus("Annulé")}
            style={{ width: "100%", padding: 12, background: "#fff", color: "#ef4444", border: "1px solid #ef4444", borderRadius: 8, fontSize: 14, cursor: "pointer" }}
          >
            Annuler
          </button>
        </div>

        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 24 }}>
          <h3 style={{ marginBottom: 12 }}>Résumé rapide</h3>
          <ul style={{ listStyle: "disc", paddingLeft: 18, fontSize: 14, lineHeight: 2, color: "#374151" }}>
            <li>Créé le {a.createdAt}</li>
            <li>Rendez-vous le {a.date}</li>
            <li>Téléphone : {a.phone}</li>
            <li>Véhicule : {a.vehicle}</li>
            <li>Service : <strong>{a.service}</strong></li>
          </ul>
        </div>
      </div>

      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700 }}>Rendez-vous #{a.id}</h2>
            <p style={{ color: "#6b7280", fontSize: 13 }}>Créé le {a.createdAt}</p>
            <span style={{ display: "inline-block", marginTop: 8, background: "#ede9fe", color: "#7c3aed", padding: "3px 12px", borderRadius: 20, fontSize: 13 }}>
              Rendez-vous le {a.date}
            </span>
          </div>
          <Badge status={status} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          <div>
            <h4 style={{ marginBottom: 12 }}>Client</h4>
            <div style={{ fontSize: 11, color: "#9ca3af", letterSpacing: "0.05em", marginBottom: 4 }}>NOM</div>
            <div style={{ fontSize: 15, marginBottom: 12 }}>{a.client}</div>
            <div style={{ fontSize: 11, color: "#9ca3af", letterSpacing: "0.05em", marginBottom: 4 }}>CONTACT</div>
            <div style={{ color: "#2563eb", fontSize: 15 }}>{a.email}</div>
            <div style={{fontSize: 15, marginBottom: 12 }}>{a.phone}</div>
            <div style={{ fontSize: 11, color: "#9ca3af", letterSpacing: "0.05em", marginBottom: 4 }}>VÉHICULE</div>
            <div style={{ fontSize: 15 }}>{a.vehicle}</div>
          </div>
          <div>
            <h4 style={{ marginBottom: 12 }}>Prestation</h4>
            <div style={{ fontSize: 15, marginBottom: 4 }}>{a.service}</div>
            <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 12 }}>Catégorie: {a.category}</div>
            <div style={{ fontSize: 11, color: "#9ca3af", letterSpacing: "0.05em", marginBottom: 4 }}>DATE / HEURE</div>
            <div style={{ fontSize: 15, marginBottom: 12 }}>{a.date}</div>
            <div style={{ fontSize: 11, color: "#9ca3af", letterSpacing: "0.05em", marginBottom: 4 }}>MÉCANICIEN</div>
            <div style={{ fontSize: 15 }}>{a.mechanic}</div>
          </div>
        </div>

        {a.message && (
          <div style={{ marginTop: 20 }}>
            <h4 style={{ marginBottom: 8 }}>Message du client</h4>
            <div style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 12, fontSize: 14, color: "#374151", background: "#fafafa" }}>{a.message}</div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function App() {
  const [tab, setTab] = useState("rendez-vous")
  const [selectedId, setSelectedId] = useState(null)

  const tabs = [
    { id: "statistiques", label: "Statistiques" },
    { id: "planning", label: "Planning de l'atelier" },
    { id: "rendez-vous", label: "Rendez-vous" },
    { id: "parametres", label: "Paramètres" },
  ]

  const isDetail = tab === "detail"

  return (
    <div style={{ minHeight: "100vh", background: "#f3f4f6", fontFamily: "system-ui, sans-serif" }}>

      <nav style={{ background: "#fff", borderBottom: "1px solid #e5e7eb", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ display: "flex", gap: 4 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => { setTab(t.id); setSelectedId(null) }}
              style={{ padding: "16px", border: "none", cursor: "pointer", fontSize: 14,
                background: tab === t.id ? "#22c55e" : "none",
                color: tab === t.id ? "#fff" : "#6b7280",
                borderRadius: tab === t.id ? 8 : 0
              }}
            >
              {t.label}
            </button>
          ))}
          {isDetail && (
            <button style={{ padding: "16px", border: "none", cursor: "pointer", fontSize: 14, background: "#22c55e", color: "#fff", borderRadius: 8 }}>
              Rendez-vous #{selectedId}
            </button>
          )}
        </div>
        {tab === "rendez-vous" && (
          <button style={{ padding: "8px 16px", border: "1px solid #e5e7eb", background: "#fff", borderRadius: 8, fontSize: 14, cursor: "pointer" }}>
            Ajouter un client
          </button>
        )}
      </nav>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px" }}>
        {tab === "statistiques" && <PageStats />}
        {tab === "rendez-vous" && <PageList onSelect={id => { setSelectedId(id); setTab("detail") }} />}
        {isDetail && <PageDetail id={selectedId} onBack={() => { setTab("rendez-vous"); setSelectedId(null) }} />}
        {(tab === "planning" || tab === "parametres") && (
          <div>
            <h2>{tabs.find(t => t.id === tab)?.label}</h2>
            <p style={{ color: "#6b7280" }}>En cours de développement.</p>
          </div>
        )}
      </div>
    </div>
  )
}
