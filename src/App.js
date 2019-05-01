import React, {useState, useEffect} from 'react';
import LoginButton from './components/loginButton';
import MainScreen from './components/mainScreen';
import GetRemote from './components/getRemote';

function App() {
  const [isLogged, setIsLogged] = useState('Loading');
  const [error, setError] = useState('');
  useEffect(() => {init()}, []);

  function init() {
    if (!!localStorage.getItem('access_token')) {
      setIsLogged('Main');
    } else if (window.location.hash === "#tmdb-callback") {
      setIsLogged('Loading');
      getAccountID();
    } else {
      setIsLogged('Login');
    }
  }

  async function getAccountID() {
    try {
      const requestToken = localStorage.getItem('request_token');
      const url = 'https://api.themoviedb.org/4/auth/access_token';
      const getRemoteOptions = {
        body: JSON.stringify({ 'request_token': requestToken })
      };
      const content = await GetRemote(url, getRemoteOptions);
      localStorage.setItem('access_token', content.access_token);
      localStorage.setItem('account_id', content.account_id);
      //removing hash from window.location, shamelessly copied from:
      //https://stackoverflow.com/questions/1397329/
      window.history.replaceState(null, null, ' ');
      setIsLogged('Main');
      //window.location.reload();
    }
    catch (err) { setError(err.toString()); }
  }

  return (
    <div className="container">
      { error && <div className="error">{error}</div> }
      {!error && isLogged === 'Main' && <MainScreen />}
      {!error && isLogged === 'Login' && <LoginButton />}
      {!error && isLogged === 'Loading' && <h1>Loading...</h1> }
    </div>
  );
}

export default App;
