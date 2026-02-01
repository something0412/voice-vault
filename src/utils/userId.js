import { getCookie, setCookie } from "./cookies";

export function getOrCreateUserId() {
  let userId = getCookie("userId");

  if (!userId) {
    userId = crypto.randomUUID(); // modern & safe
    setCookie("userId", userId, 1); // 1 hour
  }

  return userId;
}
