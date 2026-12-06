import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import PosterCard from "../components/PosterCard";
import Loader from "../components/Loader";

type Result = {
  id: number;
  media_type: "movie" | "tv" | "person";
  title?: string;
  name?: string;
  poster_path: string | null;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
};

function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") || "";
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        const request = await fetch(
          `https://api.themoviedb.org/3/search/multi?query=${encodeURIComponent(query)}`,
          {
            headers: {
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxNDg0Nzc3NDg1YzU4ZDY5ZmI4MDEwODQxZWZmZGMzYyIsIm5iZiI6MTc5MDcwNzUxMy42MDYwMDAyLCJzdWIiOiI2YWJjMDczOTlhMjA5NzQzNzUwODIxYTYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.HgpyR-OmPCuud67Z7Lg_Vw6nbfTCSbBVdmBod08pJUg",
            },
          },
        );
        const response = await request.json();
        setResults(
          response.results.filter(
            (result: Result) => result.media_type !== "person",
          ),
        );
      } catch (error) {
        console.log("error", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  return (
    <div className="container">
      <h2>Results for: {query}</h2>

      {loading && <Loader />}

      <div className="row">
        {!loading &&
          results.map((result) => (
            <PosterCard
              key={`${result.media_type}-${result.id}`}
              type={result.media_type === "movie" ? "movie" : "tv"}
              item={result}
            />
          ))}
      </div>

      {!loading && results.length === 0 && <p>No results found.</p>}
    </div>
  );
}

export default SearchPage;
