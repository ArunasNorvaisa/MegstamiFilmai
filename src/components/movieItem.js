import React from 'react';
import { Header, Grid, Segment, Image, Button } from "semantic-ui-react";

function MovieItem(props) {
  return <>
    <Segment key={props.id}>
      <Grid
        relaxed
        stackable
        centered
        columns={2}
        divided
        textAlign="center"
        key={props.id}
        className="m-03"
      >
        <Grid.Column width={4}>
          <Grid.Row>
            <Image
              src={`https://image.tmdb.org/t/p/w1280${
                props.posterPath
              }`}
              alt={props.title}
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
            <Header as="h1">{props.title}</Header>
          </Grid.Row>
          <Grid.Row>
            <Header as="h4">{props.overview}</Header>
          </Grid.Row>
          <Grid.Row>
            <Header as="h2">
              Release Date: {props.releaseDate},
              Rating: {props.voteAverage}
            </Header>
          </Grid.Row>
        </Grid.Column>
      </Grid>
    </Segment>
  </>
}

export default MovieItem;
