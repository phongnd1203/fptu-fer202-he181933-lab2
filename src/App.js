import { useState } from "react";
import "./App.css";
import { Header } from "./components/Header";
import { Banner } from "./components/Banner";
import { MovieList } from "./components/MovieList";
import initialMovies from "./data/movies";

function App() {
  // Single source of truth: buying updates both lists, Header count and card stock re-render automatically.
  const [movies, setMovies] = useState(initialMovies);
  const [tickets, setTickets] = useState([]);

  const buyTicket = (movie) => {
    if (movie.availableTickets <= 0) return;
    setMovies((prev) =>
      prev.map((m) =>
        m.id === movie.id
          ? { ...m, availableTickets: m.availableTickets - 1, soldTickets: m.soldTickets + 1 }
          : m,
      ),
    );
    setTickets((prev) => [...prev, movie]);
  };

  return (
    <>
      <Header ticketCount={tickets.length} />
      <Banner />
      <MovieList movies={movies} onBuy={buyTicket} />
    </>
  );
}

export default App;
