import axios from 'axios'

// Para Vite usa import.meta.env, para CRA usa process.env
const BIN_ID = '6a16291af47d5c455c3b0876'
const MASTER_KEY = '$2a$10$0kW3iKjaAr8ZevM5aL8aTOb89SYLDsVMaH1rDHkQZWT0qwLPchcZq'
const BASE_URL = 'https://api.jsonbin.io/v3/b'

const binClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'X-Master-Key': MASTER_KEY,
    'Content-Type': 'application/json'
  }
})

export const ProductService = {
  // Obtener todos los productos
  async getProducts() {
    try {
      const { data } = await binClient.get(`/${BIN_ID}/latest`)
      // JsonBin v3 retorna la data dentro de record. 
      // En este bin, record es directamente el array de productos.
      return Array.isArray(data.record) ? data.record : (data.record.products || [])
    } catch (error) {
      console.error('Error fetching products:', error)
      return []
    }
  },

  // Guardar la lista completa de productos
  async saveProducts(products) {
    try {
      await binClient.put(`/${BIN_ID}`, products)
    } catch (error) {
      console.error('Error saving products:', error)
      throw error
    }
  },

  // Añadir un producto
  async addProduct(product) {
    const products = await this.getProducts()
    const newProduct = { ...product, id: Date.now().toString() }
    const updatedProducts = [...products, newProduct]
    await this.saveProducts(updatedProducts)
    return newProduct
  },

  // Actualizar un producto
  async updateProduct(id, updatedData) {
    const products = await this.getProducts()
    const updatedProducts = products.map(p => p.id === id ? { ...p, ...updatedData } : p)
    await this.saveProducts(updatedProducts)
  },

  // Eliminar un producto
  async deleteProduct(id) {
    const products = await this.getProducts()
    const updatedProducts = products.filter(p => p.id !== id)
    await this.saveProducts(updatedProducts)
  }
}