import React from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
function CategoryForm({handleSubmit,value,setValue}) {
  return (
    <div>
        <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="formBasicText">
        <Form.Control type="text" placeholder="Enter Name" 
        value={value} onChange={(e)=>setValue(e.target.value)}/>        
      </Form.Group>      
      <Button variant="primary" type="submit">
        Submit
      </Button>
    </Form>
    </div>
  )
}

export default CategoryForm