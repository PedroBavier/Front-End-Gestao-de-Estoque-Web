import { Link } from "react-router-dom";
export default function Header(){
    return(
        <header>
            <span>
                REACT STOCK
            </span>
            <nav>
                <Link to={"/"} >Início</Link>
                <Link to={"/items"} >Itens</Link>
            </nav>
        </header>
    )
}