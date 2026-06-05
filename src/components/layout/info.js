import { getStats } from "../../api/system/endpoints.js";

const modal = document.getElementById("infoModal");
const closeBtn = document.getElementById("closeInfo");
const content = document.getElementById("infoContent");
const infoBtn = document.getElementById("navInfo");

export function initInfoModal() {
  if (!modal || !closeBtn || !infoBtn) return;
  infoBtn.onclick = openInfo;
  closeBtn.onclick = () => toggle(false);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) toggle(false);
  });
}

async function openInfo() {
  toggle(true);
  content.innerHTML = "<p>Cargando datos...</p>";
  try {
    const stats = await getStats();
    renderContent(stats);
  } catch {
    content.innerHTML = "<p>No se pudieron cargar los datos. Intenta de nuevo.</p>";
  }
}

function toggle(show) {
  modal.classList.toggle("active", show);
}

function renderContent(stats) {
  content.innerHTML = `
    <div class="modal-section">
      <h3>📚 Clasificación de palabras</h3>
      <p>Las palabras del sistema se clasifican en las siguientes categorías gramaticales:</p>
      <div class="class-tags">
        <span class="class-tag">Sustantivos</span>
        <span class="class-tag">Verbos</span>
        <span class="class-tag">Adjetivos</span>
        <span class="class-tag">Pronombres</span>
        <span class="class-tag">Preposiciones</span>
        <span class="class-tag">Conjunciones</span>
      </div>
      <p class="text-slate-400 italic">(Las palabras específicas de cada categoría se agregarán en la próxima iteración)</p>
    </div>

    <div class="modal-section">
      <h3>💬 Ejemplos de oraciones</h3>
      <p>Estas son algunas frases que puedes consultar en el aplicativo:</p>
      <ul>
        <li>Muéstrame el video de <strong>"gracias"</strong></li>
        <li>Validar frase: <strong>"¿cómo estás?"</strong></li>
        <li>Buscar sinónimos de <strong>"auto"</strong> en LSC</li>
        <li>Traduce la frase <strong>"hola, ¿cómo te va?"</strong></li>
      </ul>
    </div>

    <div class="modal-section">
      <h3>📊 Estadísticas del sistema</h3>
      <div class="stat-grid">
        <div class="stat-card"><div class="label">Palabras</div><div class="value">${stats.total_words ?? "—"}</div></div>
        <div class="stat-card"><div class="label">Videos</div><div class="value">${stats.total_videos ?? "—"}</div></div>
        <div class="stat-card"><div class="label">Búsquedas</div><div class="value">${stats.total_searches ?? "—"}</div></div>
      </div>
    </div>

    <div class="modal-section">
      <h3>ℹ️ Sobre el proyecto</h3>
      <p>La Lengua de Señas Colombiana (LSC) se desarrolló a lo largo del siglo XX y fue reconocida oficialmente en 1996 como lengua de la comunidad sorda en Colombia. Este proyecto acerca vocabulario y frases con videos para facilitar el aprendizaje.</p>
    </div>
  `;
}
