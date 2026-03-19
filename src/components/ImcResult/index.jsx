import './ImcResult.css';

const classifications = [
  { id: 'abaixo', label: 'Abaixo do peso',  min: 0, max: 18.5, color: '#93c5fd' },
  { id: 'ideal', label: 'Ideal', min: 18.5, max: 24.9, color: '#86efac' },
  { id: 'sobrepeso', label: 'Sobrepeso', min: 25.0, max: 29.9, color: '#fde047' },
  { id: 'obesidade', label: 'Obesidade', min: 30.0, max: Infinity, color: '#fca5a5' }
];

const ImcResult = ({ data }) => {
  // Se não houver dados, o app pode renderizar uma mensagem ou apenas não exibir
  // Mas como a imagem mostra algo visível ou pelo menos reservado
  // O componente pode não existir ou ficar "escondido". Para ficar bom no layout, 
  // vamos esconder apenas os dados se null, ou não renderizar:
  if (!data) return null;

  const { value } = data;
  const imcValue = value.toFixed(1);

  let currentClass = classifications[0];
  if (value >= 18.5 && value <= 24.9) currentClass = classifications[1];
  else if (value >= 25.0 && value <= 29.9) currentClass = classifications[2];
  else if (value >= 30.0) currentClass = classifications[3];

  const getRecommendation = (id) => {
    switch (id) {
      case 'abaixo': return 'Você está abaixo do peso ideal. Procure orientação nutricional para ganhar peso de forma saudável.';
      case 'ideal': return 'Continue com sua rotina saudável e mantenha o equilíbrio. Excelente trabalho!';
      case 'sobrepeso': return 'Você está acima do peso ideal. Considere praticar mais exercícios físicos e ter uma alimentação balanceada.';
      case 'obesidade': return 'Sua saúde pode estar em risco. É altamente recomendável buscar acompanhamento médico e nutricional.';
      default: return '';
    }
  };

  return (
    <div className="imc-result-container">
      <h2 className="result-title">Resultado do IMC</h2>
      <div className="result-value" style={{ color: '#2563eb' }}>
        {imcValue}
      </div>
      <div className="result-class">
        Seu IMC é <strong>{currentClass.label}</strong>
      </div>

      <div className="bar-chart">
        <div className="bar-segments">
          {classifications.map((c) => (
            <div
              key={c.id}
              className="bar-segment"
              style={{ backgroundColor: c.color }}
            >
              {currentClass.id === c.id && <div className="bar-indicator"></div>}
            </div>
          ))}
        </div>
        <div className="bar-labels">
          {classifications.map((c) => (
            <div key={c.id} className="bar-label">
              {c.label}
            </div>
          ))}
        </div>
      </div>

      <div className="recommendation">
        Recomendação: {getRecommendation(currentClass.id)}
      </div>
    </div>
  );
};

export default ImcResult;
