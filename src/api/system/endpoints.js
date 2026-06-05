import { getJson } from "../http.js";


export function getStats() {
  return getJson("/stats");
}
