import React from 'react';

function Button() {
  const key = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3MDk3ZTVmZGQwZDFkMjdiNDQ0ZTE3OTE0ZTIyODk4YSIsInN1YiI6IjVjYzI5MDViOTI1MTQxNWNkMmY0MDQ2OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.UXkUvGgyNa-aOP9WYdv5Y1_dPLD96Aheyhz0dNxrExE';
  let requestToken = localStorage.getItem('request_token') || '';
  let accessToken = localStorage.getItem('access_token');
  let accountID = localStorage.getItem('account_id');

  const getAccountID = async () => {
    if (window.location.hash === "#tmdb-callback") {
      try {
        const response = await fetch('https://api.themoviedb.org/4/auth/access_token', {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json;charset=utf-8',
            'Authorization': 'Bearer ' + key
          },
          body: JSON.stringify({ 'request_token': requestToken })
        });
        const content = await response.json();
        localStorage.setItem('access_token', content.access_token);
        localStorage.setItem('account_id', content.account_id);
        //removing hash from window.location, shamelessly copied from:
        //https://stackoverflow.com/questions/1397329/
        window.history.replaceState(null, null, ' ');
      }
      catch (error) { alert(error.toString()); }
    }
  };

  const getRequestToken = async () => {
    try {
      const response = await fetch('https://api.themoviedb.org/4/auth/request_token', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json;charset=utf-8',
          'Authorization': 'Bearer ' + key
        },
        body: JSON.stringify({ 'redirect_to': 'http://localhost:3000/#tmdb-callback' })
      });
      const content = await response.json();
      requestToken = content.request_token;
      return requestToken;
    }
    catch (error) { alert(error.toString()); }
  };

  const authorize = async () => {
    if (!accountID && !accessToken) {
      const requestToken = await getRequestToken();
      localStorage.setItem('request_token', requestToken);
      window.open('https://www.themoviedb.org/auth/access?request_token=' + requestToken, '_self');
    } else {
      alert('Jūs jau esate prisijungę');
    }
  };

  getAccountID();

  return (
    <div>
      <button onClick={authorize}>
        Autorizuotis
      </button>
    </div>
  );
}

export default Button;
