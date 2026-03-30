import { STORAGE_KEY } from "@/constants/constants";

export function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}
