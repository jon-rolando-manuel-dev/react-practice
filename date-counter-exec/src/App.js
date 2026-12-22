import { useState } from "react";

function App() {
  const [step, setStep] = useState(0);
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <Step step={step} setStep={setStep} />
      <Counter count={count} setCount={setCount} step={step} />
      <DateCounter count={count} />
    </div>
  );
}

function Step({ step, setStep }) {
  function handleIncrement() {
    setStep(step + 1);
  }

  function handleDecrement() {
    if (step > 0) setStep(step - 1);
  }

  return (
    <div>
      <button onClick={handleDecrement}>-</button>
      <span>Step: {step}</span>
      <button onClick={handleIncrement}>+</button>
    </div>
  );
}

function Counter({ count, setCount, step }) {
  function handleIncrement() {
    setCount(count + (step > 1 ? step : 1));
  }

  function handleDecrement() {
    if (count > 0) setCount(count - (step > 1 ? step : 1));
  }

  return (
    <div>
      <button onClick={handleDecrement}>-</button>
      <span>Count: {count}</span>
      <button onClick={handleIncrement}>+</button>
    </div>
  );
}

function DateCounter({ count }) {
  const today = new Date();
  const futureDate = new Date(today);
  futureDate.setDate(today.getDate() + count);

  return (
    <div>
      <p>
        {count} days from today is {futureDate.toDateString()}
      </p>
    </div>
  );
}

export default App;
