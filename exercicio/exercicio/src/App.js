
import './App.css';
import Header from './components/Header.js';
import Footer from './components/Footer.js';
import Cartao from './components/Cartao.js';

function App() {
  return (
    <div className="App">
    
       <Header/>
       <Cartao
       nome= "Laura Romano"
       prof= "Estudante"
       desc= "Aluna da ETEC, 16 anos, 2º ano do ensino médio"
       foto= "https://img.wattpad.com/c22ecb047ad8f2a8822300d3584d0347429d7648/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f7279496d6167652f6b50685364336631666f705158513d3d2d3935303538393531372e313633333238626238633232313163373430363639353538353438392e6a7067?s=fit&w=720&h=720"
      
       />
       <Footer/>

    </div>
  );
}

export default App;
