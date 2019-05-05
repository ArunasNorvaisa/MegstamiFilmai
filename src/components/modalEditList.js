import React from "react";
import { Button, Header, Icon, Modal, Form, Divider } from 'semantic-ui-react';

function ModalEditList(props) {

  return (
    <Modal
      open={props.open}
      onClose={props.handleClose}
      size="tiny"
      closeIcon
    >
      <Header
        as="h3"
        icon="edit outline"
        content={`Edit list: ${props.listName}`}
      />
      <Modal.Content>
        <Form size="massive" key="massive">
          <label as="h3">List name:</label>
          <input
            defaultValue={props.listName}
            onChange={props.onNameChange}
          />
          <Divider hidden />
          <label as="h3">List description:</label>
          <input
            defaultValue={props.listDescription}
            onChange={props.onDescriptionChange}
          />
          <Divider hidden />
          <Button color="green" onClick={props.handleListEdit} fluid>
            <Icon name="checkmark" /> Edit
          </Button>
          <Divider hidden />
          <Button color='red' inverted onClick={props.handleClose} fluid>
            <Icon name="cancel" /> Cancel
          </Button>
          <Button
            negative
            onClick={props.handleDelete}
            fluid
            inverted
            className="mt-06"
          >
            <Icon name="cancel" /> Delete all list items (irreversible!!!)
          </Button>
        </Form>
      </Modal.Content>
    </Modal>
  );
}

export default ModalEditList;
