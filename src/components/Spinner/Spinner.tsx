import styles from './Spinner.module.css'

//https://tobiasahlin.com/spinkit/

export default function Spinner() {
  return (
    <div className={styles.spinner}>
        <div className={styles.doubleBounce1}></div>
        <div className={styles.doubleBounce2}></div>
    </div>
  )
}
