import type { ReactNode } from "react";
import FavoriteButton from "./FavoriteButton";
import type { Favorite } from "../favorites";
import "./DetailsHero.css";

const BACKDROP_URL = "https://image.tmdb.org/t/p/w1280";
const POSTER_URL = "https://image.tmdb.org/t/p/w500";

type DetailsHeroProps = {
  title: string;
  backdrop_path: string | null;
  poster_path: string | null;
  rating: number;
  year: string;
  extra: string;
  favorite: Favorite;
  children: ReactNode;
};

function DetailsHero(props: DetailsHeroProps) {
  return (
    <section
      className="details-hero"
      style={{
        backgroundImage: props.backdrop_path
          ? `url(${BACKDROP_URL}${props.backdrop_path})`
          : "none",
      }}
    >
      <div className="details-hero-overlay">
        <div className="details-hero-content container">
          {props.poster_path && (
            <img
              className="details-hero-poster"
              src={`${POSTER_URL}${props.poster_path}`}
              alt={props.title}
            />
          )}

          <div className="details-hero-info">
            <h1>{props.title}</h1>
            <div className="details-hero-meta">
              <span className="details-hero-rating">
                ★ {props.rating.toFixed(1)}/10
              </span>
              <span>{props.year}</span>
              <span>{props.extra}</span>
            </div>
            <div className="details-hero-genres">{props.children}</div>
            <div className="details-hero-actions">
              <FavoriteButton favorite={props.favorite} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DetailsHero;
