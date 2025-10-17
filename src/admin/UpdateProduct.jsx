import React, { useState, useEffect } from "react";
import { useAuth } from "../context/auth";
import { useNavigate, useParams } from "react-router-dom";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import AdminMenu from "../assets/AdminMenu";

function UpdateProduct() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [photo, setPhoto] = useState(null);
  const [currentPhoto, setCurrentPhoto] = useState(""); 
  const [id, setId] = useState(null);

  const [auth] = useAuth();
  const navigate = useNavigate();
  const params = useParams();

  // 1️⃣ Fetch all categories
  const getCategories = async () => {
    try {
      fetch("https://backend-hj66.onrender.com/category/all-categories").then((res1) => {
      res1.json().then((res2) => {
        console.log(res2)
        setCategories(res2.catagories)
      })
    })
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  // 2️⃣ Fetch single product AFTER categories are loaded
  const getSingleProduct = async () => {
    try {
      const res = await fetch(
        `https://backend-hj66.onrender.com/product/single-product/${params.slug}`
      );
      if (!res.ok) throw new Error("Failed to fetch product");
      const data = await res.json();
      const prod = data.product;

      setId(prod._id);
      setName(prod.name);
      setDescription(prod.description);
      setPrice(prod.price);
      setQuantity(prod.quantity);
      setCategory(prod.category?._id?.toString() || "");
      setCurrentPhoto(
        `https://backend-hj66.onrender.com/product/product-photo/${prod._id}`
      );
    } catch (err) {
      console.error("Error fetching product:", err);
    }
  };

  // 3️⃣ Load categories first, then product
  useEffect(() => {
    const fetchData = async () => {
      await getCategories();
      await getSingleProduct();
    };
    fetchData();
  }, []);

  // 4️⃣ Handle product update
  const editProduct = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("quantity", quantity);
      formData.append("price", price);
      formData.append("category", category);
      if (photo) formData.append("photo", photo);

      const res = await fetch(
        `https://backend-hj66.onrender.com/product/update-product/${id}`,
        {
          method: "PUT",
          headers: {
            authorization: auth.token,
          },
          body: formData,
        }
      );

      const data = await res.json();
      console.log("Product updated:", data);
      navigate("/Dashboard/admin/products");
    } catch (err) {
      console.error("Error updating product:", err);
    }
  };

  return (
    <Container>
      <Row>
        <Col md={3}>
          <AdminMenu />
        </Col>
        <Col md={9}>
          <Form
            onSubmit={editProduct}
            className="my-4 w-50 mx-auto d-block text-center"
          >
            <h4 className="my-3">Update Product</h4>

            {/* Category select */}
            <Form.Select
              aria-label="Category select"
              className="mb-3"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">--select category--</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id.toString()}>
                  {c.name}
                </option>
              ))}
            </Form.Select>

            {/* Name */}
            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Form.Group>

            {/* Description */}
            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Enter Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </Form.Group>

            {/* Price */}
            <Form.Group className="mb-3">
              <Form.Control
                type="number"
                placeholder="Enter Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </Form.Group>

            {/* Quantity */}
            <Form.Group className="mb-3">
              <Form.Control
                type="number"
                placeholder="Enter Quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </Form.Group>

            {/* Current product photo */}
            {currentPhoto && !photo && (
              <img
                src={currentPhoto}
                alt="Current Product"
                height="150"
                className="mb-3"
              />
            )}

            {/* New photo preview */}
            {photo && (
              <img
                src={URL.createObjectURL(photo)}
                alt="New Product"
                height="150"
                className="mb-3"
              />
            )}

            {/* File input */}
            <Form.Group controlId="formFile" className="mb-3">
              <Form.Control
                type="file"
                name="photo"
                accept="image/*"
                onChange={(e) => setPhoto(e.target.files[0])}
              />
            </Form.Group>

            <Button type="submit" variant="primary">
              Update Product
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}

export default UpdateProduct;
