import Favourites from "components/Favourites";
import Home from "components/Home";
import { Route, Switch } from "react-router-dom";
import routes from "routes";

import "./App.css";
import Header from "./common/Header";
import PageNotFound from "./common/PageNotFound";

const App = () => (
  <div className="flex h-screen flex-col">
    <Header />
    <Switch>
      <Route exact component={Home} path={routes.root} />
      <Route exact component={Favourites} path={routes.favourites} />
      <Route component={PageNotFound} path={routes.pageNotFound} />
    </Switch>
  </div>
);

export default App;
