import React from 'react';
import GetRemote from "./getRemote";
import { Redirect, Route } from "react-router-dom";
import { Loader } from "semantic-ui-react";

function TmdbCallback() {
  const [appStatus, setAppStatus] = React.useState("Loading");
  const [error, setError] = React.useState("");
  React.useEffect(() => {
    init();
  }, []);

  function init() {
      setAppStatus("Loading");
      getAccountID();
  }

    async function getAccountID() {
      try {
        const requestToken = localStorage.getItem("request_token");
        const url = "https://api.themoviedb.org/4/auth/access_token";
        const getRemoteOptions = {
          body: JSON.stringify({ request_token: requestToken })
        };
        const content = await GetRemote(url, getRemoteOptions);
        localStorage.setItem("access_token", content.access_token);
        localStorage.setItem("account_id", content.account_id);
        //removing hash from window.location, shamelessly copied from:
        //https://stackoverflow.com/questions/1397329/
        window.history.replaceState(null, null, " ");
        setAppStatus("Redirect");
        console.log("is getaccountid");
      } catch (err) {
        setError(err.toString());
      }
    }

  return <>
    {error && <div className="error">{error}</div>}
    {!error && appStatus === "Redirect" && <Redirect to="/" />}
    {!error && appStatus === "Loading" && (
      <Loader active inline="centered" size="huge" />
    )}
  </>;
}

export default TmdbCallback;
