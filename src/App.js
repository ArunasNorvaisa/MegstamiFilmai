import React from "react";
import ListOfLists from "./components/listOfLists";
import LoginButton from "./components/loginButton";
import MovieList from "./components/movieList";
import TmdbCallback from "./components/tmdbCallback";
import PrivateRoute from "./components/privateRoute";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";

function App() {

  return (
    <Router>
      <Switch>
        <PrivateRoute path="/" exact component={ListOfLists} />
        <PrivateRoute path="/list/:id" exact component={MovieList} />
        <Route path="/login" component={LoginButton} />
        <Route path="/tmdb-callback" component={TmdbCallback} />
        <Route component={LoginButton} />
      </Switch>
    </Router>
  );
}

export default App;
