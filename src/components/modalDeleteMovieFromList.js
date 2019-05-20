import React from "react";
import { Button, Header, Icon, Modal } from "semantic-ui-react";

function ModalDeleteMovieFromList(props) {
  return (
    <Modal
      open={props.open}
      onClose={props.handleClose}
      size='tiny'
      closeIcon
    >
      <Header
        icon="trash alternate outline"
        content="Delete a movie from a list"
      />
      <Modal.Content>
        <p>
          Do you really want to to delete "{props.title}" from this list? The action is
          irreversible!
        </p>
      </Modal.Content>
      <Modal.Actions>
        <Button color="green" onClick={props.handleClose}>
          <Icon name="remove" /> No
        </Button>
        <Button color="red" inverted onClick={props.handleDelete}>
          <Icon name="checkmark" /> Yes
        </Button>
      </Modal.Actions>
    </Modal>
  );
}

export default ModalDeleteMovieFromList;
