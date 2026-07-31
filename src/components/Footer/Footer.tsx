export default function Footer() {
  return (
    <footer className="relative z-10 py-12">
      <div className="mx-auto max-w-6xl px-5 md:px-10 lg:px-12">
        <div className="footer-line">
          <span>
            &copy; {new Date().getFullYear()} Andrew Pochman
          </span>
          <span className="footer-status"><i /> Salt Lake City / Online</span>
          <div className="footer-links">
            <a
              href="https://linkedin.com/in/andrewpochman"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/andrewpochman"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="mailto:andrew.pochman@gmail.com"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
