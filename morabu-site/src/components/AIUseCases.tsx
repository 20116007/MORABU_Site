export function AIUseCases() {
  return (
    <section className="ai-use-cases">
      <div className="container">
        <h2>AI Use Cases</h2>
        <p className="subtitle">Track record of AI utilization achievements</p>
        
        <div className="use-cases-grid">
          <div className="use-case-card">
            <div className="card-number">2</div>
            <div className="card-image">
              <div className="placeholder-image">
                <div className="person-working">
                  <div className="computer-screen"></div>
                  <div className="person"></div>
                </div>
              </div>
            </div>
            <h3>Skill Sheet Creation System</h3>
            <p>AI-powered skill generation and automatic Japanese proficiency evaluation system.</p>
          </div>

          <div className="use-case-card">
            <div className="card-number">1</div>
            <div className="card-image">
              <div className="placeholder-image">
                <div className="server-room">
                  <div className="server-rack"></div>
                  <div className="person"></div>
                </div>
              </div>
            </div>
            <h3>Custom LLM Development</h3>
            <p>Building internal LLMs based on company-specific data and information.</p>
          </div>

          <div className="use-case-card">
            <div className="card-number">4</div>
            <div className="card-image">
              <div className="placeholder-image">
                <div className="office-hallway">
                  <div className="person"></div>
                  <div className="person"></div>
                </div>
              </div>
            </div>
            <h3>Attendance Management System</h3>
            <p>Facial recognition-based attendance management and fraud prevention measures.</p>
          </div>

          <div className="use-case-card">
            <div className="card-number">3</div>
            <div className="card-image">
              <div className="placeholder-image">
                <div className="meeting-room">
                  <div className="screen">
                    <div className="ai-logo">AI</div>
                  </div>
                  <div className="people">
                    <div className="person"></div>
                    <div className="person"></div>
                    <div className="person"></div>
                  </div>
                </div>
              </div>
            </div>
            <h3>Corporate Customization</h3>
            <p>Proposals for AI utilization methods tailored to company-specific tasks.</p>
          </div>

          <div className="use-case-card">
            <div className="card-number">3</div>
            <div className="card-image">
              <div className="placeholder-image">
                <div className="control-room">
                  <div className="monitor"></div>
                  <div className="monitor"></div>
                  <div className="person"></div>
                </div>
              </div>
            </div>
            <h3>Authentication System Development</h3>
            <p>Development of an authentication system using facial recognition.</p>
          </div>

          <div className="use-case-card">
            <div className="card-number">5</div>
            <div className="card-image">
              <div className="placeholder-image">
                <div className="server-room">
                  <div className="server-rack"></div>
                  <div className="person"></div>
                </div>
              </div>
            </div>
            <h3>Corporate Custom LLM Development</h3>
            <p>LLM construction based on vast corporate documents and internal utilization.</p>
          </div>
        </div>

        <div className="cta-box">
          <p>Your business can achieve similar results. Why not leverage the technical capabilities of our IIT personnel?</p>
          <button className="consultation-btn" onClick={() => document.querySelector('.inquiry')?.scrollIntoView({ behavior: 'smooth' })}>Contact Us</button>
        </div>
      </div>
    </section>
  )
}
