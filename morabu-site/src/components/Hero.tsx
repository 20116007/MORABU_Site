import tajUrl from '../assets/tajmahal.png'

export function Hero() {
  return (
    <div className="hero">
      <div className="nav">
        <div className="brand">IIT AI Solutions</div>
        <nav>
          <a href="#">Home</a>
          <a href="#services">Services</a>
          <a href="#cases">Cases</a>
          <a href="#about">About IIT Talent</a>
          <a href="#contact">Contact</a>
          <button className="pill">Japanese</button>
        </nav>
      </div>
      <div className="hero-content">
        <h1>
          <span>Bridge Between</span>
          <br />
          <span>India and Japan</span>
        </h1>
        <p className="subtitle">AI Solutions by IIT Talent</p>
        <p className="lead">
          Talented graduates from the world's top Indian Institute of Technology (IIT)
          support corporate DX with cutting‑edge AI technology.
        </p>
        <div className="cta">
          <a className="primary" href="#services">View Services</a>
          <a className="secondary" href="#contact">Contact Us</a>
        </div>
      </div>
      <img className="taj" src={tajUrl} alt="Taj Mahal" />
      <div className="stats">
        <div><strong>36</strong> people</div>
        <div><strong>5+</strong> examples</div>
        <div><strong>100%</strong> satisfaction</div>
      </div>
    </div>
  )
}


