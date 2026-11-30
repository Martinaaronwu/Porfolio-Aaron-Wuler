import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={'wrap ' + styles.fila}>
        <span className="dato gris">AARON WULER / AW-01 / BUENOS AIRES</span>
        <span className="dato gris">Moda, Ecommerce y Software</span>
      </div>
    </footer>
  )
}
