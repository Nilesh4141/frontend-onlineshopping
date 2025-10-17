import React from 'react';
import { useCart } from '../context/cart';
import { useAuth } from '../context/auth';
import Container from 'react-bootstrap/esm/Container';
import Button from 'react-bootstrap/esm/Button';
import { FaRupeeSign } from 'react-icons/fa';

function CartItems() {
  const [cart, setCart] = useCart();
  const [auth] = useAuth();

  const getTotal = () => cart.reduce((total, item) => total + item.price, 0);

  const removeCartItem = (cid) => {
    const myCart = cart.filter(item => item._id !== cid);
    setCart(myCart);
    localStorage.setItem("cart", JSON.stringify(myCart));
  }

  return (
    <div>
      <Container className="text-center mt-4">
        <h2>{`Hello!!! ${auth?.token ? auth.user.name : ''}`}</h2>
        <h4>
          {auth?.token
            ? `You have ${cart.length} product${cart.length > 1 ? 's' : ''} in your cart`
            : 'Please login to check your cart'}
        </h4>

        {auth?.token && cart?.length > 0 && (
          <table className="table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Product Name</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((c) => (
                <tr key={c._id}>
                  <td>
                    <img
                      src={`https://backend-hj66.onrender.com/product/product-photo/${c._id}`}
                      height={80}
                      width={80}
                      alt={c.name}
                    />
                  </td>
                  <td>{c.name}</td>
                  <td><FaRupeeSign /> {c.price}</td>
                  <td>
                    <Button
                      variant="danger"
                      onClick={() => removeCartItem(c._id)}
                    >
                      Remove
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={2}>Total Price:</td>
                <td colSpan={2}><FaRupeeSign /> {getTotal()}</td>
              </tr>
            </tfoot>
          </table>
        )}
      </Container>
    </div>
  );
}

export default CartItems;
