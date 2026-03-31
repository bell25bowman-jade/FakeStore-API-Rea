import axios from "axios";
import { useState, useEffect } from "react";
import "./ProductsPage.css";


function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setError(`Failed to load products: ${error.message}`);
        setLoading(false);
      });
  }, []);

  if (loading) return <h4>Loading Products, One moment</h4>;
  if (error) return <h4>{error}</h4>;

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

  return (
    <div className="products-page">
      <h1 className="products-title">Products</h1>

      <div className="products-controls">
        <input
          type="text"
          className="products-search"
          placeholder="Search products by title"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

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

      <div className="products-grid">
      {filteredProducts.map((product) => (
        <article key={product.id} className="product-card">
          <h3 className="product-title">{product.title}</h3>
            <img
              src={product.image}
              alt={product.title}
              className="productImage"
            />
          <p className="product-description">{product.description}</p>
          <h4 className="product-price">${product.price}</h4>
        </article>
      ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="products-empty">No products match your search/filter.</p>
      )}
    </div>
  );
}

export default ProductsPage;
