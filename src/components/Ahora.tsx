import styles from './Ahora.module.css'

export default function Ahora() {
  return (
    <section className="band" id="ahora">
      <div className="wrap">
        <h2 className="h2">
          Lo que estoy
          <br />
          construyendo ahora
        </h2>
        <div className={styles.lista}>
          <div className={styles.fila}>
            <span className={styles.chip + ' ' + styles.activo}>EN CURSO</span>
            <h3 className="h3">RAW Design</h3>
            <p>Pasar de la validación (80% lo usaría) a un producto que diseñadores usen todos los días.</p>
          </div>
          <div className={styles.fila}>
            <span className={styles.chip}>PRÓXIMO</span>
            <h3 className="h3">Ecommerce</h3>
            <p>Arrancar mi propio ecommerce de ropa.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
