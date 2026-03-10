// src/components/ProductCard.jsx
import React from 'react';
import { Tag, Package, Laptop, Headphones, Shirt, CupSoda } from 'lucide-react';

const getIcon = (category, size = 48) => {
    switch (category) {
        case 'Electronics':
            return <Laptop size={size} />;
        case 'Clothing':
            return <Shirt size={size} />;
        case 'Home':
            return <CupSoda size={size} />;
        default:
            return <Package size={size} />;
    }
};

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <div className="product-image-placeholder">
                {getIcon(product.category)}
            </div>
            <div className="product-info">
                <div className="product-header">
                    <h3 className="product-name">{product.name}</h3>
                    <span className="product-price">₹{product.price.toLocaleString('en-IN')}</span>
                </div>
                <div className="product-category">
                    <Tag size={14} className="category-icon" />
                    <span>{product.category}</span>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
