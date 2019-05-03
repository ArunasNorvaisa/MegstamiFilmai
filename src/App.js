import React from 'react';
import LoginButton from './components/loginButton';
import ListOfLists from './components/listOfLists';
import GetRemote from './components/getRemote';
import { Loader } from 'semantic-ui-react';

function App() {
  const [appStatus, setAppStatus] = React.useState('Loading');
  const [error, setError] = React.useState('');
  React.useEffect(() => { init() });

  function init() {
    if (!!localStorage.getItem('access_token')) {
      setAppStatus('Main');
    } else if (window.location.hash === "#tmdb-callback") {
      setAppStatus('Loading');
      getAccountID();
    } else {
      setAppStatus('Login');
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
      setAppStatus('Main');
    }
    catch (err) { setError(err.toString()); }
  }

  return (
    <div className="container">
      { error && <div className="error">{error}</div> }
      {!error && appStatus === 'Main' && <ListOfLists />}
      {!error && appStatus === 'Login' && <LoginButton />}
      {!error && appStatus === 'Loading' && <Loader active inline='centered' size='huge' /> }
    </div>
  );
}

export default App;
