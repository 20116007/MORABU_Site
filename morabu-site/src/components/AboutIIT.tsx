export function AboutIIT() {
  return (
    <section className="about-iit">
      <div className="container">
        <h2>About IIT Talent</h2>
        <p className="lead">The Indian Institute of Technology (IIT) produces the world's top science students. Talented individuals who passed the difficult entrance exam with only 1.6% acceptance rate support Japanese companies' problem-solving.</p>
        
        <div className="content-grid">
          <div className="talent-features">
            <div className="feature">
              <div className="feature-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12L11 14L15 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/>
                </svg>
              </div>
              <div className="feature-content">
                <h4>The pass rate is only 1.6%</h4>
                <p>One of the most difficult exams in the world.</p>
              </div>
            </div>

            <div className="feature">
              <div className="feature-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/>
                  <path d="M2 12H22" stroke="white" strokeWidth="2"/>
                  <path d="M12 2C15.5 4.5 19 7.5 19 12C19 16.5 15.5 19.5 12 22C8.5 19.5 5 16.5 5 12C5 7.5 8.5 4.5 12 2Z" stroke="white" strokeWidth="2"/>
                </svg>
              </div>
              <div className="feature-content">
                <h4>Global recognition</h4>
                <p>Former CEOs of Google, Intel, and Twitter.</p>
              </div>
            </div>

            <div className="feature">
              <div className="feature-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12L11 14L15 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/>
                </svg>
              </div>
              <div className="feature-content">
                <h4>Innovative technological capabilities</h4>
                <p>Latest methodologies such as AI, machine learning, and blockchain.</p>
              </div>
            </div>
          </div>

          <div className="talent-image">
            <div className="building-image">
              <div className="building">
                <div className="floor"></div>
                <div className="floor"></div>
                <div className="floor"></div>
                <div className="floor"></div>
                <div className="people-inside">
                  <div className="person"></div>
                  <div className="person"></div>
                  <div className="person"></div>
                </div>
              </div>
              <div className="stats-overlay">
                <div className="stat-box">
                  <strong>31 people</strong>
                  <span>working for IIT talent</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
