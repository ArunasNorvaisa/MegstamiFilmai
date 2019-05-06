import React from 'react';
import GetRemote from './getRemote';
import {
  Container,
  Header,
  Grid,
  Segment,
  Image,
  Button
} from "semantic-ui-react";

function MovieList({ match }) {
  const [list, setList] = React.useState({});
  const [error, setError] = React.useState(null);
  const [selectedMovie, setSelectedMovie] = React.useState({
    id: "",
    name: "",
    comment: ""
  });
  const [loaded, setLoaded] = React.useState(false);
  const [sortBy, setSortBy] = React.useState('release_date.desc');
  const [modalOpen, setModalOpen] = React.useState(false);
  React.useEffect(() => {
    init();
  }, []);  
  
  async function init() {
    await getMovies();
    console.log('listOfMovies', listOfMovies);
    setList(listOfMovies);
    setLoaded(true);
  }
  
  let listOfMovies = {};
  
  async function getMovies() {
    try {
      const listID = match.params.id;
      const apiKey = "7097e5fdd0d1d27b444e17914e22898a";
      const url = `https://api.themoviedb.org/4/list/${listID}?&api_key=${apiKey}`;
      const getRemoteOptions = {
        method: "GET",
        sort_by: sortBy
      };
      listOfMovies = await GetRemote(url, getRemoteOptions);
    } catch (err) {
      setError(err.toString());
    }
  }

  function renderList() {
    return (
      <Container textAlign="center">
        <Segment>
          <Header as="h2" textAlign="center">
            {list.name}
          </Header>
        </Segment>
        {list.results.map((item, index) => (
          <Segment key={item.id}>
            <Grid
              relaxed
              stackable
              centered
              columns={2}
              divided
              textAlign="center"
              key={item.id}
              className="m-03"
            >
              <Grid.Column width={4}>
                <Grid.Row>
                  <Image
                    src={`https://image.tmdb.org/t/p/w1280${
                      item.poster_path
                    }`}
                    alt={item.title}
                    rounded
                  />
                </Grid.Row>
                <Grid.Row>
                  <Button
                    color="green"
                    fluid
                    compact
                    className="mt-06"
                    //onClick={e => handleEditButton(e, index)}
                  >
                    Edit
                  </Button>
                </Grid.Row>
              </Grid.Column>
              <Grid.Column
                width={12}
                className="p-13"
                verticalAlign="middle"
                stretched
              >
                <Grid.Row>
                  <Header as="h1">{item.title}</Header>
                </Grid.Row>
                <Grid.Row>
                  <Header as="h4">{item.overview}</Header>
                </Grid.Row>
                <Grid.Row>
                  <Header as="h2">
                    Rating: {item.vote_average},
                    Release date: {item.release_date},
                    Popularity: {item.popularity}
                  </Header>
                </Grid.Row>
              </Grid.Column>
            </Grid>
          </Segment>
        ))}
      </Container>
    );
  }
  return <>
      {!error && loaded && renderList()}
    </>;
}

export default MovieList;
