import React, { useEffect } from 'react';
import img5 from '../images/cup.jpg';
import img6 from '../images/fruit2.jpeg';
import img7 from '../images/choco.jpg';
import img8 from '../images/red.jpg';
import img9 from '../images/cheese.jpg';
import img10 from '../images/ice2.jpeg';
import img11 from '../images/chocho.png';
import img12 from '../images/rasamalai.jpeg';
import img14 from '../images/brownie.avif';
import './Orrders.css';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, deleteFromCart } from '../redux/Cartslice'; // ✅ fixed import

const Orders = () => {
  const navigate = useNavigate();

  // ✅ Restrict access to logged-in users
  useEffect(() => {
    const user = localStorage.getItem('user');
    if (!user) {
      navigate('/login'); // Redirect if not logged in
    }
  }, [navigate]);

  const cakes = [
    { id: 6, img: img5, title: 'Cupcakes Box (6 pcs)', price: 250, desc: 'Mixed flavors', quantity: 1 },
    { id: 7, img: img6, title: 'Fruit Cake', price: 480, desc: 'Fresh seasonal fruits', quantity: 1 },
    { id: 8, img: img7, title: 'Choco Truffle', price: 520, desc: 'Dark & rich', quantity: 1 },
    { id: 9, img: img8, title: 'Red Velvet', price: 500, desc: 'Classic and creamy delight.', quantity: 1 },
    { id: 10, img: img9, title: 'Cheesecake', price: 550, desc: 'Soft, rich, and heavenly.', quantity: 1 },
    { id: 11, img: img10, title: 'Ice Cake', price: 800, desc: 'Layers of chocolate & Ice.', quantity: 1 },
    { id: 12, img: img11, title: 'Black Forest', price: 480, desc: 'Layers of chocolate & cherries.', quantity: 1 },
    { id: 13, img: img12, title: 'Rasamalai Cake', price: 370, desc: 'Layers of rasamalai.', quantity: 1 },
    { id: 14, img: img14, title: 'Brownies', price: 550, desc: 'Fudgy chocolate brownies', quantity: 1 },
  ];

  const cartitems = useSelector((state) => state.cart.cartitems);
  const dispatch = useDispatch();

  const addCart = (item) => {
    dispatch(addToCart(item)); // ✅ updated
  };

  const deleteCart = (item) => {
    dispatch(deleteFromCart(item));
  };

  return (
    <div className="orders-section">
      <h2>Order Your Cakes</h2>
      <div className="orders-grid">
        {cakes.map((cake) => (
          <div className="order-card" key={cake.id}>
            <img src={cake.img} alt={cake.title} />
            <h5>{cake.title}</h5>
            <p>₹{cake.price} - {cake.desc}</p>
            {cartitems.find((reduxdata) => reduxdata.id === cake.id) ? (
              <button
                className="btn btn-danger cartbutton"
                onClick={() => deleteCart(cake)}
              >
                Remove From Cart
              </button>
            ) : (
              <button
                className="btn btn-success cartbutton"
                onClick={() => addCart(cake)}
              >
                Add To Cart
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
