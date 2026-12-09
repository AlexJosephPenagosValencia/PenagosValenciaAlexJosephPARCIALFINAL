import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../../firebase.js'
import './SelectorSala.css'

const SelectorSala = ({ salaSeleccionada, onSeleccionarSala }) => {
  const [salas, setSalas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const consultarSalas = async () => {
      try {
        const resultado = await getDocs(collection(db, 'salas_computo'))

        const lista = resultado.docs.map((documento) => ({
          ...documento.data(),
          id: documento.id,
        }))

        setSalas(lista)
      } catch (error) {
        console.error(error)
        setError('No se pudieron cargar las salas.')
      } finally {
        setCargando(false)
      }
    }

    consultarSalas()
  }, [])

  return (
    <fieldset className="panel">
      <legend>1. Selecciona una sala</legend>

      {cargando && <p>Cargando salas...</p>}
      {error && <p role="alert">{error}</p>}
      {!cargando && !error && salas.length === 0 && (
        <p>No hay salas registradas.</p>
      )}

      <div className="salas">
        {salas.map((sala) => (
          <label key={sala.id} className="tarjeta">
            <input
              type="radio"
              name="sala"
              value={sala.id}
              checked={salaSeleccionada?.id === sala.id}
              onChange={() => onSeleccionarSala(sala)}
            />
            <span>
              <strong>{sala.nombreSala}</strong>
              <span>{sala.bloque}</span>
              <span>Equipos activos: {sala.equiposActivos}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default SelectorSala