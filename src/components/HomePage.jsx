import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="container mt-5">
      <h1>Welcome to the Fake Store!</h1>
      <p>Discover a wide range of products at unbeatable prices.</p>
      <Link to="/products" className="btn btn-primary">
        Shop Now
      </Link>
    </div>
  );
}

export default HomePage;
