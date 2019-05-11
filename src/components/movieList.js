import React from 'react';
import GetRemote from './getRemote';
import MovieItem from "./movieItem";
import ModalDeleteMovieFromList from './modalDeleteMovieFromList';
import { Container, Header, Segment, Form, Pagination, Loader } from "semantic-ui-react";

function MovieList({ match }) {
  const [list, setList] = React.useState({});
  const [error, setError] = React.useState(null);
  const [loaded, setLoaded] = React.useState(false);
  const [sortBy, setSortBy] = React.useState('release_date.desc');
  const [itemsPerPage, setItemsPerPage] = React.useState(10);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [selectedMovie, setSelectedMovie] = React.useState({
    id: null,
    title: ''
  });
  const [pagination, setPagination] = React.useState ({
    activePage: 1,
    boundaryRange: 1,
    siblingRange: 1,
    totalPages: null
  });
  React.useEffect(() => {
    init();
  }, [sortBy, itemsPerPage]);

  let listOfMovies = {};

  const sortOptions = [
    { key: '1', text: 'Release Date ASC', value: 'release_date.asc' },
    { key: '2', text: 'Release Date DESC', value: 'release_date.desc' },
    { key: '3', text: 'Vote Average ASC', value: 'vote_average.asc' },
    { key: '4', text: 'Vote Average DESC', value: 'vote_average.desc' },
    { key: '5', text: 'Title ASC', value: 'title.asc' },
    { key: '6', text: 'Title DESC', value: 'title.desc' }
  ];

  const itemOptions = [
    { key: '1', text: '  1', value: 1 },
    { key: '2', text: '  2', value: 2 },
    { key: '3', text: '  3', value: 3 },
    { key: '4', text: '  4', value: 4 },
    { key: '5', text: '  5', value: 5 },
    { key: '6', text: '  6', value: 6 },
    { key: '7', text: '  7', value: 7 },
    { key: '8', text: '  8', value: 8 },
    { key: '9', text: '  9', value: 9 },
    { key: '10', text: '  10', value: 10 }
  ];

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

  function handleSortByChange(e, { value }) {
    setSortBy(value);
  }

  function handleItemNumberChange(e, { value }) {
    setItemsPerPage(value);
    setPagination({ ...pagination, activePage: 1 });
  }

  async function handleMovieDeletion() {
    try {
      const listID = match.params.id;
      const accessToken = localStorage.getItem("access_token");
      const url = `https://api.themoviedb.org/4/list/${listID}/items`;
      const getRemoteOptions = {
        method: "DELETE",
        headers: {
          Authorization: "Bearer " + accessToken,
          "Content-Type": "application/json;charset=utf-8"
        },
        body: JSON.stringify({
          items: [
            {
              media_type: "movie",
              media_id: selectedMovie.id
            }
          ]
        })
      };
      await GetRemote(url, getRemoteOptions);
      window.location.reload();
      setModalOpen(false);
    } catch (err) {
      setModalOpen(false);
      setError(err.toString());
    }
  }

  function handleDeleteButton(e, id) {
    setModalOpen(true);
    const index = list.results.findIndex(item => item.id === id);
    setSelectedMovie({id: list.results[index].id, title: list.results[index].title});
  }

  function handleModalOpen() {
    setModalOpen(true);
  }

  function handleModalClose() {
    setModalOpen(false);
  }

  function renderList() {
    const {
      activePage,
      boundaryRange,
      siblingRange,
      totalPages
    } = pagination;
    const startIndex = (activePage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return (
      <Container textAlign="center">
        <Segment>
          <Header as="h2" textAlign="center">
            {list.name}
            <Form size="small" key="large">
              <Form.Group widths="equal">
                <Form.Select
                  label="Sort By: "
                  options={sortOptions}
                  value={sortBy}
                  onChange={handleSortByChange}
                />
                <Form.Select
                  label="Items per page: "
                  options={itemOptions}
                  value={itemsPerPage}
                  onChange={handleItemNumberChange}
                />
              </Form.Group>
            </Form>
            <Pagination
              activePage={activePage}
              boundaryRange={boundaryRange}
              onPageChange={handlePaginationChange}
              size="tiny"
              siblingRange={siblingRange}
              totalPages={totalPages}
            />
          </Header>
        </Segment>
        {list.results.slice(startIndex, endIndex).map((item, index) => (
          <MovieItem
            i={index}
            key={item.id}
            id={item.id}
            posterPath={item.poster_path}
            title={item.title}
            overview={item.overview}
            releaseDate={item.release_date}
            voteAverage={item.vote_average}
            handleDeleteButton={handleDeleteButton}
          />
        ))}
      </Container>
    );
  }
  return (
    <>
      {error && <div className="error">{error}</div>}
      {!error && loaded && renderList()}
      {!error && !loaded && <Loader active inline="centered" size="huge" />}
      {!error && modalOpen && (
        <ModalDeleteMovieFromList
          open={modalOpen}
          handleOpen={handleModalOpen}
          handleClose={handleModalClose}
          handleDelete={handleMovieDeletion}
          title={selectedMovie.title}
        />
      )}
    </>
  );
}

export default MovieList;
