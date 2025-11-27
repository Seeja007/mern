import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

// ✅ Import images from src folder
import ice2 from '../images/b1.webp';
import brownie from '../images/cho1.jpg';
import bg1 from '../images/siz1.jpg';
import cheese from '../images/wed1.jpg';

const Home = () => {
  return (
    <div
      className="home-section"
      style={{ background: 'linear-gradient(rgba(255,182,193,0.3), rgba(255,182,193,0.3)), #ffe6f0' }}
    >
      {/* Welcome & About Section */}
      <div className="home-description container mt-5 text-center">
        <h1 className="hero-title mb-3">Welcome to Cake Heaven 🎂</h1>
        <p className="section-text mb-4">
          Cake Heaven is your ultimate destination for delightful baked treats crafted with love and passion.
          Nestled in the heart of the city, we specialize in a wide variety of handcrafted cakes perfect for every celebration.
          From rich chocolate truffles to fruity cheesecakes, each creation is made using the finest ingredients.
          Our expert bakers ensure every cake is not only delicious but also a work of art.
          Whether you’re celebrating a birthday, wedding, or any special moment, we have something perfect for you.
          We also offer fully customized cakes to bring your dream design to life.
          Every bite at Cake Heaven is meant to be memorable, moist, and magical.
          We’re dedicated to spreading joy through flavors and frosting.
          Visit us today and experience cake like never before.
          Because at Cake Heaven, every moment deserves a slice of happiness!
        </p>
        <Link to="/custom-cake">
          <button className="hero-btn">✨ Build Your Dream Cake</button>
        </Link>
      </div>

      {/* Carousel Section */}
      <div
        id="cakeCarousel"
        className="carousel slide mt-5 container"
        data-bs-ride="carousel"
        data-bs-interval="2000" // ✅ 2-second interval
      >
        <div className="carousel-inner rounded shadow">
          <div className="carousel-item active">
            <img src={ice2} className="d-block w-100" alt="Delicious Chocolate Cake" />
          </div>
          <div className="carousel-item">
            <img src={brownie} className="d-block w-100" alt="Strawberry Cake" />
          </div>
          <div className="carousel-item">
            <img src={bg1} className="d-block w-100" alt="Fruit Cake" />
          </div>
          <div className="carousel-item">
            <img src={cheese} className="d-block w-100" alt="Wedding Cake" />
          </div>
        </div>

        {/* Controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#cakeCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#cakeCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
};

export default Home;
