export function CorporateResults() {
  return (
    <section className="corporate-results">
      <div className="container">
        <h2>Corporate Implementation Results</h2>
        <p className="subtitle">36 IIT talents are actively working in major companies</p>
        
        <div className="results-grid">
          <div className="result-card">
            <div className="card-number">1</div>
            <div className="card-image">
              <div className="placeholder-image">
                <div className="factory-setting">
                  <div className="equipment"></div>
                  <div className="person"></div>
                  <div className="person"></div>
                </div>
              </div>
            </div>
            <h3>System company of a major heavy industry manufacturer [Hyogo]</h3>
            <p>Embedded system development support. Complex hardware, system development, development support, design support.</p>
          </div>

          <div className="result-card">
            <div className="card-number">2</div>
            <div className="card-image">
              <div className="placeholder-image">
                <div className="warehouse-setting">
                  <div className="logistics-equipment"></div>
                  <div className="person"></div>
                </div>
              </div>
            </div>
            <h3>Comprehensive manufacturer of logistics equipment and systems [Hyogo]</h3>
            <p>Logistics AI with overseas bases. AI camera for prevention of future failures (prototype) and development support.</p>
          </div>

          <div className="result-card">
            <div className="card-number">3</div>
            <div className="card-image">
              <div className="placeholder-image">
                <div className="control-room">
                  <div className="monitor"></div>
                  <div className="monitor"></div>
                  <div className="person"></div>
                  <div className="person"></div>
                </div>
              </div>
            </div>
            <h3>Mitsubishi Electric Group software engineering company [Hyogo]</h3>
            <p>LLM Construction Project. Research and development of LLM construction project. Utilizing the latest LLM, research, and development.</p>
          </div>

          <div className="result-card">
            <div className="card-number">4</div>
            <div className="card-image">
              <div className="placeholder-image">
                <div className="factory-setting">
                  <div className="equipment"></div>
                  <div className="screen">
                    <div className="graph"></div>
                  </div>
                  <div className="person"></div>
                </div>
              </div>
            </div>
            <h3>A leading tray container company [Tokyo]</h3>
            <p>AI-based development. Development support for AI-based demand forecasting and crack diagnosis of railway fasteners.</p>
          </div>
        </div>

        <div className="cta-box gradient">
          <p>IIT talent will accelerate the growth of your company. Why not gain a competitive advantage with the world's most advanced technology and innovative ideas?</p>
          <button className="consultation-btn white" onClick={() => document.querySelector('.inquiry')?.scrollIntoView({ behavior: 'smooth' })}>Consultation</button>
        </div>
      </div>
    </section>
  )
}
