import React from 'react';
import { useSearch } from '../context/search';
import Col from 'react-bootstrap/esm/Col';
import Container from 'react-bootstrap/esm/Container';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { FaRupeeSign } from 'react-icons/fa';
import { useCart } from '../context/cart';

function Search() {
  const [values] = useSearch();
  const [cart, setCart] = useCart();

  return (
    <div>
      <Container className="text-center mt-4">
        <h2>Search Results</h2>

        <h4>
          {values?.result?.length < 1
            ? 'No Products Found'
            : `Total ${values.result.length} products found`}
        </h4>

        <div className="row row-cols-1 row-cols-md-4 gap-4 mt-5">
          {values?.result?.map((p) => (
            <Col key={p._id}>
              <Card
                style={{ width: '18rem' }}
                className="text-center shadow border-0 h-100"
              >
                <Card.Img
                  variant="top"
                  src={`https://backend-hj66.onrender.com/product/product-photo/${p._id}`}
                  className="h-50 w-50 mx-auto d-block"
                  alt={p.name}
                />
                <Card.Body>
                  <Card.Title>{p.name}</Card.Title>
                  <Card.Text>
                    <h6>{p.description}</h6>
                    <h5>
                      <FaRupeeSign /> {p.price}
                    </h5>
                  </Card.Text>
                  <Button
                    variant="primary"
                    onClick={() => {
                      const updatedCart = [...cart, p];
                      setCart(updatedCart);
                      localStorage.setItem('cart', JSON.stringify(updatedCart));
                    }}
                  >
                    Add To Cart
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default Search;
