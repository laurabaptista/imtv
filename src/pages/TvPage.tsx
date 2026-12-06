import { useEffect, useState } from "react";
import PosterCard from "../components/PosterCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

type Show = {
  id: number;
  name: string;
  poster_path: string | null;
  vote_average: number;
  first_air_date: string;
};

type TvCategory = "popular" | "top_rated" | "on_the_air" | "airing_today";

type TvSectionProps = {
  category: TvCategory;
};

const titles: Record<TvCategory, string> = {
  popular: "Popular Series",
  top_rated: "Top Rated",
  on_the_air: "On The Air",
  airing_today: "Airing Today",
};

function TvSection(props: TvSectionProps) {
  const [shows, setShows] = useState<Show[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchShows = async () => {
      try {
        setLoading(true);
        setError(false);
        const request = await fetch(
          `https://api.themoviedb.org/3/tv/${props.category}`,
          {
            headers: {
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxNDg0Nzc3NDg1YzU4ZDY5ZmI4MDEwODQxZWZmZGMzYyIsIm5iZiI6MTc5MDcwNzUxMy42MDYwMDAyLCJzdWIiOiI2YWJjMDczOTlhMjA5NzQzNzUwODIxYTYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.HgpyR-OmPCuud67Z7Lg_Vw6nbfTCSbBVdmBod08pJUg",
            },
          },
        );
        if (!request.ok) throw new Error("Request failed");
        const response = await request.json();
        setShows(response.results);
      } catch (e) {
        console.log("error", e);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchShows();
  }, [props.category]);

  return (
    <section>
      <h2>{titles[props.category]}</h2>

      {loading && <Loader />}
      {error && <ErrorMessage />}

      <div className={props.category === "popular" ? "row" : "row row-scroll"}>
        {!loading &&
          !error &&
          shows.map((show) => {
            return <PosterCard key={show.id} type="tv" item={show} />;
          })}
      </div>

      {!loading && !error && shows.length === 0 && <div>No data</div>}
    </section>
  );
}

function TvPage() {
  return (
    <div>
      <TvSection category="popular" />
      <TvSection category="top_rated" />
      <TvSection category="on_the_air" />
      <TvSection category="airing_today" />
    </div>
  );
}

export default TvPage;
