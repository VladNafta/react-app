import "bootstrap/dist/css/bootstrap.min.css";
import { Button, Card, Col, Row } from "react-bootstrap";

function ProductCard({ product, isSelected, onClick }) {
  return (
    <Card
      className={`product-card ${isSelected ? "border-primary" : ""} mb-3`}
      onClick={onClick}
      style={{ cursor: "pointer" }}
    >
      <Row className="g-0">
        <Col md={4} className="d-flex align-items-center">
          <Card.Img
            variant="top"
            src={product.image}
            alt={product.name}
            className="product-image img-fluid"
          />
        </Col>
        <Col md={8}>
          <Card.Body>
            <Card.Title>{product.name}</Card.Title>
            <Card.Text>{product.description}</Card.Text>
            <Card.Text className="text-muted">
              Price: ${product.price}
            </Card.Text>
            {isSelected && (
              <Card.Text className="text-success">Selected!</Card.Text>
            )}
            <Button variant="primary">Buy Now</Button>
          </Card.Body>
        </Col>
      </Row>
    </Card>
  );
}

export default ProductCard;
