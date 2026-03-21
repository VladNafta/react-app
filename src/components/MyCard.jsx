import { Button, Card } from "react-bootstrap";

const MyCard = ({ title, image, text, buttonText }) => {
  return (
    <Card className="card-custom" style={{ height: "100%" }}>
      <Card.Img
        variant="top"
        src={
          image ||
          "https://www.5.ua/media/pictures/original/294303.jpg?t=1725796673"
        }
      />
      <Card.Body>
        <Card.Title className="card-custom-title">
          {title || "Card Title"}
        </Card.Title>
        <Card.Text>
          {text ||
            "Some quick example text to build on the card title and make up the bulk of the card's content."}
        </Card.Text>
        <Button className="btn-custom" variant="primary">
          {buttonText || "Go somewhere"}
        </Button>
      </Card.Body>
    </Card>
  );
};

export default MyCard;
