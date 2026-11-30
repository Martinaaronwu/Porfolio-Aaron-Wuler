import Link from 'next/link'
import styles from './Nav.module.css'

export default function Nav() {
  return (
    <header className={styles.nav}>
      <div className={'wrap ' + styles.barra}>
        <Link className={styles.logo} href="/" aria-label="Aaron Wuler, inicio">
          A<b>/</b>W
        </Link>
        {/* en el celu se esconde, queda solo el boton */}
        <ul className={styles.links}>
          <li>
            <Link href="/#experiencia">Experiencia</Link>
          </li>
          <li>
            <Link href="/#proyectos">Proyectos</Link>
          </li>
          <li>
            <Link href="/#skills">Skills</Link>
          </li>
          <li>
            <Link href="/#ahora">Ahora</Link>
          </li>
        </ul>
        <Link className={'btn ' + styles.boton} href="/#contacto">
          Escribime
        </Link>
      </div>
    </header>
  )
}
