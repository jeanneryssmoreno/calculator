import Calculator from './components/Calculator/Calculator';
import './index.css';

// App es el punto de entrada — simplemente renderiza la calculadora
const App = () => {
  return (
    <main className="app">
      <Calculator />
    </main>
  );
}

export default App;
