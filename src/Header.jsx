import { Link } from 'react-router-dom';
import './App.css'
const Header=({cartCount,onOpenCart})=>{
    return(
        <nav className="navbar">
            <div className="logo text-orange-500">
                <Link to="/" style={{textDecoration:'none' , color:'inherit'}}>Foodyfyy</Link>
            </div>

                <ul className="nav-links">
                    <li>
                        <Link to="/" style={{textDecoration:'none', color:'inherit'}}>Home</Link>
                    </li>
                     <li>
                        <Link to="/menu" style={{textDecoration:'none', color:'inherit'}}>Menu</Link>
                     </li>
                     <li>
                        <Link to="/login">Login</Link>
                     </li>
                     <li>
                        <Link to="/signup">Sign Up</Link>
                     </li>
                     <li className="cart-icon" onClick={onOpenCart}>
                        🛒 <span className="badge">{cartCount}</span>
                     </li>
                </ul>
        
        </nav>
    )
}

export default Header;