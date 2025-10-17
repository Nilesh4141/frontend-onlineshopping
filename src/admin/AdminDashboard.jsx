import React from 'react'
import { useAuth } from "../context/auth";
import Card from "react-bootstrap/Card";
import { Container, Row, Col } from "react-bootstrap";
import AdminMenu from '../assets/AdminMenu';

function AdminDashboard() {
 const [auth] = useAuth()
  return (
    <div>
      <Container>
        <Row>
          <Col md={3}>
            < AdminMenu />
          </Col>
          <Col md={9}>
            <Card className='m-5 w-50'>
              <Card.Body>
                <h4>Admin name: {auth.user.name}</h4>
                <h4>Email Address: {auth.user.email}</h4>
                <h4> Address: {auth.user.address}</h4>
                <h4> Phone Number: {auth.user.phone}</h4>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default AdminDashboard