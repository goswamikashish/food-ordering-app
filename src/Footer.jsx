const Footer=()=>{
    return(
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h2 className="footer-logo">Foodyfy</h2>
                    <p>Fresh food delivered at your doorstep. Fast, reliable, and delicious!</p>
                </div>

                <div className="footer-section">
                    <h3>quick links</h3>
                    <ul>
                        <li>Home</li>
                        <li>Menu</li>
                        <li>About us</li>
                        <li>Contact</li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Contact us</h3>
                    <p>📍 Jabalpur, India</p>
                    <p>📞 +91 98765 43210</p>
                    <p>✉️ help@foodyfy.com</p>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 Foodyfy. All rights reserved. | Made with ❤️ for food lovers</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer;