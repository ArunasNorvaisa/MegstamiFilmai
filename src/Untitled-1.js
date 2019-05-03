import { Button, Container, Header, Grid, Segment, Image } from 'semantic-ui-react';
import React from 'react';

function renderLists() {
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