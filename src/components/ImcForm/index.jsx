import { useState } from 'react';
import './ImcForm.css';

const ImcForm = ({ onCalculate }) => {
  const [name, setName] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!weight || !height) return;

    onCalculate({
      name,
      weight: parseFloat(weight.replace(',', '.')),
      height: parseFloat(height.replace(',', '.'))
    });
  };

  return (
    <div className="imc-form-container">
      <h1 className="form-title">Calculadora de IMC</h1>
      <form onSubmit={handleSubmit} className="imc-form">
        <div className="input-group">
          <label htmlFor="name" className="input-label">Nome completo</label>
          <input
            id="name"
            type="text"
            placeholder="Ex: Maria Silva"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label htmlFor="weight" className="input-label">Peso (kg)</label>
          <input
            id="weight"
            type="number"
            step="0.1"
            placeholder="Ex: 70.5"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="height" className="input-label">Altura (cm)</label>
          <input
            id="height"
            type="number"
            step="1"
            placeholder="Ex: 172"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="submit-btn">CALCULAR IMC</button>
      </form>
    </div>
  );
};

export default ImcForm;
