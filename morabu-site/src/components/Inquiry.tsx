export function Inquiry() {
  return (
    <section className="inquiry">
      <div className="container">
        <h2>Inquiry</h2>
        <p className="lead">Please feel free to contact us regarding the use of AI by IIT personnel. We will propose the best solution for your company.</p>
        
        <div className="inquiry-content">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="white" strokeWidth="2"/>
                  <polyline points="22,6 12,13 2,6" stroke="white" strokeWidth="2"/>
                </svg>
              </div>
              <span>world@iitsolutions.com</span>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7293C21.7209 20.9845 21.5573 21.2136 21.3521 21.4019C21.1468 21.5901 20.9046 21.7335 20.6407 21.8227C20.3769 21.9119 20.0974 21.9451 19.82 21.92C16.7428 21.5856 13.787 20.5341 11.19 18.85C8.77382 17.3147 6.72533 15.2662 5.18999 12.85C3.49997 10.2412 2.44824 7.27099 2.11999 4.18C2.095 3.90347 2.12787 3.62476 2.21649 3.36162C2.30512 3.09849 2.44756 2.85669 2.63476 2.65162C2.82196 2.44655 3.0498 2.28271 3.30379 2.17052C3.55777 2.05833 3.83233 2.00026 4.10999 2H7.10999C7.59531 1.99522 8.06622 2.16708 8.43376 2.48353C8.8013 2.79999 9.04207 3.23945 9.10999 3.72C9.23662 4.68007 9.47144 5.62273 9.80999 6.53C9.94454 6.88792 9.97366 7.27691 9.89391 7.65088C9.81415 8.02485 9.62886 8.36811 9.35999 8.64L8.08999 9.91C9.51355 12.4135 11.5865 14.4864 14.09 15.91L15.36 14.64C15.6319 14.3711 15.9751 14.1858 16.3491 14.1061C16.7231 14.0263 17.1121 14.0555 17.47 14.19C18.3773 14.5286 19.3199 14.7634 20.28 14.89C20.7658 14.9585 21.2094 15.2032 21.5265 15.5775C21.8437 15.9518 22.0122 16.4296 22 16.92Z" stroke="white" strokeWidth="2"/>
                </svg>
              </div>
              <span>03-1234-5678</span>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/>
                  <polyline points="12,6 12,12 16,14" stroke="white" strokeWidth="2"/>
                </svg>
              </div>
              <span>Weekdays 9:00 - 18:00</span>
            </div>
          </div>

          <div className="free-consultation">
            <div className="consultation-box">
              <h4>Free consultation available</h4>
              <p>We offer a free consultation. We will tell you about your challenges and solutions that IIT personnel can help you with.</p>
            </div>
          </div>

          <div className="contact-form">
            <form>
              <div className="form-group">
                <label htmlFor="name">Name*</label>
                <input type="text" id="name" name="name" required />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email*</label>
                <input type="email" id="email" name="email" required />
              </div>

              <div className="form-group">
                <label htmlFor="company">Company Name*</label>
                <input type="text" id="company" name="company" required />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Telephone Number*</label>
                <input type="tel" id="phone" name="phone" required />
              </div>

              <div className="form-group">
                <label htmlFor="services">Services you are interested in</label>
                <select id="services" name="services">
                  <option value="">Select a service</option>
                  <option value="consulting">Corporate AI Consulting</option>
                  <option value="training">AI Training Services</option>
                  <option value="both">Both</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="inquiry">Inquiry content*</label>
                <textarea id="inquiry" name="inquiry" rows={4} required></textarea>
              </div>

              <button type="submit" className="submit-btn">Send Inquiry</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
