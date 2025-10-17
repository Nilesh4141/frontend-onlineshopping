import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { NavLink } from "react-router-dom";
import { MdShoppingCart } from "react-icons/md";
import { useAuth } from "../context/auth";
import Searchinput from "./SearchInput";
import { useCart } from "../context/cart";

function Header() {
  const [auth, setAuth] = useAuth();
  const[cart, setCart] = useCart();

  function handleLogout() {
    localStorage.removeItem("auth");
    setAuth({ user: null, token: "" });
  }

  return (
    <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary">
      <Container>
        {/* Fix: use NavLink for brand */}
        <Navbar.Brand as={NavLink} to="/">
          Online Shopping
        </Navbar.Brand>
        <Searchinput/>

        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto">
            <NavLink to="/" className="nav-link">
              Home
            </NavLink>

            {!auth.user ? (
              <>
                <NavLink to="/Signup" className="nav-link">
                  Signup
                </NavLink>
                <NavLink to="/Signin" className="nav-link">
                  Signin
                </NavLink>
              </>
            ) : (
              <NavDropdown title={auth.user.name} id="collapsible-nav-dropdown">
                <NavLink
                  to={`/Dashboard/${auth.user.role === 1 ? "admin" : "user"}`}
                  className="dropdown-item"
                >
                  Dashboard
                </NavLink>
                <NavLink
                  to="/Signin"
                  className="dropdown-item"
                  onClick={handleLogout}
                >
                  Signout
                </NavLink>
              </NavDropdown>
            )}

            <NavLink to="/Cart" className="nav-link">
              <MdShoppingCart /> <sup>{cart.length}</sup>
            </NavLink>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
