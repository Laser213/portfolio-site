import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <span className={styles.copy}>
            &copy; {new Date().getFullYear()} Andrew Pochman
          </span>
          <div className={styles.links}>
            <a
              href="https://linkedin.com/in/andrewpochman"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/andrewpochman"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              GitHub
            </a>
            <a href="mailto:andrew.pochman@gmail.com" className={styles.link}>
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
