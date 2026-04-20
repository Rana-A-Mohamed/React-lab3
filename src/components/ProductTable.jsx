import React from 'react';
import { Trash2, Edit3 } from 'lucide-react';

const ProductTable = ({ products, onDelete, onEdit }) => {
  return (
    <div className="glass-card" style={{ marginTop: '2rem', overflowX: 'auto' }}>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Product Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Category</th>
            <th>Free Shipping</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
                No products added yet.
              </td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td style={{ fontWeight: 600 }}>{product.name}</td>
                <td>${product.price}</td>
                <td>{product.quantity || '0'}</td>
                <td>
                  <span className="badge badge-secondary">
                    {product.category || 'N/A'}
                  </span>
                </td>
                <td>
                  {product.freeShipping ? (
                    <span className="badge badge-success">Yes</span>
                  ) : (
                    <span className="badge badge-secondary">No</span>
                  )}
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                      className="btn btn-update" 
                      onClick={() => onEdit(product)}
                      style={{ padding: '0.5rem', display: 'flex', alignItems: 'center', borderRadius: '8px' }}
                    >
                      <Edit3 size={18} />
                    </button>
                    <button 
                      className="btn btn-delete" 
                      onClick={() => onDelete(product.id)}
                      style={{ padding: '0.5rem', display: 'flex', alignItems: 'center', borderRadius: '8px' }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
