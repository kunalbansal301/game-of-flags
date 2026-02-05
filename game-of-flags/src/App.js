import nations from "./nations";
import "flag-icons/css/flag-icons.min.css";
import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [countries, setCountries] = useState([]);
  const [flagCountry, setFlagCountry] = useState(null);
  const [score, setScore] = useState({ total: 0, correct: 0, incorrect: 0 });
  const [showAnswer, setShowAnswer] = useState(false); 
  const [selected ,setSelected]=useState({});
  const generateRandomNations = () => {
    let ct = [];
    for (let i = 0; i < 4; i++) {
      const r = Math.floor(Math.random() * nations.length);
      ct.push(nations[r]);
    }
    setCountries(ct);

    const idx = Math.floor(Math.random() * 4);
    setFlagCountry(ct[idx]);
  };
  useEffect(() => generateRandomNations(), []);

  const checkAnswer = (country) => {
    setSelected(country)
    if (country.name === flagCountry.name) {
      setScore({ ...score, correct: score.correct+1, total: score.total+1 });
    } else {
      setScore({ ...score, incorrect: score.incorrect+1, total: score.total+1 });
    }
    setShowAnswer(true)
    setTimeout(()=>{
     setShowAnswer(false);
      nextQuestion();
      }, 5000)
  };
  const nextQuestion = () => {
    generateRandomNations();
  };

  return (
    <div className="App">
      <div>
        <h2>Total : {score.total}</h2>
        <h2>Correct: {score.correct}</h2>
        <h2>Incorrect: {score.incorrect}</h2>
      </div>
      {flagCountry && (
        <span
          className={`fi fi-${flagCountry["alpha-2"].toLowerCase()} flag`}
        ></span>
      )}

      <div>
        {countries.map((c, idx) => (
          <button key={idx} onClick={() => checkAnswer(c)}>
            {c.name}
          </button>
        ))}
      </div>
      <div>
      {showAnswer? <h2 className={flagCountry.name===selected.name ? "correct" : "incorrect"} > {flagCountry.name===selected.name ? "Correct!" : "Incorrect!"}</h2> : null}
      </div>
      
    </div>
  );
}

export default App;
