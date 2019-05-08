import React from 'react';
import GetRemote from './getRemote';
import { Button, Container, Header, Grid } from 'semantic-ui-react';

function LoginButton() {
  const [error, setError] = React.useState('');

  async function getRequestToken() {
    try {
      const url = 'https://api.themoviedb.org/4/auth/request_token';
      const getRemoteOptions = {
        body: JSON.stringify({ 'redirect_to': 'http://localhost:3000/tmdb-callback' })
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
    <Container
      style={{ height: "100vh" }}
    >
      <Grid container verticalAlign="middle" style={{ height: "100%" }}>
        {error &&
          <Grid.Row>
            <Header as="h3">
              <div className="error">{error}</div>
            </Header>
          </Grid.Row>
        }
        <Grid.Row centered>
          <Grid.Column textAlign='center'>
            <Header as="h2">Please login:</Header>
            <Button animated="fade" primary onClick={authorize}>
              <Button.Content visible>
                You need to login order to use App
              </Button.Content>
              <Button.Content hidden>Click me!!!</Button.Content>
            </Button>
          </Grid.Column>
        </Grid.Row>
      </Grid>
    </Container>
  );
}

export default LoginButton;
