import { useState } from 'react'
import { addDoc, collection } from 'firebase/firestore'
import { db } from '../../firebase.js'
import './FormularioIncidencia.css'

const FormularioIncidencia = ({ salaSeleccionada }) => {
  const [guardando, setGuardando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')

  const guardarReporte = async (evento) => {
    evento.preventDefault()
    setMensaje('')
    setError('')

    if (!salaSeleccionada || guardando) return

    const formulario = evento.currentTarget
    const datos = new FormData(formulario)
    const numeroEquipo = datos.get('numeroEquipo').trim()
    const descripciónFalla = datos.get('descripcionFalla').trim()
    const reportador = datos.get('reportador').trim()
    const prioridad = datos.get('prioridad')

    if (!numeroEquipo || !descripciónFalla || !reportador) {
      setError('Completa el número de equipo, la descripción y tu nombre.')
      return
    }

    setGuardando(true)

    try {
      const reporte = await addDoc(collection(db, 'reportes_fallas'), {
        sala: salaSeleccionada.nombreSala,
        numeroEquipo,
        descripciónFalla,
        reportador,
        prioridad,
      })

      formulario.reset()
      setMensaje(`Reporte guardado. Código: ${reporte.id}`)
    } catch (error) {
      console.error(error)
      setError('No se pudo guardar el reporte. Intenta nuevamente.')
    } finally {
      setGuardando(false)
    }
  }

  return (
    <form onSubmit={guardarReporte}>
      <fieldset className="panel campos" disabled={guardando}>
        <legend>2. Describe la incidencia</legend>

        <p>
          Sala seleccionada: <strong>{salaSeleccionada?.nombreSala ?? 'Ninguna'}</strong>
        </p>

        <label>
          Número de equipo
          <input name="numeroEquipo" type="text" placeholder="PC-12" required />
        </label>

        <label>
          Prioridad
          <select name="prioridad" defaultValue="" required>
            <option value="" disabled>Selecciona una prioridad</option>
            <option value="Baja">Baja</option>
            <option value="Media">Media</option>
            <option value="Alta">Alta</option>
          </select>
        </label>

        <label>
          Descripción de la falla
          <textarea name="descripcionFalla" rows={3} required />
        </label>

        <label>
          Nombre de quien reporta
          <input name="reportador" type="text" required />
        </label>

        <button type="submit" disabled={!salaSeleccionada || guardando}>
          {guardando ? 'Guardando...' : 'Enviar reporte'}
        </button>

        {mensaje && <p role="status">{mensaje}</p>}
        {error && <p role="alert">{error}</p>}
      </fieldset>
    </form>
  )
}

export default FormularioIncidencia