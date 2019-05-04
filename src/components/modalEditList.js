import React from "react";
import { Button, Header, Icon, Modal, Form, Divider } from 'semantic-ui-react';

function ModalEditList(props) {

  return (
    <Modal
      open={props.open}
      onClose={props.handleClose}
      size='large'
      closeIcon
    >
      <Header as='h3' icon='edit outline' content='Edit this list' />
      <Modal.Content>
        <Form size='massive' key='massive'>
          <label as='h3'>List name:</label>
            <input defaultValue={props.listName} onChange={props.onNameChange}/>
          <label as='h3'>List description:</label>
            <input defaultValue={props.listDescription} onChange={props.onDescriptionChange}/>
          <Divider hidden/>
          <Button negative onClick={props.handleClose} inverted>
            <Icon name='cancel' /> Cancel
          </Button>
          <Button color='green' onClick={props.handleListEdit} inverted floated='right'>
            <Icon name='checkmark' /> Edit
          </Button>
          <Button negative onClick={props.handleDelete} fluid inverted>
            <Icon name='cancel' /> Delete all list items (irreversible!!!)
          </Button>
        </Form>
      </Modal.Content>
    </Modal>
  );
}

export default ModalEditList;
