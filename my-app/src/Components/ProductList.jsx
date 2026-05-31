import './ProductList.css'

export default function ProductList({ products, onEdit, onDelete, isLoading }) {
  if (isLoading) {
    return <div className="loading-state">Cargando productos...</div>
  }

  if (!products || products.length === 0) {
    return <div className="empty-state">No hay productos disponibles.</div>
  }

  return (
    <div className="product-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <div className="product-info">
            <h4>{product.nombre}</h4>
            <div className="product-stats">
              <span className="product-price">${product.precio}</span>
              <span className="product-stock">Stock: {product.cantidad}</span>
            </div>
          </div>
          <div className="product-actions">
            <button onClick={() => onEdit(product)} className="edit-btn">
              Editar
            </button>
            <button onClick={() => onDelete(product.id)} className="delete-btn">
              Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}