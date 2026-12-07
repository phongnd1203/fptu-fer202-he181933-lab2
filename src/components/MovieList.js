import { Container, Row, Col } from "react-bootstrap";
import { MovieCard } from "./MovieCard";

export const MovieList = ({ movies, onBuy }) => (
  <Container as="section" id="now-showing" className="my-5">
    <h2 className="mb-4">Now Showing</h2>
    <Row xs={1} sm={2} lg={3} className="g-4">
      {movies.map((movie) => (
        <Col key={movie.id}>
          <MovieCard movie={movie} onBuy={onBuy} />
        </Col>
      ))}
    </Row>
  </Container>
);
