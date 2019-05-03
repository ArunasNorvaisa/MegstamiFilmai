import React from "react";
import GetRemote from "./getRemote";
import NumericLabel from 'react-pretty-numbers';
import { Button, Container, Header, Grid, Segment, Image } from 'semantic-ui-react'

function ListOfLists() {
  const [lists, setLists] = React.useState([]);
  const [error, setError] = React.useState(null);
  const [loaded, setLoaded] = React.useState(false);

  let listOfLists = {};
  React.useEffect(() => {
    async function createListOfLists() {
      await getLists();
      listOfLists.results.forEach(item => {
        lists.push(item);
      });
      setLists(lists);
      setLoaded(true);
    }
    createListOfLists();
  }, [listOfLists.results, lists]);
  
  const niceNumbersParams = {
    justification: 'L',
    currency: true,
    percentage: false,
    precision: 1,
    commafy: false,
    shortFormat: true,
    title: true
  };
  
  function niceTime(minutes) {
    const hours = ~~(minutes / 60);
    minutes = minutes % 60;
    if(minutes < 10) {
      minutes = '0' + minutes;
    }
    return `${hours}h:${minutes}m`;
  }

  async function getLists() {
    try {
      const accountID = localStorage.getItem("account_id");
      const url = `https://api.themoviedb.org/4/account/${accountID}/lists?page=1`;
      const getRemoteOptions = {
        method: "GET"
      };
      listOfLists = await GetRemote(url, getRemoteOptions);
    } catch (err) {
      setError(err.toString());
    }
  }
  
  function renderLists() {
    console.log('lists', lists);
    return <Container textAlign='center'>
      <Segment>
        <Header as="h1" textAlign="center">
          This user has following public lists:
        </Header>
      </Segment>
      {lists.map(item => (
        <Grid
          relaxed
          container
          textAlign='center'
          columns={2}
          centered
          key={item.id}
          id={item.id}
          color='grey'
        >
          <Grid.Column>
            <Grid.Row>
              <Image
                as='div'
                src={`https://image.tmdb.org/t/p/w500${item.backdrop_path}`}
                alt={item.name}
                rounded
                spaced
              />
              <Button color='green' fluid>
                Edit this list
              </Button>
            </Grid.Row>
          </Grid.Column>
          <Grid.Column>
            <Grid.Row>
              {item.name}
            </Grid.Row>
            <Grid.Row>
              {item.description}
            </Grid.Row>
            <Grid.Row>
              Number of items: {item.number_of_items},
              Average rating: {item.average_rating.toFixed(2)},
              Revenue: <NumericLabel params={niceNumbersParams}>
                {item.revenue}
              </NumericLabel>,
              Runtime: {niceTime(item.runtime)}
            </Grid.Row>
          </Grid.Column>
        </Grid>
      ))}
    </Container>;
  }

  /*
  function renderLists() {
    return <div className="lists-wrapper">
        <Header as="h1" textAlign="center">This user has following public lists:</Header>
        {lists.map(item => (
            <div
                className="list-item"
                key={item.id}
                id={item.id}
            >
                <div className="list-poster">
                    <img
                      src={`https://image.tmdb.org/t/p/w500${item.backdrop_path}`}
                      alt={item.name}
                    />
                  <div>
                    <button
                      className="button button-main"
                      style={{ width: '100%' }}
                    >
                      Edit this list
                    </button>
                  </div>
                </div>
                <div className="list-main">
                   <div className="list-name">
                       {item.name}
                   </div>
                    <div className="list-description">
                       {item.description}
                   </div>
                    <div className="list-details">
                       Number of items: {item.number_of_items},
                       Average rating: {item.average_rating.toFixed(2)},
                       Revenue: <NumericLabel params={niceNumbersParams}>
                        {item.revenue}
                        </NumericLabel>,
                       Runtime: {niceTime(item.runtime)}
                   </div>
                </div>
            </div>
        ))}
    </div>;
  }
  */

  return (
    <>
      {error && <div className="error">{error}</div>}
      {!error && loaded && renderLists()}
    </>
  );
}

export default ListOfLists;
