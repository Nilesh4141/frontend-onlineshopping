import React from 'react'
import ListGroup from 'react-bootstrap/ListGroup'
import { NavLink } from 'react-router-dom'

function AdminMenu() {
  return (
    <div>
         <ListGroup>
            <NavLink className='list-group-items' to='/dashboard/admin/categories'>Catogaries</NavLink>
            <NavLink className='list-group-items' to='/dashboard/admin/createproduct'>Createproduct</NavLink>
            <NavLink className='list-group-items' to='/dashboard/admin/products'>Products</NavLink>
            <NavLink className='list-group-items' to='/dashboard/admin/users'>Users</NavLink>
        </ListGroup>
    </div>
  )
}

export default AdminMenu