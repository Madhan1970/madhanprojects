import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';

function Formcontroltask() {
  const [show, setShow] = useState(false);
  const [formName, setFormName] = useState('');
  const [formage, setFormAge] = useState('');
  const [Formemail,setFormemail]=useState('');
  const [formpassword,setFormPassword]=useState('');
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Form>
        <Form.Group as={Row} className="mb-3" controlId="formName">
          <Form.Label column sm="2">
            Name:
          </Form.Label>
          <Col sm="10">
            <Form.Control
              type='text'
              placeholder="Enter your name"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
            />
          </Col>
        </Form.Group>
        <Form.Group as={Row} className="mb-3" controlId="formage">
          <Form.Label column sm="2">
            Age:
          </Form.Label>
          <Col sm="10">
            <Form.Control
              type="number"
              placeholder="Enter your age"
              value={formage}
              onChange={(e) => setFormAge(e.target.value)}
            />
          </Col>
        </Form.Group>
        <Form.Group as={Row} className='mb-3' controlId='formemail'>
        <Form.Label column sm="2">
            Email:
        </Form.Label>
            <Col sm="10">
            <Form.Control 
            type="email"
            placeholder="Enter your email"
            value={Formemail}
            onChange={(e)=> setFormemail(e.target.value)}/>
            </Col>
        </Form.Group>
        <Form.Group as={Row} className='mb-3' controlId='formpassword'>
        <Form.Label column sm="2">
            Password:
        </Form.Label>
            <Col sm="10">
            <Form.Control 
            type="number"
            placeholder="Enter your Password"
            value={formpassword}
            onChange={(e)=> setFormPassword(e.target.value)}/>
            </Col>
        </Form.Group>
        <Button variant="outline-primary" onClick={handleShow}>
          Submit!!!
        </Button>
      </Form>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>
            Name: {formName}<br/><br/>
            Age: {formage}<br/><br/>
            Email:{Formemail}<br/><br/>
            Password:{formpassword}
            </Modal.Title>
        </Modal.Header>
        
        <Modal.Footer>
          <Button variant="outline-danger" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default Formcontroltask;
