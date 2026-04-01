import axios from "axios";
import { useState, useEffect } from "react";
import fallbackProducts from "../data/fallbackProducts";
import "./ProductsPage.css";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [isUsingFallback, setIsUsingFallback] = useState(false);
  const [loading, setLoading] = useState(true);
  const [expandedIds, setExpandedIds] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      setLoading(true);
      try {
        // 1. Attempt FakeStoreAPI
        const response = await axios.get("https://fakestoreapi.com/products", {
          timeout: 8000,
        });

        if (ignore) return;

        setProducts(response.data);
        setError("");
        setIsUsingFallback(false);
      } catch (error1) {
        if (ignore) return;
        console.warn(
          "FakeStoreAPI failed, trying Platzi API...",
          error1.message,
        );

        try {
          // 2. Attempt Platzi API (https://fakeapi.platzi.com/)
          const response = await axios.get(
            "https://api.escuelajs.co/api/v1/products",
            { timeout: 8000 },
          );

          if (ignore) return;

          // Map Platzi data to FakeStoreAPI structure
          const mappedProducts = response.data.map((p) => ({
            id: p.id,
            title: p.title,
            price: p.price,
            description: p.description,
            category: p.category?.name || "Uncategorized",
            image: p.images?.[0] || "",
          }));

          setProducts(mappedProducts);
          setError("");
          setIsUsingFallback(false);
        } catch {
          if (ignore) return;
          console.error("All APIs failed, using fallback products.");

          // 3. Fallback to local data
          setProducts(fallbackProducts);
          setIsUsingFallback(true);
          setError(
            "Remote catalogs are currently unavailable. Showing local sample products instead.",
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) return <h4>Loading Products, One moment</h4>;
  if (error && products.length === 0) return <h4>{error}</h4>;

  const categories = [
    "all",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = products
    .filter((product) => {
      const categoryMatch =
        selectedCategory === "all" || product.category === selectedCategory;
      const searchMatch = product.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      return categoryMatch && searchMatch;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return 0;
    });

  const toggleExpand = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="products-page">
      <h1 className="products-title">Products Catalogue</h1>

      {isUsingFallback && <p className="products-notice">{error}</p>}

      <div className="products-controls">
        <input
          type="text"
          className="products-search"
          placeholder="Search items..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <div className="products-filters">
          <select
            className="products-select"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "all" ? "All categories" : category}
              </option>
            ))}
          </select>

          <select
            className="products-select"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="default">Sort by</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.map((product) => {
          const isExpanded = expandedIds.has(product.id);

          return (
            <article
              key={product.id}
              className={`product-card ${isExpanded ? "is-expanded" : ""}`}
            >
              <button
                className="expand-button"
                onClick={() => toggleExpand(product.id)}
                aria-label={isExpanded ? "Collapse" : "Expand"}
              >
                {isExpanded ? "−" : "+"}
              </button>

              <div className="table-img-container">
                <img
                  src={product.image}
                  alt={product.title}
                  className="table-img"
                />
              </div>

              <span className="category-badge">{product.category}</span>
              <h2 className="product-cell-title">{product.title}</h2>
              <p className="product-cell-price">${product.price.toFixed(2)}</p>

              {isExpanded && (
                <div className="expanded-content-wrapper">
                  <div className="expanded-content">
                    <div className="expanded-details">
                      <div className="detail-text">
                        <span className="detail-label">Description</span>
                        <p>{product.description}</p>
                        <div className="detail-actions">
                          <button className="buy-button">Add to Cart</button>
                          <span className="detail-price">
                            ${product.price.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {filteredProducts.length === 0 && (
        <p className="products-empty">No products match your search/filter.</p>
      )}
    </div>
  );
}

export default ProductsPage;
