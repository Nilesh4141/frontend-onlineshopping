import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { useAuth } from '../context/auth';
import AdminMenu from '../assets/AdminMenu';
import { useNavigate } from 'react-router-dom';

function CreateProducts() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [photo, setPhoto] = useState(null);

  const [auth] = useAuth();
  const navigate = useNavigate();

  const getCategories = () => {
    fetch("https://backend-hj66.onrender.com/category/all-categories")
      .then(res => res.json())
      .then(data => setCategories(data.catagories))
      .catch(err => console.error(err));
            console.log(categories)
  };

  useEffect(() => {
    getCategories();
  }, []);

  // Submit product
  const addProd = (e) => {
    e.preventDefault();

    const prod = new FormData();
    prod.append("name", name);
    prod.append("description", description);
    prod.append("quantity", quantity);
    prod.append("price", price);
    prod.append("category", category); // <-- fix here
    if (photo) prod.append("photo", photo);

    fetch("https://backend-hj66.onrender.com/product/create-product", {
      method: "POST",
      headers: {
        authorization: auth.token,
      },
      body: prod,
    })
      .then(res => res.json())
      .then(data => {
        console.log("Product created:", data);
        navigate("/Dashboard/admin/products");
      })
      .catch(err => console.error(err));
  };

  return (
    <Container>
      <Row>
        <Col md={3}><AdminMenu /></Col>
        <Col md={9}>
          <Form onSubmit={addProd} className="my-4 w-50 mx-auto">
            <h2>Create New Product</h2>

            <Form.Select
              className="mb-3"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">--select category--</option>
              {categories.map(c => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </Form.Select>

            <Form.Group className="mb-3" controlId="formGroupName">
              <Form.Control
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formGroupDescription">
              <Form.Control
                type="text"
                placeholder="Enter Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formGroupPrice">
              <Form.Control
                type="text"
                placeholder="Enter Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formGroupQuantity">
              <Form.Control
                type="text"
                placeholder="Enter Quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </Form.Group>

            <Form.Group controlId="formFile" className="mb-3">
              <Form.Label>Upload Product Image</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={(e) => setPhoto(e.target.files[0])}
              />
            </Form.Group>

            <Button type="submit">Submit</Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}

export default CreateProducts;
