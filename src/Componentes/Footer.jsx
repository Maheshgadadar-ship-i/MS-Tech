export default function Footer({ logo }) {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer" id="footer">
            <div className="footer-top">
                <div className="footer-brand">
                    <img src={logo} className="footer-logo" alt="MS Tech" />
                    <div className="footer-brand-info">
                        <h3 className="footer-brand-name">MS Tech</h3>
                        <p className="footer-brand-desc">
                            Your trusted destination for premium electronics and cutting-edge technology.
                        </p>
                    </div>
                </div>
            </div>

            <div className="footer-divider"></div>

            <div className="footer-divisions">
                <div className="footer-divfirst">
                    <h3>Resources</h3>
                    <ul className="footer-wrap">
                        <li><a href="#" className="footer-link">New Releases</a></li>
                        <li><a href="#" className="footer-link">Pricing & Offers</a></li>
                        <li><a href="#" className="footer-link">Careers</a></li>
                        <li><a href="#" className="footer-link">Help Center</a></li>
                    </ul>
                </div>
                <div className="footer-divfirst">
                    <h3>Products</h3>
                    <ul className="footer-wrap">
                        <li><a href="#" className="footer-link">Laptops & Desktops</a></li>
                        <li><a href="#" className="footer-link">Smartphones</a></li>
                        <li><a href="#" className="footer-link">Smart TVs</a></li>
                        <li><a href="#" className="footer-link">Gaming & Audio</a></li>
                    </ul>
                </div>
                <div className="footer-divfirst">
                    <h3>Company</h3>
                    <ul className="footer-wrap">
                        <li><a href="#" className="footer-link">About Us</a></li>
                        <li><a href="#" className="footer-link">Terms & Conditions</a></li>
                        <li><a href="#" className="footer-link">Privacy Policy</a></li>
                        <li><a href="#" className="footer-link">Contact Us</a></li>
                    </ul>
                </div>
                <div className="footer-divfirst">
                    <h3>Connect</h3>
                    <div className="social">
                        <a href="https://x.com/MGadadar54045/with_replies" target="_blank" rel="noopener noreferrer">
                            <span className="social-icon">𝕏</span> Twitter
                        </a>
                        <a href="https://www.instagram.com/pruthviraj_gadadar?igsh=c2YzdjIwbGZ3cjl6" target="_blank" rel="noopener noreferrer">
                            <span className="social-icon">📸</span> Instagram
                        </a>
                        <a href="https://www.linkedin.com/in/mahesh-gadadar-00b4572b2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
                            <span className="social-icon">💼</span> LinkedIn
                        </a>
                        <a href="https://github.com/Maheshgadadar-ship-i" target="_blank" rel="noopener noreferrer">
                            <span className="social-icon">🐙</span> GitHub
                        </a>
                    </div>
                </div>
            </div>

            <div className="footer-divider"></div>

            <div className="footer-bottom">
                <p className="footer-rights">© {currentYear} MS Tech. All rights reserved.</p>
                <div className="footer-badges">
                    <span className="footer-badge">🔒 Secure Payments</span>
                    <span className="footer-badge">🚚 Free Delivery</span>
                    <span className="footer-badge">↩️ Easy Returns</span>
                </div>
            </div>
        </footer>
    );
}