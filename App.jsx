//1° Parte Import 
//2° Parte Função 
//3° Parte Export
import Ola from './componentes/Alo.jsx'
import Card from './componentes/Card.jsx'

function App() {
  return (
    <>
      <h1>Madeira Molhada</h1>
      <p>Somente a dor coletiva gera união</p>
    <Ola ferramenta1= "Diálogo" ferramenta2 = "Mão amiga"/>
    <Ola ferramenta1 = "disciplina" ferramenta2 = "motivação"/>
    <Ola ferramenta1 = "Respeito" ferramenta2 = "Madeira molhada"/>
    <Card propschildren={"Somente a dor coletiva gera união"}/>
    </>
  )
}

export default App
