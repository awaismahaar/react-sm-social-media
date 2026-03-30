import { STORAGE_KEY } from "@/constants/constants";

export function saveUsers(u) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
}
