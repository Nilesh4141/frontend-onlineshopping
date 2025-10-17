import React from 'react'
import UserMenu from '../assets/UserMenu'

function Order() {
  return (
    <div>
      <Container>
        <Row>
          <Col md={3}>
          <UserMenu/>
          </Col>
          <Col md={9}>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Order