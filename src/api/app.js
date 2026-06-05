import { insertHistoryItem } from "../components/ui/ui.js";
import { getToken } from "./auth.js";
import { getVideoObjectUrl } from "./media/endpoints.js";
import { searchWordsRequest, validatePhraseRequest } from "./words/endpoints.js";


let currentPlaylist = [];
let currentIndex = 0;
let currentVideoUrl = null;


export function initApp() {
  const textInput = document.getElementById("textInput");
  textInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") searchWords();
  });
}


export async function searchWords() {
  const input = document.getElementById("textInput");
  const text = input.value.trim();
  if (!text) return;
  if (!getToken()) {
    alert("Inicia sesion para usar el aplicativo.");
    return;
  }

  try {
    const words = await searchWordsRequest(text);
    const validation = await validatePhraseRequest(text);
    insertHistoryItem({ text, words, validation });
    currentPlaylist = words.filter((w) => w.has_video && w.id !== null && w.id !== undefined);
    currentIndex = 0;
    if (currentPlaylist.length > 0) {
      displayPlaylist();
      playVideo(0);
    } else {
      showNoVideosMessage();
    }
    input.value = "";
  } catch (error) {
    console.error("Error:", error);
    alert(error.message || "Error al buscar palabras.");
  }
}


function displayPlaylist() {
  const playlist = document.getElementById("playlist");
  playlist.style.display = "block";
  playlist.innerHTML = "";
  currentPlaylist.forEach((word, index) => {
    const item = document.createElement("div");
    item.className = "playlist-item";
    if (index === currentIndex) item.classList.add("active");
    item.innerHTML = `<span>${word.word}</span><span>${index + 1}/${currentPlaylist.length}</span>`;
    item.onclick = () => playVideo(index);
    playlist.appendChild(item);
  });
}


async function playVideo(index) {
  if (index < 0 || index >= currentPlaylist.length) return;
  currentIndex = index;
  const word = currentPlaylist[index];
  const container = document.getElementById("videoContainer");
  const loading = document.getElementById("loading");
  loading.style.display = "block";
  container.innerHTML = "";
  try {
    if (currentVideoUrl) {
      URL.revokeObjectURL(currentVideoUrl);
    }
    currentVideoUrl = await getVideoObjectUrl(word.id);

    container.innerHTML = `
      <div class="video-player">
        <video 
          id="mainVideo" 
          class="main-video-player"
          controls 
          autoplay 
          muted 
          playsinline>
          <source src="${currentVideoUrl}" type="video/webm">
          Tu navegador no soporta el tag de video.
        </video>
      </div>
      <div class="current-word">${word.word}</div>
    `;

    const video = document.getElementById("mainVideo");
    video.onended = () => {
      if (currentIndex < currentPlaylist.length - 1) playVideo(currentIndex + 1);
    };

    displayPlaylist();
    loading.style.display = "none";
  } catch (error) {
    console.error("Error al cargar video:", error);
    container.innerHTML = '<div class="placeholder"><p>Error al cargar el video</p></div>';
    loading.style.display = "none";
  }
}


function showNoVideosMessage() {
  const container = document.getElementById("videoContainer");
  container.innerHTML = `
    <div class="placeholder">
      <div class="placeholder-icon">X</div>
      <h3>No se encontraron videos</h3>
      <p>Las palabras no tienen videos disponibles</p>
    </div>
  `;
  document.getElementById("playlist").style.display = "none";
}


window.searchWords = searchWords;
























