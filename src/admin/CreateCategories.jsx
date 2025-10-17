import React from 'react'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import AdminMenu from '../assets/AdminMenu'
import CategoryForm from '../assets/CategoryForm'
import { useState } from 'react'
import { useAuth } from '../context/auth'
import { useEffect } from 'react'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function CreateCategories() {
  const [name, setName] = useState("")
  const [categories, setCategories] = useState([])
  const [updatedName, setUpdatedName] = useState("")
  const [selected, setSelected] = useState(null)
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [auth] = useAuth()
  function handleSubmit(e) {
    e.preventDefault()
    let category = { name }
    fetch("https://backend-hj66.onrender.com/category/create-category", {
      method: "post",
      headers: {
        "Content-Type": "application/json",
        "Authorization": auth.token
      },
      body: JSON.stringify(category)
    }).then((res1) => {
      res1.json().then((res2) => {
        console.log(res2)
        getcategories()
      })
    })
  }
  function getcategories() {
    fetch("https://backend-hj66.onrender.com/category/all-categories").then((res1) => {
      res1.json().then((res2) => {
        console.log(res2)
        setCategories(res2.catagories)
      })
    })
  }
  useEffect(() => {
    getcategories()
  }, [])
  function handleUpdate(e) {
    e.preventDefault()
    let category = { name: updatedName }
    fetch(`https://backend-hj66.onrender.com/category/update-category/${selected._id}`, {
      method: "put",
      headers: {
        "Content-Type": "application/json",
        "Authorization": auth.token
      },
      body: JSON.stringify(category)
    }).then((res1) => {
      res1.json().then((res2) => {
        console.log(res2)
        handleClose()
        getcategories()
      })
    })
  }
  function delcategory(id) {
    fetch(`https://backend-hj66.onrender.com/category/delete-category/${id}`, {
      method: "delete",
      headers: {
        "Content-Type": "application/json",
        "Authorization": auth.token
      }
    }).then((res1) => {
      res1.json().then((res2) => {
        console.log(res2)
        getcategories()
      })
    })
  }
  return (
    <div>
      <Container>
        <Row>
          <Col md={3}>
            <AdminMenu />
          </Col>
          <Col md={9}>
            <h2 className='text-center my-4'>Manage Category</h2>
            <CategoryForm value={name} setValue={setName} handleSubmit={handleSubmit} />
            <h2 className='text-center my-4'>All Categories</h2>
            <table className='table mb-5'>
              <thead>
                <tr><th>NAME</th><th>ACTIONS</th></tr>
              </thead>
              <tbody>
                {
                  categories.map((c, i) => {
                    return (
                      <tr key={i}>
                        <td>{c.name}</td>
                        <td><Button variant="primary" onClick={() => { handleShow(); setUpdatedName(c.name); setSelected(c) }}>
                          Edit
                        </Button>

                          <Modal show={show} onHide={handleClose}>
                            <Modal.Header closeButton>
                              <Modal.Title>Update Category</Modal.Title>
                            </Modal.Header>
                            <Modal.Body>
                              <CategoryForm value={updatedName} setValue={setUpdatedName} handleSubmit={handleUpdate} />
                            </Modal.Body>

                          </Modal>
                          <Button variant='danger' className='ms-4' onClick={() => delcategory(c._id)}>Delete</Button>
                        </td>
                      </tr>
                    )
                  })
                }
              </tbody>
            </table>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default CreateCategories