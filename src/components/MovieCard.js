import { Card, Badge, Button } from "react-bootstrap";

export const MovieCard = ({ movie, onBuy }) => {
  const soldOut = movie.availableTickets === 0;
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={movie.image || "/movies.png"}
        alt={movie.name}
        style={{ height: 260, objectFit: "cover" }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{movie.name}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{movie.genre}</Card.Subtitle>
        <div className="mb-1">
          Price: <strong>{movie.price.toLocaleString("vi-VN")} ₫</strong>
        </div>
        <div className="mb-2">
          Available: <strong>{movie.availableTickets}</strong> / {movie.totalTickets}
        </div>
        <div className="mb-3">
          <Badge bg={movie.status === "Now Showing" ? "success" : "secondary"}>
            {movie.status}
          </Badge>{" "}
          {soldOut && <Badge bg="danger">Sold Out</Badge>}
        </div>
        <Button
          className="mt-auto"
          variant={soldOut ? "secondary" : "primary"}
          disabled={soldOut}
          onClick={() => onBuy(movie)}
        >
          {soldOut ? "Sold Out" : "Buy Ticket"}
        </Button>
      </Card.Body>
    </Card>
  );
};
