export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-left">
            <div className="brand">IIT AI Solutions</div>
            <p>We support companies in their digital transformation efforts with cutting-edge AI technology, developed by talented people from the Indian Institutes of Technology (IIT).</p>
            <div className="social-icons">
              <div className="social-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M18 2H15C13.6739 2 12.4021 2.52678 11.4645 3.46447C10.5268 4.40215 10 5.67392 10 7V10H7V14H10V22H14V14H17L18 10H14V7C14 6.73478 14.1054 6.48043 14.2929 6.29289C14.4804 6.10536 14.7348 6 15 6H18V2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="social-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M23 3A10.9 10.9 0 0 1 12 5C3.38 5 0 8.38 0 12C0 15.62 3.38 19 12 19C19.38 19 23 15.62 23 12A10.9 10.9 0 0 1 23 3Z" stroke="white" strokeWidth="2"/>
                </svg>
              </div>
              <div className="social-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M16 8A6 6 0 0 1 22 14V16H20V14A4 4 0 0 0 16 10A4 4 0 0 0 12 14V16H10V14A6 6 0 0 1 16 8Z" stroke="white" strokeWidth="2"/>
                  <rect x="2" y="6" width="4" height="4" stroke="white" strokeWidth="2"/>
                  <rect x="18" y="6" width="4" height="4" stroke="white" strokeWidth="2"/>
                </svg>
              </div>
            </div>
          </div>

          <div className="footer-right">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M4 4H20C21.1 4 22 4.9 22 6V18C21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="white" strokeWidth="2"/>
                    <polyline points="22,6 12,13 2,6" stroke="white" strokeWidth="2"/>
                  </svg>
                </div>
                <span>info@iit-ai-solutions.com</span>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7293C21.7209 20.9845 21.5573 21.2136 21.3521 21.4019C21.1468 21.5901 20.9046 21.7335 20.6407 21.8227C20.3769 21.9119 20.0974 21.9451 19.82 21.92C16.7428 21.5856 13.787 20.5341 11.19 18.85C8.77382 17.3147 6.72533 15.2662 5.18999 12.85C3.49997 10.2412 2.44824 7.27099 2.11999 4.18C2.095 3.90347 2.12787 3.62476 2.21649 3.36162C2.30512 3.09849 2.44756 2.85669 2.63476 2.65162C2.82196 2.44655 3.0498 2.28271 3.30379 2.17052C3.55777 2.05833 3.83233 2.00026 4.10999 2H7.10999C7.59531 1.99522 8.06622 2.16708 8.43376 2.48353C8.8013 2.79999 9.04207 3.23945 9.10999 3.72C9.23662 4.68007 9.47144 5.62273 9.80999 6.53C9.94454 6.88792 9.97366 7.27691 9.89391 7.65088C9.81415 8.02485 9.62886 8.36811 9.35999 8.64L8.08999 9.91C9.51355 12.4135 11.5865 14.4864 14.09 15.91L15.36 14.64C15.6319 14.3711 15.9751 14.1858 16.3491 14.1061C16.7231 14.0263 17.1121 14.0555 17.47 14.19C18.3773 14.5286 19.3199 14.7634 20.28 14.89C20.7658 14.9585 21.2094 15.2032 21.5265 15.5775C21.8437 15.9518 22.0122 16.4296 22 16.92Z" stroke="white" strokeWidth="2"/>
                  </svg>
                </div>
                <span>03-1234-5678</span>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M21 10C21 17 12 23 12 23S3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.3639 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="white" strokeWidth="2"/>
                    <circle cx="12" cy="10" r="3" stroke="white" strokeWidth="2"/>
                  </svg>
                </div>
                <span>5F, Roppongi Hills, Tokyo</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copyright">
            © 2024 IIT AI Solutions. All rights reserved.
          </div>
          <button className="scroll-top" onClick={() => document.querySelector('.hero')?.scrollIntoView({ behavior: 'smooth' })}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M7 14L12 9L17 14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            TOP
          </button>
        </div>
      </div>
    </footer>
  )
}
