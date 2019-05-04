import React from "react";
import GetRemote from "./getRemote";
import ModalEditList from "./modalEditList";
import NumericLabel from 'react-pretty-numbers';
import { Button, Container, Header, Grid, Segment, Image } from 'semantic-ui-react';

function ListOfLists() {
  const [lists, setLists] = React.useState([]);
  const [error, setError] = React.useState(null);
  const [listID, setListID] = React.useState('');
  const [listName, setListName] = React.useState('');
  const [listDescription, setListDescription] = React.useState('');
  const [loaded, setLoaded] = React.useState(false);
  const [modalOpen, setModalOpen] = React.useState(false);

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
    locale: 'en-US',
    currency: true,
    percentage: false,
    precision: 1,
    commafy: false,
    shortFormat: true,
    title: true
  };
  
  function handleNameChange({target}) {
    setListName(target.value);
    console.log('name', listName);
  }
  
  function handleDescriptionChange({target}) {
    setListDescription(target.value);
    console.log('description', listDescription);
  }
  
  function handleEditButton(e, index) {
    setModalOpen(true);
    setListID(lists[index].id);
    setListName(lists[index].name);
    setListDescription(lists[index].description);
  }
  
  function niceTime(minutes) {
    const hours = ~~(minutes / 60);
    minutes = minutes % 60;
    if(minutes < 10) {
      minutes = '0' + minutes;
    }
    return `${hours}h:${minutes}m`;
  }
  
  function handleModalOpen() {
    setModalOpen(true);
  }

  function handleModalClose() {
    setModalOpen(false);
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
    return (
      <Container textAlign="center">
        <Segment>
          <Header as="h2" textAlign="center">
            This user has following public lists:
          </Header>
        </Segment>
        {lists.map((item, index)=> (
          <Segment key={item.id}>
            <Grid
              relaxed
              stackable
              centered
              columns={2}
              divided
              textAlign="center"
              key={item.id}
              id={item.id}
              className="m-03"
            >
              <Grid.Column width={4}>
                <Grid.Row>
                  <Image
                    src={`https://image.tmdb.org/t/p/w1280${item.backdrop_path}`}
                    alt={item.name}
                    rounded
                  />
                </Grid.Row>
                <Grid.Row>
                  <Button
                    color="green"
                    fluid
                    compact
                    className="mt-06"
                    onClick={e => handleEditButton(e, index)}
                  >
                    Edit
                  </Button>
                </Grid.Row>
              </Grid.Column>
              <Grid.Column
                width={12}
                className="p-13"
                verticalAlign='middle'
                stretched
              >
                <Grid.Row>
                  <Header as='h1'>{item.name}</Header>
                </Grid.Row>
                <Grid.Row>
                  <Header as='h2'>{item.description}</Header>
                </Grid.Row>
                <Grid.Row>
                  <Header as='h3'>
                    Number of items: {item.number_of_items},
                    Average rating: {item.average_rating.toFixed(2)},
                    Revenue:
                      <NumericLabel params={niceNumbersParams}>
                        {item.revenue}
                      </NumericLabel>,
                    Runtime: {niceTime(item.runtime)}
                  </Header>
                </Grid.Row>
              </Grid.Column>
            </Grid>
          </Segment>
        ))}
      </Container>
    );
  }

  return (
    <>
      {error && <div className="error">{error}</div>}
      {!error && loaded && renderLists()}
      {!error && modalOpen && <ModalEditList open={modalOpen} listName={listName} listDescription={listDescription} handleOpen={handleModalOpen} handleClose={handleModalClose} onNameChange={handleNameChange} onDescriptionChange={handleDescriptionChange}/>}
    </>
  );
}

export default ListOfLists;
