import { useState } from 'react';

export default function ProductCard({
    id,
    image,
    name,
    price,
    originalPrice,
    discount,
    rating,
    isBestseller,
    brand,
    category,
    description,
    isWishlist,
    onToggleWishlist,
    onAddToCart
}) {
    const [addedToCart, setAddedToCart] = useState(false);
    const [imgError, setImgError] = useState(false);

    function handleAddToCart() {
        onAddToCart();
        setAddedToCart(true);
        setTimeout(() => setAddedToCart(false), 1200);
    }

    const savings = originalPrice > 0 ? originalPrice - price : 0;

    // Fallback placeholder image
    const fallbackImg = `https://placehold.co/300x300/1a1a2e/a78bfa?text=${encodeURIComponent(brand)}`;

    return (
        <div className="product-card" id={`product-${id}`}>
            <div className="product">
                {discount && <span className="count-badge">{discount}</span>}
                {isBestseller && <span className="bestseller-float">🏆 Bestseller</span>}

                <button
                    className={`wishlisted ${isWishlist ? "active" : ""}`}
                    onClick={onToggleWishlist}
                    title={isWishlist ? "Remove from wishlist" : "Add to wishlist"}
                >
                    {isWishlist ? "❤️" : "🤍"}
                </button>

                <div className="image-continer" id={`image-continer-${id}`}>
                    <img
                        src={imgError ? fallbackImg : image}
                        alt={name}
                        className="product-image"
                        onError={() => setImgError(true)}
                        loading="lazy"
                    />
                </div>

                <div className="card-content">
                    <div className="card-meta-row">
                        <span className="product-brand">{brand}</span>
                        {category && <span className="product-category">{category}</span>}
                    </div>
                    <h3 className="product-name">{name}</h3>

                    {description && <p className="product-description">{description}</p>}

                    <div className="rating">
                        <span className="rating-star">
                            {"★".repeat(Math.floor(rating))}
                            {"☆".repeat(5 - Math.floor(rating))}
                        </span>
                        <span className="rating-values">{rating}</span>
                    </div>

                    <div className="price-row">
                        <span className="price">₹{price.toLocaleString()}</span>
                        {originalPrice > 0 && (
                            <span className="original-price">₹{originalPrice.toLocaleString()}</span>
                        )}
                    </div>
                    {savings > 0 && (
                        <span className="savings-tag">You save ₹{savings.toLocaleString()}</span>
                    )}

                    <button
                        className={`Add-cart ${addedToCart ? "added" : ""}`}
                        onClick={handleAddToCart}
                    >
                        {addedToCart ? "✓ Added!" : "🛒 Add to Cart"}
                    </button>
                </div>
            </div>
        </div>
    );
}