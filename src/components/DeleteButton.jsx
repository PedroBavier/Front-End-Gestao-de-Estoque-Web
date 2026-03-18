import { useContext } from "react";
import { StockContext } from "../contexts/StockContext";
import { useNavigate } from "react-router-dom";

export default function DeleteButton({ idToRemove }) {
  const { deleteItem } = useContext(StockContext);
  const navigate = useNavigate();
  return (
    <button
      onClick={() => {
        deleteItem(idToRemove);
        navigate("/items");
      }}
      className="button delete"
    >
      Remover
    </button>
  );
}
