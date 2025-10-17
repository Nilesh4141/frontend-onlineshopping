import React, { useEffect, useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import AdminMenu from '../assets/AdminMenu'

function Users() {
    const [allusers, setAllusers] = useState([])
    useEffect(()=>{
        fetch('https://backend-hj66.onrender.com/auth/all-users').then((res1)=>{
            res1.json().then((res2)=>{
                console.log(res2)
                setAllusers(res2.users)
            })
        })
    })
  return (
    <div>
        <Container>
            <Row>
                <Col md={3}>
                <AdminMenu/>
                </Col>
                <Col md={9}>
                <h2 className='text-center my-4'>All Users</h2>
                <table className='table m-4'>
                    <thead>
                        <tr><th>Name</th><th>Email</th><th>Address</th><th>Phone</th></tr>
                    </thead>
                    <tbody>
                        {
                            allusers.map((u,i)=>{
                                return(
                                    <tr key={i}>
                                        <td>{u.name}</td>
                                        <td>{u.email}</td>
                                        <td>{u.address}</td>
                                        <td>{u.phone}</td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
                </Col>
            </Row>
        </Container>
    </div>
  )
}

export default Users