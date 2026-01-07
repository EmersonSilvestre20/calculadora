import Button from "./components/Button"
import Calculator from "./components/Calculator"
import Card from "./components/Card"
import Operationhistory from "./components/Operationhistory"
import Texto from "./components/Texto"
import CalculatorDisplay from "./components/CalculatorDisplay"


function App() {
  return (
    <main className={`
      py-28 px-4 sm:px-10
      flex flex-col sm:flex-row gap-2 
      items-center sm:items-stretch

    `}>
      <Calculator />
      <Operationhistory />
    </main>
  )
}

export default App