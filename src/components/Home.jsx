import ViewHistory from "./MovieHistory";
import MovieSection from "./MovieSection";

const Home = () => (
  <div className="m-8 flex gap-4">
    <div className="h-full w-2/3 flex-1">
      <MovieSection />
    </div>
    <div className="w-px bg-gray-300" />
    <div className="h-full w-1/3">
      <ViewHistory />
    </div>
  </div>
);

export default Home;
