import React from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useSearch } from '../context/search';

function SearchInput() {
  const [values, setValues] = useSearch();
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!values.keyword.trim()) return;

    try {
      const res = await fetch(
        `https://backend-hj66.onrender.com/product/search/${values.keyword}`
      );
      const data = await res.json();

      setValues({ ...values, result: data });
      navigate('/search');
    } catch (error) {
      console.error('Search error:', error);
    }
  };

  return (
    <Form onSubmit={handleSearch} className="d-flex align-items-center justify-content-center my-2">
      <Row className="w-100">
        <Col xs={8} sm={9} md={10}>
          <Form.Control
            type="text"
            placeholder="Search for products..."
            className="bg-white ps-3"
            value={values.keyword}
            onChange={(e) => setValues({ ...values, keyword: e.target.value })}
          />
        </Col>
        <Col xs={4} sm={3} md={2} className="text-center">
          <Button type="submit" variant="secondary" className="w-100">
            Search
          </Button>
        </Col>
      </Row>
    </Form>
  );
}

export default SearchInput;
