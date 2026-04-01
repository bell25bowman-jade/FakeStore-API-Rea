import { useState } from "react";
import { Alert, Button, Card, Container, Form } from "react-bootstrap";
import FormModal from "./FormModal";

const categoryOptions = ["electronics", "fashion", "home", "beauty"];

function CreateProductForm() {
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submittedProduct, setSubmittedProduct] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();

    const parsedPrice = Number(price);

    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setSubmitError("Price must be a number greater than 0.");
      setSubmittedProduct(null);
      return;
    }

    const newProduct = {
      image: image.trim(),
      category,
      title: title.trim(),
      price: parsedPrice,
      description: description.trim(),
    };

    setSubmitError("");
    setSubmittedProduct(newProduct);
    console.log("New Product:", newProduct);

    setImage("");
    setCategory("");
    setTitle("");
    setPrice("");
    setDescription("");
  };

  return (
    <Container className="py-5">
      <Card className="mx-auto shadow-sm" style={{ maxWidth: "720px" }}>
        <Card.Body className="p-4 p-md-5 text-start">
          <h1 className="mb-4 text-center">List Your Product</h1>

          {submitError && (
            <Alert variant="danger" className="mb-4">
              {submitError}
            </Alert>
          )}

          {submittedProduct && (
            <Alert variant="success" className="mb-4">
              Product created for {submittedProduct.title} at $
              {submittedProduct.price.toFixed(2)}.
            </Alert>
          )}

          <Form onSubmit={handleSubmit} className="d-grid gap-3">
            <Form.Group controlId="formImageUrl">
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                type="url"
                value={image}
                onChange={(event) => setImage(event.target.value)}
                placeholder="https://example.com/product.jpg"
                required
              />
            </Form.Group>

            <Form.Group controlId="formTitle">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Product name"
                required
              />
            </Form.Group>

            <Form.Group controlId="formCategory">
              <Form.Label>Category</Form.Label>
              <Form.Select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                required
              >
                <option value="">Select a category</option>
                {categoryOptions.map((option) => (
                  <option key={option} value={option}>
                    {option.charAt(0).toUpperCase() + option.slice(1)}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group controlId="formPrice">
              <Form.Label>Price</Form.Label>
              <Form.Control
                type="number"
                min="0.01"
                step="0.01"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                placeholder="0.00"
                required
              />
            </Form.Group>

            <Form.Group controlId="formDescription">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Describe your product"
                required
              />
            </Form.Group>

            <Button type="submit" variant="primary" className="mt-2">
              Create Product
            </Button>
          </Form>
        </Card.Body>
      </Card>
      <FormModal
        showModal={!!submittedProduct}
        handleClose={() => setSubmittedProduct(null)}
        product={submittedProduct}
      />
    </Container>
  );
}

export default CreateProductForm;
