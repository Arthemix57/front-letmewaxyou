import { Link } from 'react-router-dom';
import './footer.css';
import facebookLogo from './facebook-logo.png';
import instaLogo from './insta-logo.png';

function Footer() {
    return <div className="App-Footer d-flex">
        <div className="Footer-Items">
            <a className="Footer-link" href="https://www.instagram.com/letmewaxyou/" target="_blank" rel="noreferrer">
                <img className="Footer-Icon" src={instaLogo} alt="Instagram" />
                <span className="Footer-Icon-Label">Instagram</span>
            </a>
        </div>
        <div className="Footer-Items">
            <a className="Footer-link" href="https://www.facebook.com/letmewaxyou/" target="_blank" rel="noreferrer">
                <img className="Footer-Icon" src={facebookLogo} alt="Facebook" />
                <span className="Footer-Icon-Label">Facebook</span>
            </a>
        </div>
        <div className="Footer-Items">
            <Link to='/contact'>Contact</Link>
        </div>
    </div>;
}

export default Footer;
