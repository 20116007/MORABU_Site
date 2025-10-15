import tajUrl from '../assets/Back_Image.png'

export function Hero() {
  return (
    <div className="hero" style={{ backgroundImage: `url(${tajUrl})` }}>
      <div className="nav">
        <div className="brand">IIT AI Solutions</div>
        <nav>
          <a href="#" onClick={(e) => { e.preventDefault(); document.querySelector('.hero')?.scrollIntoView({ behavior: 'smooth' }); }}>Home</a>
          <a href="#services" onClick={(e) => { e.preventDefault(); document.querySelector('.ai-solutions')?.scrollIntoView({ behavior: 'smooth' }); }}>Services</a>
          <a href="#cases" onClick={(e) => { e.preventDefault(); document.querySelector('.ai-use-cases')?.scrollIntoView({ behavior: 'smooth' }); }}>Cases</a>
          <a href="#about" onClick={(e) => { e.preventDefault(); document.querySelector('.about-iit')?.scrollIntoView({ behavior: 'smooth' }); }}>About IIT Talent</a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('.inquiry')?.scrollIntoView({ behavior: 'smooth' }); }}>Contact</a>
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
          <a className="primary" href="#services" onClick={(e) => { e.preventDefault(); document.querySelector('.ai-solutions')?.scrollIntoView({ behavior: 'smooth' }); }}>View Services</a>
          <a className="secondary" href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('.inquiry')?.scrollIntoView({ behavior: 'smooth' }); }}>Contact Us</a>
        </div>
      </div>
      <div className="stats">
        <div><strong>36</strong> people</div>
        <div><strong>5+</strong> examples</div>
        <div><strong>100%</strong> satisfaction</div>
      </div>
    </div>
  )
}


