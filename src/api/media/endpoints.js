import { request } from "../http.js";


export async function getVideoObjectUrl(wordId) {
  const res = await request(`/video/${wordId}`);
  const blob = await res.blob();
  return URL.createObjectURL(blob);
}

