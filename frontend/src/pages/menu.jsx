import logo from "../assets/resLogo.avif"
import waffles from "../assets/menuImages/buttermilkWaffles.png"
import chickenWings from "../assets/menuImages/chickenWings.png"
import fettuccine from "../assets/menuImages/fettuccine.png"
import penne from "../assets/menuImages/solfjks.png"
import wagyuBurger from "../assets/menuImages/wagyuBurger.png"
import spicyPorkWithRice from "../assets/menuImages/spicyPorkWithRice.png"
import "../css/Home.css"
import { useState } from "react";
import { Link } from "react-router-dom";

export function Menu() {
    const [cartOpen, setCartOpen] = useState(false);
    const [cartItems, setCart] = useState([]);


    const toggleCart = () => setCartOpen(!cartOpen);
    const clearCart = () => setCart([]);
    const addToCart = (name, price) => setCart([...cartItems, { name, price }]);

    const handleMenuToggle = () => {
        const links = document.getElementById("myLinks");
        if (window.innerWidth < 800) {
            links.style.display = links.style.display === "block" ? "none" : "block";
        }
    };
    const total = cartItems.reduce((sum, item) => sum + item.price, 0);
    const menuItems = [
        { name: "Chicken Wings", price: 14, img: chickenWings },
        { name: "Spicy Pork With Rice", price: 18, img: spicyPorkWithRice },
        { name: "Penne Alla Vodka", price: 18, img: penne },
        { name: "Buttermilk Waffles", price: 10, img: waffles },
        { name: "Wagyu Burger", price: 20, img: wagyuBurger },
        { name: "Fettuccine", price: 18, img: fettuccine },
    ];

return (
<div className="background flex-grow min-h-screen bg-cover bg-center bg-fixed p-4">
    <div className="navBar w-full bg-black flex items-center relative p-4">
    <img id="logoID" src={ logo } className="float-lefts h-24" />

    <div className="links hidden md:flex justify-center flex-row gap-6 text-white text-2xl" id="myLinks">
        <a className="hover:bg-green-300 hover:text-black px-3 py-2 rounded"><Link to="/">Home</Link></a>
        <a className="hover:bg-green-300 hover:text-black px-3 py-2 rounded"><Link to="/menu">Menu</Link></a>
        <a className="hover:bg-green-300 hover:text-black px-3 py-2 rounded"><Link to="/about">About</Link></a>
        <a className="hover:bg-green-300 hover:text-black px-3 py-2 rounded"><Link to="/contact">Contact</Link></a>
        <a className="hover:bg-green-300 hover:text-black px-3 py-2 rounded"><Link to="/gallery">Gallery</Link></a>
    </div>

    <button
        id="toggleCartBtn"
        className="cart-btn absolute top-4 right-10 bg-green-300 hover:bg-white text-black font-bold px-4 py-2 rounded-lg transition-transform"
        onClick={toggleCart}
    >
        🛒 Cart ({cartItems.length})
    </button>

    <button className="icon text-white text-4xl ml-4 md:hidden" onClick={handleMenuToggle}>
        <i className="fa fa-bars"></i>
    </button>
    </div>

    {cartOpen && (
    <div id="cartPanel" className="max-w-md mx-auto mt-6 bg-white rounded-xl p-6 shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

        <div id="cart">
        {cartItems.length === 0 ? (
            <p>No items in cart.</p>
        ) : (
            cartItems.map((item, index) => (
            <div key={index} className="cart-item flex justify-between mb-2">
                <span>{item.name}</span>
                <span>${item.price.toFixed(2)}</span>
            </div>
            ))
        )}
        </div>

        <div className="cart-actions text-center mt-4">
        <p id="total" className="text-xl font-semibold mb-2">Total: ${total.toFixed(2)}</p>
        <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded" onClick={clearCart}>
            Clear Cart
        </button>
        </div>
    </div>
    )}

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
    {menuItems.map((item, idx) => (
        <div
        key={idx}
        className="bg-black text-white rounded-xl shadow-lg hover:shadow-2xl transition p-4"
        >
        <img src={item.img} className="rounded-lg mb-4" />
        <h1 className="text-2xl font-bold">{item.name}</h1>
        <h2 className="text-xl mb-4">Price: ${item.price}</h2>
        <button
            className="bg-green-400 hover:bg-green-500 text-black px-4 py-2 rounded-lg"
            onClick={() => addToCart(item.name, item.price)}
        >
            Add to Cart
        </button>
        </div>
    ))}
    </div>

    <div className="footer w-full p-6 bg-gray-600 text-white text-center bottom-0 left-0">
    <h4 className="text-md leading-relaxed">
        189-11 Northern Blvd, Flushing, NY 11358 TEL: (718)-225-1000
        <br />
        Monday-Thursday 11AM-10:30PM Friday-Saturday 11AM-12AM Sunday 11AM-10PM
    </h4>
    </div>
</div>
);
}
