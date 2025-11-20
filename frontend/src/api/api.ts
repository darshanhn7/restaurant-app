import axios from "axios";
const API_BASE = (import.meta as any).env?.VITE_API_BASE ?? "http://localhost:4000";

export const listRestaurants = (params: any) =>
  axios.get(`${API_BASE}/api/restaurants`, { params }).then(res => res.data);
