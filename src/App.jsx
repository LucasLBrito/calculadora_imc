import { useState } from 'react';
import ImcForm from './components/ImcForm';
import ImcResult from './components/ImcResult';
import './App.css';

function App() {
  const [imcData, setImcData] = useState(null);

  const handleCalculate = (data) => {
    const { weight, height } = data;
    const heightInMeters = height / 100;
    const imcValue = weight / (heightInMeters * heightInMeters);
    
    setImcData({
      value: imcValue,
      name: data.name
    });
  };

  return (
    <div className="app-container">
      <div className="left-panel">
        <ImcForm onCalculate={handleCalculate} />
      </div>
      <div className="right-panel">
        <ImcResult data={imcData} />
      </div>
    </div>
  );
}

export default App;
