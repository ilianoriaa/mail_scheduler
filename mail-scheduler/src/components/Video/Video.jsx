import './Video.css'

export default function HowToUse() {
  return (
    <section className="htu" id="guide">

      <h2 className="htu-title">How to use / Guide</h2>

      <div className="htu-body">
        <div className="htu-video-wrapper">
          <div className="htu-video-placeholder">
            <svg className="htu-play-icon" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
              <polygon points="10,8 16,12 10,16" fill="currentColor"/>
            </svg>
            <span>Video preview</span>
          </div>
        </div>
      </div>

    </section>
  )
}