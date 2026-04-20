import React, { useState } from 'react';
import ProductFormControlled from './components/ProductFormControlled';
import ProductFormUncontrolled from './components/ProductFormUncontrolled';
import ProductTable from './components/ProductTable';

function App() {
  const [products, setProducts] = useState([
    { id: 1, name: 'iPhone 15 Pro', price: '999', quantity: '50', category: 'Electronics', freeShipping: true },
    { id: 2, name: 'Summer T-Shirt', price: '25', quantity: '100', category: 'Clothing', freeShipping: false }
  ]);
  const [isControlled, setIsControlled] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);

  const handleAddProduct = (newProduct) => {
    const maxId = products.reduce((max, p) => (p.id > max ? p.id : max), 0);
    const nextId = maxId + 1;
    setProducts([...products, { ...newProduct, id: nextId }]);
  };

  const handleUpdateProduct = (updatedProduct) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
    if (editingProduct && editingProduct.id === id) {
      setEditingProduct(null);
    }
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
  };

  return (
    <div className="container">
      <h1>Product List</h1>
      
      <div className="toggle-container">
        <button 
          className={`toggle-btn ${isControlled ? 'active' : ''}`}
          onClick={() => { setIsControlled(true); setEditingProduct(null); }}
        >
          Controlled Form
        </button>
        <button 
          className={`toggle-btn ${!isControlled ? 'active' : ''}`}
          onClick={() => { setIsControlled(false); setEditingProduct(null); }}
        >
          Uncontrolled Form
        </button>
      </div>

      {isControlled ? (
        <ProductFormControlled 
          onAddProduct={handleAddProduct} 
          editingProduct={editingProduct}
          onUpdateProduct={handleUpdateProduct}
          onCancelEdit={handleCancelEdit}
        />
      ) : (
        <ProductFormUncontrolled 
          onAddProduct={handleAddProduct}
          editingProduct={editingProduct}
          onUpdateProduct={handleUpdateProduct}
          onCancelEdit={handleCancelEdit}
        />
      )}

      <ProductTable 
        products={products} 
        onDelete={handleDeleteProduct} 
        onEdit={handleEditClick}
      />
    </div>
  );
}

export default App;
