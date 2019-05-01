import React, { useState } from 'react';
import GetRemote from './getRemote';

function LoginButton() {
  const [error, setError] = useState('');

/*   async function getAccountID() {
    if (window.location.hash === "#tmdb-callback") {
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
        window.location.reload();
      }
      catch (err) { setError(err.toString()); }
    }
  }; */

  async function getRequestToken() {
    try {
      const url = 'https://api.themoviedb.org/4/auth/request_token';
      const getRemoteOptions = {
        body: JSON.stringify({ 'redirect_to': 'http://localhost:3000/#tmdb-callback' })
      };
      const content = await GetRemote(url, getRemoteOptions);
      const requestToken = content.request_token;
      return requestToken;
    }
    catch (err) { setError(err.toString()); }
  };

  async function authorize() {
    const requestToken = await getRequestToken();
    localStorage.setItem('request_token', requestToken);
    window.open('https://www.themoviedb.org/auth/access?request_token=' + requestToken, '_self');
  };

  //getAccountID();

  return (
    <div>
      <button className="loginButton" onClick={authorize}>
        Please login
      </button>
      {error && <div className="error">{error}</div>}
    </div>
  );
}

export default LoginButton;
