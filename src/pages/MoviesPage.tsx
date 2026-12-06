import { useEffect, useState } from "react";
import PosterCard from "../components/PosterCard";
import "./MoviesPage.css";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date: string;
};

type MovieCategory = "popular" | "top_rated" | "now_playing" | "upcoming";

type MoviesSectionProps = {
  category: MovieCategory;
};

const titles: Record<MovieCategory, string> = {
  popular: "Popular Movies",
  top_rated: "Top Rated",
  now_playing: "Now Playing",
  upcoming: "Upcoming",
};

function MoviesSection(props: MoviesSectionProps) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError(false);
        const request = await fetch(
          `https://api.themoviedb.org/3/movie/${props.category}`,
          {
            headers: {
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxNDg0Nzc3NDg1YzU4ZDY5ZmI4MDEwODQxZWZmZGMzYyIsIm5iZiI6MTc5MDcwNzUxMy42MDYwMDAyLCJzdWIiOiI2YWJjMDczOTlhMjA5NzQzNzUwODIxYTYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.HgpyR-OmPCuud67Z7Lg_Vw6nbfTCSbBVdmBod08pJUg",
            },
          },
        );
        if (!request.ok) throw new Error("Request failed");
        const response = await request.json();
        setMovies(response.results);
      } catch (e) {
        console.log("error", e);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [props.category]);

  return (
    <section>
      <h2>{titles[props.category]}</h2>

      {loading && <Loader />}
      {error && <ErrorMessage />}

      <div className={props.category === "popular" ? "row" : "row row-scroll"}>
        {!loading &&
          !error &&
          movies.map((movie) => {
            return <PosterCard key={movie.id} item={movie} type="movie" />;
          })}
      </div>

      {!loading && !error && movies.length === 0 && <div>No data</div>}
    </section>
  );
}

function MoviesPage() {
  return (
    <div>
      <MoviesSection category="popular" />
      <MoviesSection category="top_rated" />
      <MoviesSection category="now_playing" />
      <MoviesSection category="upcoming" />
    </div>
  );
}

export default MoviesPage;
