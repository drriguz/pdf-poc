import React from 'react';
import { Link } from 'react-router-dom';
import products from './data/products';

function getRiskClass(level) {
  const map = {
    'Low': 'risk-low',
    'Low-Medium': 'risk-lowmedium',
    'Medium': 'risk-medium',
    'Medium-High': 'risk-mediumhigh',
    'High': 'risk-high',
  };
  return map[level] || 'risk-medium';
}

function ProductList() {
  return (
    <div className="product-list">
      <h2>Available Products</h2>
      <p className="product-list-subtitle">
        Select a product to view its termsheet
      </p>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-card-header">
              <span className="product-badge">{product.currency}</span>
              <span className={`product-risk ${getRiskClass(product.riskLevel)}`}>
                {product.riskLevel}
              </span>
            </div>
            <h3 className="product-name">{product.name}</h3>
            <p className="product-desc">{product.description}</p>
            <div className="product-details">
              <div className="detail-row">
                <span className="detail-label">Min Investment</span>
                <span className="detail-value">
                  {product.minInvestment.toLocaleString()} {product.currency}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Tenor</span>
                <span className="detail-value">{product.tenor}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Protection</span>
                <span className="detail-value">{product.protectionRatio}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Expected Yield</span>
                <span className="detail-value highlight">{product.expectedYield}</span>
              </div>
            </div>
            <Link to={`/products/${product.id}`} className="btn-view">
              View Termsheet
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
