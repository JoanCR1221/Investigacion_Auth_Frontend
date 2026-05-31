import axios from 'axios'
import { jwtDecode } from 'jwt-decode'

// Cliente HTTP apuntando a tu backend
export const client = axios.create({
  baseURL: 'http://localhost:5238',  // ← cambia el puerto al de tu .NET API
  headers: {
    'Content-Type': 'application/json',
  },
})

// Llama a POST /login y retorna el token
export async function login({ email, password }) {
  const { data } = await client.post('/login', { email, password })
  return data.token
}

// Decodifica el JWT y retorna su payload
export function decodeToken(token) {
  return jwtDecode(token)
}