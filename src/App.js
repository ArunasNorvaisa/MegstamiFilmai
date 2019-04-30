import React from 'react';
import LoginButton from './components/loginButton';
import MainScreen from './components/mainScreen';

function App() {

  const isUserLogged = !!localStorage.getItem('access_token');

  return (
    <div className="container">
      { isUserLogged ? <MainScreen /> : <LoginButton /> }
    </div>
  );
}

export default App;
