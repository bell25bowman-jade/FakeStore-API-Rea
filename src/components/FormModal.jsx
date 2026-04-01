import { Modal, Button } from "react-bootstrap";

const noop = () => {};

const FormModal = ({
  showModal = false,
  handleClose = noop,
  product = null,
}) => {
  if (!product) {
    return null;
  }

  return (
    <Modal show={showModal} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Product Created Successfully!</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <h3>{product.title}</h3>
        <h5>Category: {product.category}</h5>
        <p>{product.description}</p>
        <p>Price: ${product.price}</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default FormModal;
