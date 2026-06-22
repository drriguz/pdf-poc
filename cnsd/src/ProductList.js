import React from 'react';
import { Link } from 'react-router-dom';
import products from './data/products';

function ProductList() {
  return (
    <div className="product-list">
      <h2>Available Structured Deposits</h2>
      <p className="product-list-subtitle">
        Select a product to view details and download the termsheet.
      </p>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-card-header">
              <span className="product-badge">{product.currency}</span>
              <span className={'product-risk risk-' + product.riskLevel.toLowerCase().replace('-', '')}>
                {product.riskLevel}
              </span>
            </div>
            <h3 className="product-name">{product.name}</h3>
            <p className="product-desc">{product.description}</p>
            <div className="product-details">
              <div className="detail-row">
                <span className="detail-label">Min Investment</span>
                <span className="detail-value">{product.currency} {product.minInvestment.toLocaleString()}</span>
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
            <Link to={'/products/' + product.id} className="btn-view">
              View Termsheet
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
