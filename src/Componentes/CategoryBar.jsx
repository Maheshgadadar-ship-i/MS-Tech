import { categories } from '../data';

export default function CategoryBar({ selectedCategory, onCategoryChange }) {
    return (
        <section className="category-section" id="categories">
            <div className="category-header">
                <h2 className="category-title">Shop by Category</h2>
                <p className="category-subtitle">Find exactly what you're looking for</p>
            </div>
            <div className="category-grid">
                {categories.map(cat => (
                    <button
                        key={cat.name}
                        className={`category-card ${selectedCategory === cat.name ? "active" : ""}`}
                        onClick={() => onCategoryChange(cat.name)}
                        style={{
                            '--cat-color': cat.color,
                            '--cat-glow': cat.color + '33'
                        }}
                    >
                        <span className="category-icon">{cat.icon}</span>
                        <span className="category-name">{cat.name}</span>
                        {selectedCategory === cat.name && <span className="category-active-dot"></span>}
                    </button>
                ))}
            </div>
        </section>
    );
}
