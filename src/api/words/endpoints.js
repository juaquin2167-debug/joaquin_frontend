import { postJson } from "../http.js";


export function searchWordsRequest(text) {
  return postJson("/search", { text });
}


export function validatePhraseRequest(text) {
  return postJson("/validate-phrase", { text });
}

