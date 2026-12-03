import axios from 'axios'

// Creamos una instancia de axios para interactuar con la API DummyJSON.
export const apiDummy = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
})
