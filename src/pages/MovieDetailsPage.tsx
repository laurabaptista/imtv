import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Badge from "../components/Badge";
import CastCard from "../components/CastCard";
import CrewCard from "../components/CrewCard";
import Loader from "../components/Loader";
import PosterCard from "../components/PosterCard";
import DetailsHero from "../components/DetailsHero";
import ErrorMessage from "../components/ErrorMessage";

type Movie = {
  id: number;
  title: string;
  tagline: string;
  overview: string;
  release_date: string;
  runtime: number;
  vote_average: number;
  poster_path: string | null;
  backdrop_path: string | null;
  genres: { id: number; name: string }[];
  credits: {
    cast: {
      id: number;
      name: string;
      character: string;
      profile_path: string | null;
    }[];
    crew: { id: number; name: string; job: string }[];
  };
  recommendations: {
    results: {
      id: number;
      title: string;
      poster_path: string | null;
      vote_average: number;
      release_date: string;
    }[];
  };
};

function MovieDetailsPage() {
  const params = useParams();
  const [movie, setMovie] = useState<Movie>();
  const [error, setError] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchMovie = async () => {
      try {
        setError(false);
        setMovie(undefined);
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${params.id}?append_to_response=credits,recommendations`,
          {
            headers: {
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxNDg0Nzc3NDg1YzU4ZDY5ZmI4MDEwODQxZWZmZGMzYyIsIm5iZiI6MTc5MDcwNzUxMy42MDYwMDAyLCJzdWIiOiI2YWJjMDczOTlhMjA5NzQzNzUwODIxYTYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.HgpyR-OmPCuud67Z7Lg_Vw6nbfTCSbBVdmBod08pJUg",
            },
          },
        );
        if (!response.ok) throw new Error("Request failed");
        setMovie(await response.json());
      } catch (e) {
        console.log("error", e);
        setError(true);
      }
    };
    fetchMovie();
  }, [params.id]);

  if (error) return <ErrorMessage />;
  if (!movie) return <Loader />;

  const keyJobs = [
    "Director",
    "Writer",
    "Screenplay",
    "Producer",
    "Executive Producer",
    "Director of Photography",
    "Original Music Composer",
  ];

  const crew = movie.credits.crew
    .filter((person) => keyJobs.includes(person.job))
    .slice(0, 12);

  return (
    <div className="movie-details-page">
      <DetailsHero
        title={movie.title}
        backdrop_path={movie.backdrop_path}
        poster_path={movie.poster_path}
        rating={movie.vote_average}
        year={movie.release_date?.slice(0, 4) || ""}
        extra={`${movie.runtime} min`}
        favorite={{
          id: movie.id,
          type: "movie",
          title: movie.title,
          poster_path: movie.poster_path,
          vote_average: movie.vote_average,
          release_date: movie.release_date,
        }}
      >
        {movie.genres.map((genre) => (
          <Badge key={genre.id}>{genre.name}</Badge>
        ))}
      </DetailsHero>

      <div className="container">
        <h2>Overview</h2>
        <p>{movie.overview}</p>

        <h2>Cast</h2>
        <div className="cast-row">
          {movie.credits.cast.slice(0, 20).map((person) => (
            <CastCard
              key={person.id}
              name={person.name}
              character={person.character}
              profile_path={person.profile_path}
            />
          ))}
        </div>

        <h2>Crew</h2>
        <div className="crew-grid">
          {crew.map((person) => (
            <CrewCard
              key={`${person.id}-${person.job}`}
              name={person.name}
              job={person.job}
            />
          ))}
        </div>

        {movie.recommendations.results.length > 0 && (
          <>
            <h2>More like this</h2>
            <div className="row row-scroll">
              {movie.recommendations.results.map((item) => (
                <PosterCard key={item.id} type="movie" item={item} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default MovieDetailsPage;
