export const USER_KEY = 'medcare_user';
export function saveUser(user){ localStorage.setItem(USER_KEY, JSON.stringify(user)); }
export function getUser(){ try{ return JSON.parse(localStorage.getItem(USER_KEY)); } catch{ return null } }
export function clearUser(){ localStorage.removeItem(USER_KEY); }