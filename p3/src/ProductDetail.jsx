import React from 'react';
import { Link, useParams } from 'react-router-dom';
import TermsheetViewer from './TermsheetViewer';
import products from './data/products';

function ProductDetail({ lang }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="termsheet-fullscreen">
        <div className="termsheet-topbar">
          <Link to="/products" className="btn-back">
            &larr; Back
          </Link>
        </div>
        <p style={{ padding: 20 }}>Product not found.</p>
      </div>
    );
  }

  const pdfUrl = product.termsheetUrl[lang];

  return (
    <div className="termsheet-fullscreen">
      <div className="termsheet-topbar">
        <Link to="/products" className="btn-back">
          &larr; Back
        </Link>
        <span className="termsheet-title">{product.name}</span>
      </div>
      <TermsheetViewer pdfUrl={pdfUrl} />
    </div>
  );
}

export default ProductDetail;
