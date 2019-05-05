import React from 'react';
import NumericLabel from "react-pretty-numbers";
import {
  Container,
  Header,
  Grid,
  Segment,
  Image,
  Button
} from "semantic-ui-react";

function List({ match }) {
  const [lists, setLists] = React.useState([]);
  const [error, setError] = React.useState(null);
  const [selectedList, setSelectedList] = React.useState({
    id: "",
    name: "",
    description: ""
  });
  const [loaded, setLoaded] = React.useState(false);
  const [modalOpen, setModalOpen] = React.useState(false);

/*   function renderList() {
    return (
      <Container textAlign="center">
        <Segment>
          <Header as="h2" textAlign="center">
            This user has following public lists:
          </Header>
        </Segment>
        {lists.map((item, index) => (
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
                      item.backdrop_path
                    }`}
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
                verticalAlign="middle"
                stretched
              >
                <Grid.Row>
                  <Header as="h1">{item.name}</Header>
                </Grid.Row>
                <Grid.Row>
                  <Header as="h2">{item.description}</Header>
                </Grid.Row>
                <Grid.Row>
                  <Header as="h3">
                    Number of items: {item.number_of_items}, Average
                    rating: {item.average_rating.toFixed(2)}, Revenue:
                    <NumericLabel params={niceNumbersParams}>
                      {item.revenue}
                    </NumericLabel>
                    , Runtime: {niceTime(item.runtime)}
                  </Header>
                </Grid.Row>
              </Grid.Column>
            </Grid>
          </Segment>
        ))}
      </Container>
    );
  }
  return <div>{match.params.id}</div> */
}

export default List;
