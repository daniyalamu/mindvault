import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Home.css";
import backgroundImage from "../assets/Home.png"; // your image

const Home = ({ onStartQuiz }) => {
  return (
    <div className="home-container d-flex flex-column justify-content-end align-items-center">
      <img src={backgroundImage} alt="Background" className="home-bg" />
      <button 
        className="btn btn-lg btn-primary start-btn mb-5 px-5 py-2"
        onClick={onStartQuiz}
      >
        START NOW
      </button>
    </div>
  );
};

export default Home;
