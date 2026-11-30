import styles from './Contacto.module.css'

export default function Contacto() {
  return (
    <section className={styles.contacto + ' band'} id="contacto">
      <div className="wrap">
        <p className="dato gris">Contacto</p>
        <h2 className={'mega ' + styles.titulo}>
          <a href="mailto:aaronwuler10@gmail.com">Contactame:</a>
        </h2>

        <nav className={styles.redes} aria-label="Redes">
          <a href="mailto:aaronwuler10@gmail.com">
            <span className="dato gris">Email</span>
            {/* el wbr es para que en el celu corte despues del @ y no se salga de la tarjeta */}
            <b>
              aaronwuler10@<wbr />gmail.com
            </b>
          </a>
          <a href="https://www.linkedin.com/in/aaron-wuler-69a7a3415/" target="_blank" rel="noreferrer">
            <span className="dato gris">LinkedIn</span>
            <b>Aaron Wuler</b>
          </a>
          <a href="https://www.instagram.com/aaronwuler/" target="_blank" rel="noreferrer">
            <span className="dato gris">Instagram</span>
            <b>@aaronwuler</b>
          </a>
          <a href="https://github.com/Martinaaronwu" target="_blank" rel="noreferrer">
            <span className="dato gris">GitHub</span>
            <b>@martinaaronwu</b>
          </a>
        </nav>
      </div>
    </section>
  )
}
