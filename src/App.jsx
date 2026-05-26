import { useState, useEffect } from 'react';
import React from 'react';
import './App.css';

function App() {
  const [advice, setAdvice] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchAdvice = async () => {
    setLoading(true);
    try {
      // 1. Fetch the data from the API
      const res = await fetch("https://api.adviceslip.com/advice");
      
      // 2. Parse the incoming readable stream into JSON
      const data = await res.json();

      // 3. Update state with the nested slip data
      setAdvice(data.slip);
    } catch (error) {
      console.error("Error fetching advice:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdvice();
  }, []);

  return (
    <>
      <div className="App">
        <div className="container">
          <main className="box">
            <div className="box-head">
              <h4>advice #{advice?.id}</h4>
            </div>
            <div className="box-body">
              {loading ? (
                <div className="loader"></div>
              ) : (
                <h1>“{advice?.advice}”</h1>
              )}
            </div>
            <div className="divider">
              <img src="/pattern-divider-desktop.svg" alt="divider" />
            </div>
            <div className="dice" onClick={fetchAdvice}>
              <img src="/icon-dice.svg" alt="dice" />
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

export default App;