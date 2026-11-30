import Image from 'next/image'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} id="inicio">
      <div className={'wrap ' + styles.grilla}>
        <h1 className={'mega ' + styles.nombre}>
          <span>Aaron</span>
          <span>Wuler</span>
        </h1>

        <div className={styles.texto}>
          <p className={styles.tagline}>
            Diseño ropa y <em>programo las herramientas</em> para hacerlo más rápido.
          </p>

          <div className={styles.tags}>
            <span>Moda</span>
            <span>Ecommerce</span>
            <span>Software</span>
          </div>

          <a className="btn" href="#proyectos">
            Ver proyectos ↓
          </a>

          <p className={styles.estado}>
            <i />
            Ahora: construyendo RAW Design
          </p>
        </div>

        <div className={styles.retrato}>
          <Image className={styles.foto} src="/fotos/aaron.webp" alt="Aaron Wuler" width={800} height={1000} priority />
          <div className={styles.etiqueta}>
            <span className="dato">
              <b>AW-01</b>
            </span>
            <span className="dato">FOUNDER</span>
            <span className="dato">BUENOS AIRES, BELGRANO</span>
            <span className="dato">5° AÑO ORT</span>
          </div>
        </div>
      </div>
    </section>
  )
}
