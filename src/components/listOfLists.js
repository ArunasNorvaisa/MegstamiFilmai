import React from "react";
import GetRemote from "./getRemote";
import ModalEditList from "./modalEditList";
import NumericLabel from 'react-pretty-numbers';
import { Container, Header, Grid, Segment, Image, Button } from 'semantic-ui-react';

function ListOfLists() {
  const [lists, setLists] = React.useState([]);
  const [error, setError] = React.useState(null);
  const [selectedList, setSelectedList] = React.useState({
    id: '',
    name: '',
    description: ''
  });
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
    locales: 'en-US',
    currency: true,
    percentage: false,
    precision: 1,
    commafy: false,
    shortFormat: true,
    title: true
  };
  
  function handleNameChange({target}) {
    setSelectedList({...selectedList, name: target.value});
  }
  
  function handleDescriptionChange({target}) {
    setSelectedList({...selectedList, description: target.value});
  }
  
  function handleEditButton(e, index) {
    setModalOpen(true);
    setSelectedList({
      id: lists[index].id,
      name: lists[index].name,
      description: lists[index].description
    });
  }
  
  async function handleListEdit() {
    try {
      const accessToken = localStorage.getItem("access_token");
      const url = `https://api.themoviedb.org/4/list/${selectedList.id}`;
      const getRemoteOptions = {
        method: "PUT",
        body: JSON.stringify({
          "description": selectedList.description,
          "name": selectedList.name
        }),
        headers: {
          "Authorization": 'Bearer ' + accessToken,
          'Content-Type': 'application/json;charset=utf-8'
        }
      };
      await GetRemote(url, getRemoteOptions);
      window.location.reload();
      setModalOpen(false);
    } catch (err) {
      setModalOpen(false);
      setError(err.toString());
    }
  }
  
  async function handleListEmptying() {
    try {
      const accessToken = localStorage.getItem("access_token");
      const url = `https://api.themoviedb.org/4/list/${selectedList.id}/clear`;
      const getRemoteOptions = {
        method: "GET",
        headers: {
          "Authorization": 'Bearer ' + accessToken,
          'Content-Type': 'application/json;charset=utf-8'
        }
      };
      await GetRemote(url, getRemoteOptions);
      window.location.reload();
      setModalOpen(false);
    } catch (err) {
      setModalOpen(false);
      setError(err.toString());
    }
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
      {!error && 
        modalOpen && 
        <ModalEditList
          open={modalOpen}
          listName={selectedList.name}
          listDescription={selectedList.description}
          handleOpen={handleModalOpen}
          handleClose={handleModalClose}
          onNameChange={handleNameChange}
          onDescriptionChange={handleDescriptionChange}
          handleListEdit={handleListEdit}
          handleDelete={handleListEmptying}
        />
      }
    </>
  );
}

export default ListOfLists;
