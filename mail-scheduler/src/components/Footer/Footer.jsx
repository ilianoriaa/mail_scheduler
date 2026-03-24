import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer-logo">MAIL SCHEDULER</span>
      <span className="footer-copy">© {new Date().getFullYear()} Mail Scheduler. </span>
    </footer>
  )
}