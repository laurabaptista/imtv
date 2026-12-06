import { useState } from "react";
import Button from "./Button";
import { isFavorite, toggleFavorite } from "../favorites";
import type { Favorite } from "../favorites";

type FavoriteButtonProps = {
  favorite: Favorite;
};

function FavoriteButton(props: FavoriteButtonProps) {
  const [active, setActive] = useState(
    isFavorite(props.favorite.type, props.favorite.id),
  );

  const handleClick = () => {
    toggleFavorite(props.favorite);
    setActive(!active);
  };

  return (
    <Button variant={active ? "color3" : "color2"} onClick={handleClick}>
      {active ? "♥ Saved" : "♡ Save"}
    </Button>
  );
}

export default FavoriteButton;
