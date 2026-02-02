import { useState } from 'react';
import './App.css';
import Counter from './components/Counter';
import Button from './components/Button';

function App() {
  const [count, setCount] = useState<number>(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => Math.max(0, prev - 1)); // prevents negative numbers

  return (
    <div className="counter-container">
      <Counter count={count} />

      <div className="counter-buttons">
        <Button text="Increment" onClick={increment} />
        <Button text="Decrement" onClick={decrement} disabled={count === 0} />
      </div>
    </div>
  );
}

export default App;
