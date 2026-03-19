const express = require("express")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

// TODO: вынести в базу данных потом
let appointments = [
  { id: 31, client: "Danylo Piatkin", email: "ceo@votremoteur.fr", phone: "+33773468454", vehicle: "Volvo V50", date: "10/03/2026 10:40", category: "Moteur", service: "Vidange moteur + filtre", mechanic: "Danylo", status: "Nouveau", message: "123", createdAt: "06/03/2026 21:34" },
  { id: 28, client: "Thomas Leclerc", email: "thomas.lec@gmail.com", phone: "+33612345678", vehicle: "Mercedes G-Class", date: "06/12/2025 10:00", category: "Moteur", service: "Vidange moteur + filtre", mechanic: "Marc", status: "Terminé", message: "", createdAt: "01/12/2025 09:00" },
  { id: 27, client: "Karim Benali", email: "k.benali@outlook.fr", phone: "+33698765432", vehicle: "Tesla Model X", date: "06/12/2025 11:40", category: "Moteur", service: "Vidange moteur + filtre", mechanic: "Danylo", status: "Nouveau", message: "", createdAt: "01/12/2025 10:00" },
  { id: 26, client: "Sophie Marin", email: "sophie.marin@free.fr", phone: "+33611223344", vehicle: "Mini Cooper", date: "06/12/2025 11:40", category: "Moteur", service: "Vidange moteur + filtre", mechanic: "Marc", status: "Nouveau", message: "", createdAt: "01/12/2025 11:00" },
  { id: 25, client: "Laurent Petit", email: "lpetit77@gmail.com", phone: "+33677889900", vehicle: "Citroën DS", date: "06/12/2025 11:40", category: "Moteur", service: "Vidange moteur + filtre", mechanic: "Danylo", status: "Terminé", message: "", createdAt: "01/12/2025 12:00" },
  { id: 24, client: "Nadia Rousseau", email: "nadia.r@email.fr", phone: "+33655443322", vehicle: "Peugeot 208", date: "15/11/2025 09:00", category: "Freinage", service: "Changement plaquettes", mechanic: "Marc", status: "Confirmé", message: "", createdAt: "10/11/2025 08:00" },
  { id: 23, client: "Pierre Fontaine", email: "p.fontaine@sfr.fr", phone: "+33644332211", vehicle: "Renault Clio", date: "10/11/2025 14:00", category: "Moteur", service: "Vidange moteur + filtre", mechanic: "Danylo", status: "Annulé", message: "", createdAt: "05/11/2025 15:00" },
]

// получить все записи
app.get("/api/appointments", (req, res) => {
  res.json(appointments)
})

// получить одну запись
app.get("/api/appointments/:id", (req, res) => {
  const id = parseInt(req.params.id)
  let found = null
  for (let i = 0; i < appointments.length; i++) {
    if (appointments[i].id === id) {
      found = appointments[i]
    }
  }
  if (!found) {
    return res.status(404).json({ error: "not found" })
  }
  res.json(found)
})

// обновить статус
app.patch("/api/appointments/:id", (req, res) => {
  const id = parseInt(req.params.id)
  const { status } = req.body

  let found = null
  for (let i = 0; i < appointments.length; i++) {
    if (appointments[i].id === id) {
      appointments[i].status = status
      found = appointments[i]
    }
  }

  if (!found) {
    return res.status(404).json({ error: "not found" })
  }
  res.json(found)
})

// добавить запись
app.post("/api/appointments", (req, res) => {
  const newId = appointments[0].id + 1
  const appt = { id: newId, ...req.body, createdAt: new Date().toLocaleDateString("fr-FR") }
  appointments.unshift(appt)
  res.status(201).json(appt)
})

app.listen(3001, () => {
  console.log("serveur lancé sur http://localhost:3001")
})
