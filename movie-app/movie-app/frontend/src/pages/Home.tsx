import { Container } from "@mui/material";
import HorizontalMovieScroller from "../components/HorizontalMovieScroller";

const Home = () => {
  return (
    <Container sx={{ py: 4 }}>
      <HorizontalMovieScroller title="Trending" endpoint="/trending" />
      <HorizontalMovieScroller title="Top Rated" endpoint="/top-rated" />
      <HorizontalMovieScroller title="Popular" endpoint="/popular" />
      <HorizontalMovieScroller title="Now Playing" endpoint="/now-playing" />
      <HorizontalMovieScroller title="Upcoming" endpoint="/upcoming" />
    </Container>
  );
};

export default Home;
