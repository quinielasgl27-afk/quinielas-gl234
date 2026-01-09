// ==============================
// DATOS DE LOS PARTIDOS
// ==============================
const partidosData = [
  "Milan vs Florentina",
  "Inter de Milán vs Napoli",
  "Heerenveen vs Feyenoord",
  "SC Telstar vs Ajax",
  "Bayern de Múnich vs Wolfsburgo",
  "Pumas vs Querétaro",
  "Atl. San Luis vs Tigres"
];

// ==============================
// VARIABLES PRINCIPALES
// ==============================
let quinielas = [];
let seleccionActual = [];

const cont = document.getElementById("partidos");

// ==============================
// PINTAR PARTIDOS EN HTML
// ==============================
partidosData.forEach((p, i) => {
  cont.innerHTML += `
    <div class="partido">
      <span>${p.split(" vs ")[0]}</span>
      <div>
        <button onclick="sel(${i},'L',this)">L</button>
        <button onclick="sel(${i},'E',this)">E</button>
        <button onclick="sel(${i},'V',this)">V</button>
      </div>
      <span>${p.split(" vs ")[1]}</span>
    </div>
  `;
});

// ==============================
// SELECCIÓN DE L-E-V
// ==============================
function sel(i, v, btn) {
  seleccionActual[i] = v;
  btn.parentNode.querySelectorAll("button").forEach(b => b.classList.remove("seleccionado"));
  btn.classList.add("seleccionado");
}

// ==============================
// AGREGAR QUINIELA
// ==============================
function agregar() {
  const nombre = document.getElementById("nombre").value;
  if (!nombre) return alert("Ingresa tu nombre");

  // Guardar copia de seleccionActual, no referencia
  quinielas.push({ nombre, seleccionActual: [...seleccionActual] });

  actualizar();
  mostrarRegistros();
  limpiar();
}

// ==============================
// FUNCION CALCULAR TOTAL CON PROMOCIONES
// ==============================
function calcularTotal(cantidad) {
  let total = 0;

  if (cantidad >= 6) {
    const bloques6 = Math.floor(cantidad / 6);
    const resto = cantidad % 6;
    total += bloques6 * 100;

    // Promo de 3 quinielas al resto
    const bloques3 = Math.floor(resto / 3);
    const restante = resto % 3;
    total += bloques3 * 50;
    total += restante * 10;
  } else if (cantidad >= 3) {
    const bloques3 = Math.floor(cantidad / 3);
    const restante = cantidad % 3;
    total += bloques3 * 50;
    total += restante * 10;
  } else {
    total = cantidad * 10;
  }

  return total;
}

// ==============================
// ACTUALIZAR TOTALES Y WHATSAPP
// ==============================
function actualizar() {
  document.getElementById("totalQ").innerText = quinielas.length;
  document.getElementById("totalP").innerText = calcularTotal(quinielas.length);

  let texto = "Quiniela Quinielas GL\n\n";
  quinielas.forEach(q => {
    texto += `${q.nombre}: ${q.seleccionActual.join("-")}\n`;
  });

  document.getElementById("whatsapp").href =
    "https://wa.me/522731180394?text=" + encodeURIComponent(texto);
}

// ==============================
// MOSTRAR REGISTROS ABAJO
// ==============================
function mostrarRegistros() {
  const cont = document.getElementById("registros");
  cont.innerHTML = "";

  quinielas.forEach((q, i) => {
    cont.innerHTML += `
      <p>
        ${i + 1}. <strong>${q.nombre}</strong> →
        ${q.seleccionActual.join(" - ")}
      </p>
    `;
  });
}

// ==============================
// LIMPIAR SELECCIÓN ACTUAL
// ==============================
function limpiar() {
  seleccionActual = [];
  document.querySelectorAll(".partido button").forEach(b => b.classList.remove("seleccionado"));
}

// ==============================
// LLENAR ALEATORIO
// ==============================
function aleatorio() {
  seleccionActual = [];

  for (let i = 0; i < partidosData.length; i++) {
    const opciones = ["L", "E", "V"];
    const r = Math.floor(Math.random() * 3);
    seleccionActual[i] = opciones[r];
  }

  document.querySelectorAll(".partido").forEach((p, i) => {
    const botones = p.querySelectorAll("button");
    botones.forEach(b => b.classList.remove("seleccionado"));

    if (seleccionActual[i] === "L") botones[0].classList.add("seleccionado");
    if (seleccionActual[i] === "E") botones[1].classList.add("seleccionado");
    if (seleccionActual[i] === "V") botones[2].classList.add("seleccionado");
  });
}

function reiniciar(){
  quinielas=[];
  seleccionActual=[];
  
  localStorage.removeItem("quinielasGL");
  
  document.getElementById("registros").innerHTML = "";
  actualizar();
  limpiar();
}

// ==============================
// CONTADOR HASTA CIERRE
// ==============================
function contador() {
  const cierre = new Date("2026-01-09T20:00:00");
  setInterval(() => {
    const diff = cierre - new Date();
    const h = Math.floor(diff / 3600000);
    document.getElementById("contador").innerText = "Faltan: " + h + " hrs";
  }, 1000);
}
contador();

// ==============================
// INICIALIZAR REGISTROS Y WHATSAPP
// ==============================
actualizar();
mostrarRegistros();
