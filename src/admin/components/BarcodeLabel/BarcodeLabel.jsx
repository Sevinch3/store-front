import React from 'react';
import './BarcodeLabel.css';

const BarcodeLabel = ({ product }) => {
  if (!product) return null;

  return (
    <div className="barcode-label">
      <div className="brand">LuxeWear</div>
      <div className="product-name">{product.name}</div>
      <div className="product-price">{product.price?.toLocaleString()} so'm</div>
      {/* Real app would use a barcode rendering library here like react-barcode */}
      <div className="barcode-image-placeholder">
        ||| |||| || ||| | |||
      </div>
      <div className="barcode-number">{product.barcode}</div>
    </div>
  );
};

export default BarcodeLabel;
