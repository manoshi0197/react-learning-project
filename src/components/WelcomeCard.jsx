import React from 'react';
import './WelcomeCard.css';

function WelcomeCard({ name, message }) {
  return (
    <div className="welcome-card">
      <h2>Welcome, {name}!</h2>
      <p>{message}</p>
      <button className="welcome-button">Get Started</button>
    </div>
  );
}

export default WelcomeCard; 