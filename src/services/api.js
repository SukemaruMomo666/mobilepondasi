import axios from "axios";

const api = axios.create({
  baseURL: "https://pondasikita.com/api", // Jantung API Hostinger
  timeout: 10000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export default api;
