import React from "react";
import PrivateRoute from "./components/privateRoute";
import ListOfLists from "./components/listOfLists";
import LoginButton from "./components/loginButton";
import List from "./components/list";
import TmdbCallback from "./components/tmdbCallback";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";

function App() {

  return (
    <Router>
      <div className="container">
        <Switch>
          <PrivateRoute path="/" exact component={ListOfLists} />
          <PrivateRoute path="/list/:id" exact component={List} />
          <Route path="/login" component={LoginButton} />
          <Route path="/tmdb-callback" component={TmdbCallback} />
        </Switch>
      </div>
    </Router>
  );
}

export default App;
