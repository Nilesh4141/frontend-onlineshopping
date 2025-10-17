import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Spinner } from 'react-bootstrap';
import { FaRupeeSign } from "react-icons/fa";
import { useCart } from '../context/cart';

function Home() {
  const [categories, setCategories] = useState([]);
  const [prods, setProds] = useState([]);
  const [checked, setChecked] = useState([]);
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useCart();

  // ✅ Fetch categories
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

  // ✅ Fetch all products
  const getProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://backend-hj66.onrender.com/product/all-products");
      const data = await res.json();
      setProds(data.products || []);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch filtered products
  const filterProduct = async () => {
    try {
      const res = await fetch("https://backend-hj66.onrender.com/product/filter-products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ checked }),
      });
      const data = await res.json();
      setProds(data.products || []);
    } catch (err) {
      console.error("Error filtering products:", err);
    }
  };

  // ✅ Handle category selection
  const handleFilter = (checkedValue, id) => {
    let updated = [...checked];
    if (checkedValue) updated.push(id);
    else updated = updated.filter((c) => c !== id);
    setChecked(updated);
  };

  // ✅ Effects
  useEffect(() => {
    getCategories();
    getProducts();
  }, []);

  useEffect(() => {
    if (checked.length > 0) filterProduct();
    else getProducts(); // reload all products when filter cleared
  }, [checked]);

  // ✅ Add to Cart handler
  const handleAddToCart = (product) => {
    const updatedCart = [...cart, product];
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  return (
    <div className="home-page py-4">
      <Container>
        <Row>
          {/* Sidebar Filters */}
          <Col md={3} className="mb-4">
            <h4 className="my-4 text-center fw-bold text-secondary">Filter by Category</h4>
            {categories.map((c) => (
              <Form.Check
                key={c._id}
                type="checkbox"
                label={c.name}
                className="mt-3 fs-5"
                onChange={(e) => handleFilter(e.target.checked, c._id)}
              />
            ))}

            <Button
              variant="outline-secondary"
              className="mt-5 w-100"
              onClick={() => {
                setChecked([]);
                getProducts();
              }}
            >
              Clear Filters
            </Button>
          </Col>

          {/* Product List */}
          <Col md={9}>
            <h2 className="text-center my-4 fw-bold">All Products</h2>

            {loading ? (
              <div className="text-center my-5">
                <Spinner animation="border" role="status" />
                <p className="mt-2 text-muted">Loading products...</p>
              </div>
            ) : prods.length === 0 ? (
              <p className="text-center text-muted">No products found.</p>
            ) : (
              <div className="row row-cols-1 row-cols-md-3 g-4 justify-content-center">
                {prods.map((p) => (
                  <div key={p._id} className="col d-flex justify-content-center">
                    <Card
                      style={{ width: '18rem', minHeight: '350px' }}
                      className="shadow-sm border-0 text-center"
                    >
                      <Card.Img
                        variant="top"
                        src={`https://backend-hj66.onrender.com/product/product-photo/${p._id}`}
                        alt={p.name}
                        className="h-50 w-75 mx-auto mt-3 rounded"
                        style={{ objectFit: 'cover' }}
                      />
                      <Card.Body>
                        <Card.Title>{p.name}</Card.Title>
                        <Card.Text className="text-muted small">
                          {p.description?.length > 60
                            ? p.description.substring(0, 60) + "..."
                            : p.description}
                        </Card.Text>
                        <h5 className="fw-semibold">
                          <FaRupeeSign className="me-1" />
                          {p.price}
                        </h5>
                        <Button
                          variant="primary"
                          className="mt-2 w-100"
                          onClick={() => handleAddToCart(p)}
                        >
                          Add to Cart
                        </Button>
                      </Card.Body>
                    </Card>
                  </div>
                ))}
              </div>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Home;
