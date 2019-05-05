import React from "react";
import { Redirect, Route } from "react-router-dom";

function PrivateRoute({ component: Component, ...rest }) {
  const [appStatus, setAppStatus] = React.useState("");
  React.useEffect(() => {
    init();
  }, []);

  function init() {
    if (!!localStorage.getItem("access_token")) {
      setAppStatus("Main");
    } else {
      setAppStatus("Login");
    }
  }

  return (
    <Route
      {...rest}
      render={props =>
        <>
          {appStatus === "Main" && <Component {...props}/>}
          {appStatus === "Login" && <Redirect to="/login" />}
        </>
      }
    />
  );
}

export default PrivateRoute;
