import React from 'react';
import { Loader } from "semantic-ui-react";
import GetRemote from './getRemote';
import MovieItem from './movieItem';
import { Container, Header, Segment, Form, Pagination } from "semantic-ui-react";

function MovieList({ match }) {
  const [list, setList] = React.useState({});
  const [error, setError] = React.useState(null);
  const [loaded, setLoaded] = React.useState(false);
  const [sortBy, setSortBy] = React.useState('release_date.desc');
  const [pagination, setPagination] = React.useState ({
    activePage: 1,
    boundaryRange: 1,
    siblingRange: 1,
    showEllipsis: true,
    showFirstAndLastNav: true,
    showPreviousAndNextNav: true,
    totalPages: 32
  });
  React.useEffect(() => {
    init();
  }, [sortBy]);
  
  const itemsPerPage = 2;
  let listOfMovies = {};
  
  async function init() {
    await getMovies();
    setList(listOfMovies);
    const totalPages = Math.ceil(listOfMovies.results.length / itemsPerPage);
    setPagination({...pagination, totalPages});
    setLoaded(true);
  }  
  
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
  
  function handlePaginationChange(e, { activePage }) {
    setPagination({ ...pagination, activePage });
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
    const {
      activePage,
      boundaryRange,
      siblingRange,
      showEllipsis,
      showFirstAndLastNav,
      showPreviousAndNextNav,
      totalPages
    } = pagination;
    const startIndex = (activePage - 1) * itemsPerPage;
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
        {list.results.slice(startIndex, startIndex + itemsPerPage).map((item, index) => (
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
        <Pagination
          className='mb-06'
          activePage={activePage}
          boundaryRange={boundaryRange}
          onPageChange={handlePaginationChange}
          size='small'
          siblingRange={siblingRange}
          totalPages={totalPages}
          ellipsisItem={showEllipsis ? undefined : null}
          firstItem={showFirstAndLastNav ? undefined : null}
          lastItem={showFirstAndLastNav ? undefined : null}
          prevItem={showPreviousAndNextNav ? undefined : null}
          nextItem={showPreviousAndNextNav ? undefined : null}
        />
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
