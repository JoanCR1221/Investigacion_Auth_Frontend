import { useState } from 'react'
import './ProductForm.css'

export default function ProductForm({ product, onSubmit, onCancel }) {
  // Ajustado para usar nombre, precio y cantidad
  const [formData, setFormData] = useState({
    nombre: product?.nombre || '',
    precio: product?.precio || '',
    cantidad: product?.cantidad || ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    // Convertir a número si es precio o cantidad para evitar errores en el JSON
    const parsedValue = (name === 'precio' || name === 'cantidad') ? Number(value) : value;
    setFormData(prev => ({ ...prev, [name]: parsedValue }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <div className="product-form-overlay">
      <div className="product-form-card">
        <h3>{product ? 'Editar Producto' : 'Añadir Producto'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre del Producto</label>
            <input
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Ej. Teclado Mecánico"
              required
            />
          </div>
          <div className="form-group">
            <label>Precio ($)</label>
            <input
              type="number"
              step="0.01"
              name="precio"
              value={formData.precio}
              onChange={handleChange}
              placeholder="Ej. 120.50"
              required
            />
          </div>
          <div className="form-group">
            <label>Cantidad en Stock</label>
            <input
              type="number"
              name="cantidad"
              value={formData.cantidad}
              onChange={handleChange}
              placeholder="Ej. 15"
              required
            />
          </div>
          <div className="form-actions">
            <button type="button" onClick={onCancel} className="cancel-btn">
              Cancelar
            </button>
            <button type="submit" className="submit-btn">
              {product ? 'Actualizar' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}