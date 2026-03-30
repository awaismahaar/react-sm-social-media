import { SESSION_KEY } from "@/constants/constants";

export function saveSession(u) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(u));
}
