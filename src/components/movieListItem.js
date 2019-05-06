import React from "react";
import NumericLabel from 'react-pretty-numbers';
import { Link } from "react-router-dom";
import { Header, Grid, Segment, Image, Button } from 'semantic-ui-react';

function MovieListItem(props) {
  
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
  
  function niceTime(minutes) {
    const hours = ~~(minutes / 60);
    minutes = minutes % 60;
    if(minutes < 10) {
      minutes = '0' + minutes;
    }
    return `${hours}h:${minutes}m`;
  }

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
            <Link to={`/list/${props.id}`}>
              <Image
                src={`https://image.tmdb.org/t/p/w1280${props.backdropPath}`}
                alt={props.name}
                rounded
              />
            </Link>
          </Grid.Row>
          <Grid.Row>
            <Button
              color="green"
              fluid
              compact
              className="mt-06"
              onClick={e => props.handleEditButton(e, props.i)}
            >
              Edit
            </Button>
          </Grid.Row>
        </Grid.Column>
        <Link to={`/list/${props.id}`}>
          <Grid.Column
            width={12}
            className="p-13"
            verticalAlign='middle'
            stretched
          >
            <Grid.Row>
                <Header as='h1'>{props.name}</Header>
            </Grid.Row>
            <Grid.Row>
              <Header as='h2'>{props.description}</Header>
            </Grid.Row>
            <Grid.Row>
              <Header as='h3'>
                Number of items: {props.numberOfItems},
                Average rating: {props.averageRating.toFixed(2)},
                Revenue:
                  <NumericLabel params={niceNumbersParams}>
                    {props.revenue}
                  </NumericLabel>,
                Runtime: {niceTime(props.runtime)}
              </Header>
            </Grid.Row>
          </Grid.Column>
        </Link>
      </Grid>
    </Segment>    
  </>
}

export default MovieListItem;
