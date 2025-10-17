import React from 'react'
import ListGroup from 'react-bootstrap/ListGroup'
import { NavLink } from 'react-router-dom'
function UserMenu() {
  return (
    <div>
        <ListGroup>
            <NavLink className='list-group-items' to='/dashboard/user/profile'>Profile</NavLink>
            <NavLink className='list-group-items' to='/dashboard/user/orders  '>Orders</NavLink>
        </ListGroup>
    </div>
  )
}

export default UserMenu