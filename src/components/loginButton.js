import React, { useState } from 'react';
import GetRemote from './getRemote';

function LoginButton() {
  const [error, setError] = useState('');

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
  }

  async function authorize() {
    const requestToken = await getRequestToken();
    localStorage.setItem('request_token', requestToken);
    window.open('https://www.themoviedb.org/auth/access?request_token=' + requestToken, '_self');
  }

  return (
    <>
      <button className="button button-ordinary" onClick={authorize}>
        Please login
      </button>
      {error && <div className="error">{error}</div>}
    </>
  );
}

export default LoginButton;
