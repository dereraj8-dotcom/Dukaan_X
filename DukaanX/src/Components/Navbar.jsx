import { Link } from "react-router-dom";
import './Navbar.css';
import DukaanX from '../assets/DukaanX.png';
import { useContext } from "react";
import { UserContext } from "./UserProvider";
function Navbar({onLinkclick}){
    const {user}=useContext(UserContext);
    return(
        <>
         <nav className="navbar">
         <Link to="/" className="logo">
        <img src={DukaanX} alt="DukaanX Logo" />
    </Link>

        <ul className="nav-links">
             <li className="username">{user.username}</li>
            <li><Link to ="/">Home</Link></li>
             <li><Link to ="/Products">Products</Link></li>
              <li><Link to ="/Categories">Categories</Link></li>
            <li><Link to ="/Cart">Cart</Link></li>
            <li><Link to ="/Contact">Contact</Link></li>
            <li><Link to ="/About">About</Link></li>
        </ul>

        <div className="nav-buttons">
            <Link to ="/Login" className="login-btn">Login</Link>
            <Link to ="/Register" className="Signup-btn">Signup</Link>
        </div>
    </nav>
        
        </>
    );
}
export default Navbar;
