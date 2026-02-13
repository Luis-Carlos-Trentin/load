# 🌀 Load Component

Um componente de **Loading Modal** moderno, desenvolvido em **React** e **CSS3**, com efeitos de Glassmorphism e animação de digitação (Typewriter) em estilo terminal/monospace.

## ✨ Funcionalidades

* **Glassmorphism:** Fundo com desfoque (`backdrop-filter`) para manter o foco no carregamento.
* **Animação Pulsação:** O loader possui um efeito de escala suave que simula respiração.
* **Efeito Typewriter:** Texto dinâmico com animação de digitação automática.
* **Responsivo:** Utiliza `dvh` (Dynamic Viewport Height) para garantir cobertura total em navegadores mobile.

## 🚀 Como usar

### 1. Importação
Importe o componente e passe o texto desejado via `props`.

```javascript
import Load from './components/Load';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div>
      {loading && <Load texto="Carregando..." />}
    </div>
  );
}
