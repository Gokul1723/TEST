import axios from 'axios'

export const intercept = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL
})
