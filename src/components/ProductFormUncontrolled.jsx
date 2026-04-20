import React, { useRef, useEffect } from 'react';

const ProductFormUncontrolled = ({ onAddProduct, editingProduct, onUpdateProduct, onCancelEdit }) => {
  const nameRef = useRef();
  const priceRef = useRef();
  const quantityRef = useRef();
  const categoryRef = useRef();
  const freeShippingRef = useRef();

  useEffect(() => {
    if (editingProduct) {
      nameRef.current.value = editingProduct.name;
      priceRef.current.value = editingProduct.price;
      quantityRef.current.value = editingProduct.quantity;
      categoryRef.current.value = editingProduct.category;
      freeShippingRef.current.checked = editingProduct.freeShipping;
    } else {
      resetForm();
    }
  }, [editingProduct]);

  const resetForm = () => {
    nameRef.current.value = '';
    priceRef.current.value = '';
    quantityRef.current.value = '';
    categoryRef.current.value = '';
    freeShippingRef.current.checked = false;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const formData = {
      name: nameRef.current.value,
      price: priceRef.current.value,
      quantity: quantityRef.current.value,
      category: categoryRef.current.value,
      freeShipping: freeShippingRef.current.checked
    };

    if (!formData.name || !formData.price) return;

    if (editingProduct) {
      onUpdateProduct({ ...formData, id: editingProduct.id });
    } else {
      onAddProduct(formData);
      resetForm();
    }
  };

  return (
    <div className="glass-card">
      <div style={{ marginBottom: '10px', fontSize: '0.8rem', color: '#6366f1', fontStyle: 'italic' }}>
        Uncontrolled Form Mode
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Product Name</label>
          <input
            type="text"
            ref={nameRef}
            placeholder="Enter Product Name"
            required
          />
        </div>
        <div className="form-group">
          <label>Product Price</label>
          <input
            type="number"
            ref={priceRef}
            placeholder="Enter Product Price"
            required
          />
        </div>
        <div className="form-group">
          <label>Product Quantity</label>
          <input
            type="number"
            ref={quantityRef}
            placeholder="Quantity"
          />
        </div>
        <div className="form-group">
          <label>Product Category</label>
          <select ref={categoryRef}>
            <option value="">Select Category</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Home">Home</option>
            <option value="Books">Books</option>
          </select>
        </div>
        <div className="checkbox-group">
          <input
            type="checkbox"
            ref={freeShippingRef}
            id="freeShippingUncontrolled"
          />
          <label htmlFor="freeShippingUncontrolled">Free Shipping</label>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit" className="btn btn-primary">
            {editingProduct ? 'Update Product' : 'Add New Product'}
          </button>
          {editingProduct && (
            <button type="button" className="btn btn-delete" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ProductFormUncontrolled;
