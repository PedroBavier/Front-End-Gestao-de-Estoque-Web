import { Link } from "react-router-dom";
import ItemsTable from "../components/ItemsTable";

export default function Itens(){
    return (
        <main>
            <h2>Gestão de Itens</h2>
            <Link to="/items/new" className="button" style={{ marginBottom: '1.5rem', display: 'inline-block' }}>
                + Adicionar Novo Item
            </Link>
            <ItemsTable />
        </main>
    )
}