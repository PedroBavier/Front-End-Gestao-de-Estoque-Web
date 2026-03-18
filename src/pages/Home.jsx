import { useContext } from "react";
import Card from "../components/Card";
import { StockContext } from "../contexts/StockContext";

export default function Home(){
    const {items} = useContext(StockContext)
    const totalItems = items.reduce((acc, item) => acc + item.quantity, 0)
    const endingItems = items.reduce((acc, item) =>{
        return (item.quantity < 10) ? acc + 1 : acc
    }, 0)
    const DAY_IN_MS = 24 * 60 * 60 *1000
    const now = new Date().getTime()
    const recentItems = items.reduce((acc, item) => {
        if (!item?.createdAt) return acc;
        return ((now - item.createdAt.getTime()) > DAY_IN_MS) ? acc : acc + 1
    }, 0)
    return(
        <>
            <main>
                <h1>DASHBOARD</h1>
                <div className="card-section">
                    <Card cardTitle = {'Diversidade de itens'} cardContent = {items.length} />
                    <Card cardTitle = {'Inventário total'} cardContent = {totalItems} />
                    <Card cardTitle = {'Itens recentes'} cardContent = {recentItems} />
                    <Card cardTitle = {'Itens acabando'} cardContent = {endingItems} />
                </div>
            </main>
        </>
    )
}