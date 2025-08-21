import React, { useState } from 'react';
import './App.css';
import WelcomeCard from './components/WelcomeCard';
import { CORE_CONCEPTS } from './data.js';

function Header () {
  return (
    <header className="App-header">
      <h1>My First React App</h1>
      <p>Learning React Components</p>
    </header>
  );
}

function CoreConcept({ title, description, image }) {//destructured props
  return (
    <li className="concept-item">
      <img src={image} alt={title} className="concept-image" />
      <div className="concept-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </li>
  );
}

function GenRandomInt() {
  const [randomNumber, setRandomNumber] = useState(Math.floor(Math.random() * 100) + 1);
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);

  const generateRandom = () => {
    const newRandom = Math.floor(Math.random() * (max - min + 1)) + parseInt(min);
    setRandomNumber(newRandom);
  };

  return (
    <div className="random-generator">
      <h3>Random Number Generator</h3>
      <div className="random-controls">
        <div className="input-group">
          <label>Min: </label>
          <input 
            type="number" 
            value={min} 
            onChange={(e) => setMin(e.target.value)}
            min="0"
          />
        </div>
        <div className="input-group">
          <label>Max: </label>
          <input 
            type="number" 
            value={max} 
            onChange={(e) => setMax(e.target.value)}
            min="1"
          />
        </div>
      </div>
      <div className="random-result">
        <h2>Random Number: {randomNumber}</h2>
        <button onClick={generateRandom} className="generate-btn">
          Generate New Number
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <Header />
      
      <main>
        <WelcomeCard 
          name="React Learner" 
          message="Welcome to your first custom React component! This component accepts props and displays them dynamically."
        />
        
        <WelcomeCard 
          name="Developer" 
          message="You can reuse this component multiple times with different props. This is the power of React components!"
        />

        <GenRandomInt />

        <div className="concepts-section">
          <h2>React Core Concepts</h2>
          <ul className="concepts-list">
            {CORE_CONCEPTS.map((concept, index) => (
              <CoreConcept
                key={index}
                title={concept.title}
                description={concept.description}
                image={concept.image}
              />
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}

export default App;
