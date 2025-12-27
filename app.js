import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm"

// Usa tus credenciales reales
const supabaseUrl = "https://hgilmlrwpkdmsomtsroa.supabase.co"
const supabaseKey = "sb_publishable_Tr2nRwf7FI99nyILOk4jMA_WJ8nIUZV"
const supabase = createClient(supabaseUrl, supabaseKey)

// ---------------- FUNCION ELIMINAR ----------------
async function eliminar(tabla, id, callback) {
  const { error } = await supabase.from(tabla).delete().eq("id", id)
  if (error) { console.error(error); return }
  callback()
}

// ---------------- USUARIOS ----------------
const userForm = document.getElementById("user-form")
const userList = document.getElementById("user-list")

async function cargarUsuarios() {
  const { data, error } = await supabase.from("users").select("*").order("id", { ascending: true })
  if (error) { console.error(error); return }
  userList.innerHTML = ""
  data.forEach(u => {
    const li = document.createElement("li")
    li.className = "list-group-item d-flex justify-content-between align-items-center"
    li.innerHTML = `<span>${u.username}</span>`
    const btnDel = document.createElement("button")
    btnDel.className = "btn btn-outline-danger btn-sm"
    btnDel.textContent = "Eliminar"
    btnDel.onclick = () => eliminar("users", u.id, cargarUsuarios)
    li.appendChild(btnDel)
    userList.appendChild(li)
  })
}

userForm.addEventListener("submit", async e => {
  e.preventDefault()
  const nuevo = {
    username: document.getElementById("username").value,
    password: document.getElementById("password").value
  }
  const { error } = await supabase.from("users").insert([nuevo])
  if (error) { console.error(error); return }
  alert("Usuario guardado correctamente ✅")
  userForm.reset()
  cargarUsuarios()
})

// ---------------- UBICACIONES ----------------
const locationForm = document.getElementById("location-form")
const locationList = document.getElementById("location-list")

async function cargarUbicaciones() {
  const { data, error } = await supabase.from("locations").select("*").order("id", { ascending: true })
  if (error) { console.error(error); return }
  locationList.innerHTML = ""
  data.forEach(l => {
    const li = document.createElement("li")
    li.className = "list-group-item d-flex justify-content-between align-items-center"
    li.innerHTML = `<span><strong>${l.title}</strong> — ${l.address || "Sin dirección"}</span>`
    const btnDel = document.createElement("button")
    btnDel.className = "btn btn-outline-danger btn-sm"
    btnDel.textContent = "Eliminar"
    btnDel.onclick = () => eliminar("locations", l.id, cargarUbicaciones)
    li.appendChild(btnDel)
    locationList.appendChild(li)
  })
}

locationForm.addEventListener("submit", async e => {
  e.preventDefault()
  const nuevo = {
    title: document.getElementById("title").value,
    address: document.getElementById("address").value,
    latitude: document.getElementById("latitude").value || null,
    longitude: document.getElementById("longitude").value || null
  }
  const { error } = await supabase.from("locations").insert([nuevo])
  if (error) { console.error(error); return }
  alert("Ubicación guardada correctamente ✅")
  locationForm.reset()
  cargarUbicaciones()
})

// ---------------- CONTACTOS ----------------
const contactForm = document.getElementById("contact-form")
const contactList = document.getElementById("contact-list")

async function cargarContactos() {
  const { data, error } = await supabase.from("contacts").select("*").order("id", { ascending: true })
  if (error) { console.error(error); return }
  contactList.innerHTML = ""
  data.forEach(c => {
    const li = document.createElement("li")
    li.className = "list-group-item d-flex justify-content-between align-items-center"
    li.innerHTML = `<span><strong>${c.full_name}</strong> — ${c.username || "Sin usuario"} — ${c.phone || "Sin teléfono"}</span>`
    const btnDel = document.createElement("button")
    btnDel.className = "btn btn-outline-danger btn-sm"
    btnDel.textContent = "Eliminar"
    btnDel.onclick = () => eliminar("contacts", c.id, cargarContactos)
    li.appendChild(btnDel)
    contactList.appendChild(li)
  })
}

contactForm.addEventListener("submit", async e => {
  e.preventDefault()
  const nuevo = {
    full_name: document.getElementById("full_name").value,
    username: document.getElementById("username_contact").value,
    phone: document.getElementById("phone").value
  }
  const { error } = await supabase.from("contacts").insert([nuevo])
  if (error) { console.error(error); return }
  alert("Contacto guardado correctamente ✅")
  contactForm.reset()
  cargarContactos()
})

// ---------------- EVENTOS ----------------
const eventForm = document.getElementById("event-form")
const eventList = document.getElementById("event-list")

async function cargarEventos() {
  const { data, error } = await supabase.from("events").select("*").order("id", { ascending: true })
  if (error) { console.error(error); return }
  eventList.innerHTML = ""
  data.forEach(ev => {
    const li = document.createElement("li")
    li.className = "list-group-item d-flex justify-content-between align-items-center"
    const fechas = `${ev.start_at} → ${ev.end_at}`
    li.innerHTML = `<span><strong>${ev.title}</strong> — ${ev.classification || "Sin clasificación"}<br><small class="muted">${fechas}</small></span>`
    const btnEdit = document.createElement("button")
    btnEdit.className = "btn btn-outline-primary btn-sm me-2"
    btnEdit.textContent = "Editar"
    btnEdit.onclick = () => cargarFormularioEvento(ev)
    const btnDel = document.createElement("button")
    btnDel.className = "btn btn-outline-danger btn-sm"
    btnDel.textContent = "Eliminar"
    btnDel.onclick = () => eliminar("events", ev.id, cargarEventos)
    li.appendChild(btnEdit)
    li.appendChild(btnDel)
    eventList.appendChild(li)
  })
}

function cargarFormularioEvento(ev) {
  document.getElementById("event-id").value = ev.id
  document.getElementById("event-title").value = ev.title || ""
  document.getElementById("classification").value = ev.classification || ""
  document.getElementById("start_at").value = (ev.start_at || "").replace("Z","")
  document.getElementById("end_at").value = (ev.end_at || "").replace("Z","")
  document.getElementById("description").value = ev.description || ""
  document.getElementById("location_id").value = ev.location_id || ""
}

eventForm.addEventListener("submit", async e => {
  e.preventDefault()
  const id = document.getElementById("event-id").value
  const payload = {
    title: document.getElementById("event-title").value,
    classification: document.getElementById("classification").value,
    start_at: document.getElementById("start_at").value,
    end_at: document.getElementById("end_at").value,
    description: document.getElementById("description").value,
    location_id: document.getElementById("location_id").value || null
  }
  let error
  if (id) {
    ({ error } = await supabase.from("events").update(payload).eq("id", id))
  } else {
    ({ error } = await supabase.from("events").insert([payload]))
  }
  if (error) { console.error(error); return }
  alert("Evento guardado correctamente ✅")
  eventForm.reset()
  document.getElementById("event-id").value = ""
  cargarEventos()
})

// ---------------- INICIALIZAR ----------------
cargarUsuarios()
cargarUbicaciones()
cargarContactos()
cargarEventos()
