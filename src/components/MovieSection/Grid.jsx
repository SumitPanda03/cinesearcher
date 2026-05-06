import { isEmpty } from "ramda";

import Card from "./Card";

const Grid = ({ movies }) => (
  <div className="container mx-auto px-4 py-8">
    <div className=" mt-8 grid grid-cols-1 gap-5 sm:max-w-none sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {isEmpty(movies)
        ? null
        : movies.map(({ imdbId, poster, type, year, title }) => (
            <Card key={imdbId} {...{ poster, title, type, year, imdbId }} />
          ))}
    </div>
  </div>
);

export default Grid;
