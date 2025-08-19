import {Link} from "react-router-dom";
import { useCart } from "../context/CartContext";
export default function Header(){
    const {cart}=useCart();
    return(
        <header style={{background:"#333", padding: "1rem", color: "white" }}>
            <h1>My store</h1>
            <nav>
                 <Link to="/" style={{ color: "white", marginRight: "1rem" }}>Home</Link>
        <Link to="/cart" style={{ color: "white" }}>
          Cart ({cart.length})
        </Link>
            </nav>

        </header>
    )
}