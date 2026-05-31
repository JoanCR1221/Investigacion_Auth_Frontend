import { useContext, useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { AuthContext } from '../Context/AuthContext'
import { ProductService } from '../Services/ProductService'
import ProductList from '../Components/ProductList'
import ProductForm from '../Components/ProductForm'
import './Dashboard.css'

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext)
  const queryClient = useQueryClient()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)

  // Fetch products
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => ProductService.getProducts()
  })

  // Mutations
  const addMutation = useMutation({
    mutationFn: (newProduct) => ProductService.addProduct(newProduct),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
      handleCloseForm()
    }
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => ProductService.updateProduct(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
      handleCloseForm()
    }
  })

  const deleteMutation = useMutation({
    mutationFn: (id) => ProductService.deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    }
  })

  const handleOpenAddForm = () => {
    setEditingProduct(null)
    setIsFormOpen(true)
  }

  const handleOpenEditForm = (product) => {
    setEditingProduct(product)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingProduct(null)
  }

  const handleFormSubmit = (formData) => {
    if (editingProduct) {
      updateMutation.mutate({ id: editingProduct.id, data: formData })
    } else {
      addMutation.mutate(formData)
    }
  }

  const handleDeleteProduct = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      deleteMutation.mutate(id)
    }
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="user-info">
          <h1>Panel de Control</h1>
          <p>Bienvenido de nuevo, <strong>{user?.email}</strong></p>
        </div>
        <div className="header-actions">
          <button onClick={logout} className="logout-btn">
            Cerrar Sesión
          </button>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="content-header">
          <h2>Mis Productos</h2>
          <button onClick={handleOpenAddForm} className="add-product-btn">
            + Añadir Producto
          </button>
        </div>

        <ProductList
          products={products}
          isLoading={isLoading}
          onEdit={handleOpenEditForm}
          onDelete={handleDeleteProduct}
        />

        {isFormOpen && (
          <ProductForm
            key={editingProduct?.id || 'new'}
            product={editingProduct}
            onSubmit={handleFormSubmit}
            onCancel={handleCloseForm}
          />
        )}
      </main>
    </div>
  )
}
