import React from 'react';
import { Loader } from "semantic-ui-react";
import GetRemote from './getRemote';
import MovieItem from './movieItem';
import { Container, Header, Segment, Form } from "semantic-ui-react";

function MovieList({ match }) {
  const [list, setList] = React.useState({});
  const [error, setError] = React.useState(null);
  const [loaded, setLoaded] = React.useState(false);
  const [sortBy, setSortBy] = React.useState('release_date.desc');
  React.useEffect(() => {
    init();
  }, [sortBy]);
  
  async function init() {
    await getMovies();
    setList(listOfMovies);
    setLoaded(true);
  }
  
  let listOfMovies = {};
  
  async function getMovies() {
    try {
      const listID = match.params.id;
      const apiKey = "7097e5fdd0d1d27b444e17914e22898a";
      const url = `https://api.themoviedb.org/4/list/${listID}?sort_by=${sortBy}&api_key=${apiKey}`;
      const getRemoteOptions = {
        method: "GET"
      };
      listOfMovies = await GetRemote(url, getRemoteOptions);
    } catch (err) {
      setError(err.toString());
    }
  }
  
  const sortOptions = [
    { key: '1', text: 'Release Date ASC', value: 'release_date.asc' },
    { key: '2', text: 'Release Date DESC', value: 'release_date.desc' },
    { key: '3', text: 'Vote Average ASC', value: 'vote_average.asc' },
    { key: '4', text: 'Vote Average DESC', value: 'vote_average.desc' },
    { key: '5', text: 'Title ASC', value: 'title.asc' },
    { key: '6', text: 'Title DESC', value: 'title.desc' }
  ];
  
  function handleSortByChange(e, { value }) {
    setSortBy(value);
  }

  function renderList() {
    return (
      <Container textAlign="center">
        <Segment>
          <Header as="h2" textAlign="center">
            {list.name}
            <Form size='tiny' key='large'>
              <Form.Select
                label='Sort By: '
                options={sortOptions}
                placeholder='Sort By:'
                onChange={handleSortByChange}
              />
            </Form>
          </Header>
        </Segment>
        {list.results.map((item, index) => (
          <MovieItem
            key={item.id}
            id={item.id}
            posterPath={item.poster_path}
            title={item.title}
            overview={item.overview}
            releaseDate={item.release_date}
            voteAverage={item.vote_average}
          />
        ))}
      </Container>
    );
  }
  return <>
      {error && <div className="error">{error}</div>}
      {!error && loaded && renderList()}
      {!error && !loaded && (
        <Loader active inline="centered" size="huge" />
      )}
    </>;
}

export default MovieList;
