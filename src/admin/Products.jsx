import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Card, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import AdminMenu from '../assets/AdminMenu';

function Products() {
  const [prods, setProds] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all products
  const getProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('https://backend-hj66.onrender.com/product/all-products');
      const data = await res.json();
      setProds(data.products || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  // Delete a product
  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this product?');
    if (!confirmDelete) return;

    try {
      const auth = JSON.parse(localStorage.getItem('auth')); // get token if available
      const res = await fetch(`https://backend-hj66.onrender.com/product/delete-product/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: auth?.token || '',
        },
      });

      const result = await res.json();
      if (res.ok) {
        alert(result.message || 'Product deleted successfully!');
        getProducts();
      } else {
        alert(result.error || 'Failed to delete product');
      }
    } catch (err) {
      console.error('Delete error:', err);
      alert('Something went wrong while deleting the product');
    }
  };

  return (
    <div>
      <Container>
        <Row>
          <Col md={3}>
            <AdminMenu />
          </Col>

          <Col md={9}>
            <h1 className="my-4 text-center fw-bold text-danger">Products</h1>

            {/* Loading state */}
            {loading ? (
              <div className="text-center my-5">
                <Spinner animation="border" role="status" />
                <p className="mt-2 text-muted">Loading products...</p>
              </div>
            ) : prods.length === 0 ? (
              <p className="text-center text-muted">No products found.</p>
            ) : (
              <div className="row row-cols-1 row-cols-md-3 g-4">
                {prods.map((p, i) => (
                  <div className="col" key={p._id || i}>
                    <Card
                      className="h-100 shadow-sm border-0 product-card"
                      style={{ transition: 'transform 0.2s ease, box-shadow 0.6s ease' }}
                    >
                      <div className="position-relative">
                        <Card.Img
                          variant="top"
                          src={`https://backend-hj66.onrender.com/product/product-photo/${p._id}`}
                          alt={p.name}
                          className="rounded-top"
                          style={{
                            objectFit: 'cover',
                            height: 'auto',
                            width: '90%',
                            margin: '0 auto',
                            borderRadius: '0.5rem',
                          }}
                        />
                        <span className="badge bg-success position-absolute top-0 end-0 m-2 px-3 py-2">
                          ₹{p.price}
                        </span>
                      </div>

                      <Card.Body className="d-flex flex-column justify-content-between">
                        <div>
                          <Card.Title className="fw-semibold">{p.name}</Card.Title>
                          <Card.Text className="text-muted small">
                            {p.description?.length > 80
                              ? p.description.substring(0, 80) + '...'
                              : p.description || 'No description available.'}
                          </Card.Text>
                        </div>

                        <div className="d-flex justify-content-between mt-3">
                          <Link to={`/Dashboard/admin/update-product/${p.slug}`} className="w-50 me-2">
                            <Button variant="outline-primary" size="lg" className="w-100">
                              <i className="bi bi-pencil-square me-2"></i> Edit
                            </Button>
                          </Link>

                          <Button
                            variant="outline-danger"
                            size="lg"
                            className="w-50"
                            onClick={() => deleteProduct(p._id)}
                          >
                            <i className="bi bi-trash me-2"></i> Delete
                          </Button>
                        </div>
                      </Card.Body>
                    </Card>
                  </div>
                ))}
              </div>
            )}

            {/* Hover effect for cards */}
            <style>
              {`
                .product-card:hover {
                  transform: translateY(-5px);
                  box-shadow: 0 6px 20px rgba(0,0,0,0.1);
                }
              `}
            </style>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Products;
