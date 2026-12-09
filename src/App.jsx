import { useState } from 'react'
import SelectorSala from './Components/SelectorSala/SelectorSala.jsx'
import FormularioIncidencia from './Components/FormularioIncidencia/FormularioIncidencia.jsx'
import './App.css'

const App = () => {
  const [salaSeleccionada, setSalaSeleccionada] = useState(null)

  return (
    <main>
      <h1>Reporte de incidencias en salas de cómputo</h1>

      <SelectorSala
        salaSeleccionada={salaSeleccionada}
        onSeleccionarSala={setSalaSeleccionada}
      />

      <FormularioIncidencia salaSeleccionada={salaSeleccionada} />
    </main>
  )
}

export default App