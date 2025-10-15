export function AISolutions() {
  return (
    <section className="ai-solutions">
      <div className="container">
        <h2>AI Solutions</h2>
        <p className="subtitle">Innovative solutions realized by IIT talent's technical capabilities</p>
        
        <div className="solutions-grid">
          <div className="solution-card">
            <div className="card-header">
              <div className="icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
                  <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
                  <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Corporate AI Consulting</h3>
            </div>
            <div className="card-content">
              <ul>
                <li>DX challenge organization & visualization</li>
                <li>AI tool implementation support</li>
                <li>Prototype development & verification proposals</li>
                <li>Organizing and visualizing DX issues</li>
                <li>AI tool implementation support</li>
                <li>Prototype development and demonstration proposal</li>
              </ul>
              <button className="learn-more">Learn More</button>
            </div>
            <div className="card-image">
              <div className="placeholder-image">
                <div className="meeting-room">
                  <div className="screen">
                    <div className="ai-logo">AI</div>
                    <div className="network"></div>
                  </div>
                  <div className="people">
                    <div className="person"></div>
                    <div className="person"></div>
                    <div className="person"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="solution-card">
            <div className="card-header">
              <div className="icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5V5A2.5 2.5 0 0 1 9.5 7.5H9A2.5 2.5 0 0 1 6.5 5V4.5A2.5 2.5 0 0 1 9.5 2Z" stroke="white" strokeWidth="2"/>
                  <path d="M14.5 2A2.5 2.5 0 0 1 17 4.5V5A2.5 2.5 0 0 1 14.5 7.5H14A2.5 2.5 0 0 1 11.5 5V4.5A2.5 2.5 0 0 1 14.5 2Z" stroke="white" strokeWidth="2"/>
                  <path d="M9.5 9A2.5 2.5 0 0 1 12 11.5V12A2.5 2.5 0 0 1 9.5 14.5H9A2.5 2.5 0 0 1 6.5 12V11.5A2.5 2.5 0 0 1 9.5 9Z" stroke="white" strokeWidth="2"/>
                  <path d="M14.5 9A2.5 2.5 0 0 1 17 11.5V12A2.5 2.5 0 0 1 14.5 14.5H14A2.5 2.5 0 0 1 11.5 12V11.5A2.5 2.5 0 0 1 14.5 9Z" stroke="white" strokeWidth="2"/>
                </svg>
              </div>
              <h3>AI Training Services</h3>
            </div>
            <div className="card-content">
              <ul>
                <li>Not training AI but changing work with AI - hands-on curriculum aligned with practical business challenges</li>
                <li>Hands-on training based on practical issues</li>
                <li>A practical curriculum that transforms the work with AI</li>
                <li>Learning AI literacy for corporate employees</li>
              </ul>
              <button className="learn-more">Learn More</button>
            </div>
            <div className="card-image">
              <div className="placeholder-image">
                <div className="meeting-room">
                  <div className="screen">
                    <div className="ai-logo">AI</div>
                    <div className="network"></div>
                  </div>
                  <div className="people">
                    <div className="person"></div>
                    <div className="person"></div>
                    <div className="person"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="cta-box">
          <p>Why not accelerate your company's use of AI with the technical capabilities of our IIT personnel? Please feel free to contact us first and we will propose the best solution for your problem.</p>
          <button className="consultation-btn" onClick={() => document.querySelector('.inquiry')?.scrollIntoView({ behavior: 'smooth' })}>Inquire for a free consultation</button>
        </div>
      </div>
    </section>
  )
}
