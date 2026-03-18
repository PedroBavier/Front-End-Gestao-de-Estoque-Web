import { useContext, useState, useEffect } from "react";
import { StockContext } from "../contexts/StockContext";
import { useNavigate, useParams } from "react-router-dom";

export default function EditItem() {
  const { items } = useContext(StockContext);
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: "",
    quantity: "",
    category: "",
    description: "",
  });

  useEffect(() => {
    const item = items.find((item) => item.id === parseInt(id));
    if (item) {
      setFormData({
        name: item.name,
        quantity: item.quantity,
        category: item.category,
        description: item.description || "",
      });
    }
  }, [id, items]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const item = items.find((item) => item.id === parseInt(id));
    if (item) {
      item.name = formData.name;
      item.quantity = +formData.quantity;
      item.category = formData.category;
      item.description = formData.description;
      item.updatedAt = new Date()
      console.log(items)
      localStorage.setItem("obc-react-stock", JSON.stringify(items));
    }
    navigate("/items");
  };

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <h2>Editar Item</h2>

        <div className="form-group">
          <label htmlFor="name">Nome do Item *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Ex: Notebook"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="quantity">Quantidade em Estoque *</label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="Ex: 10"
            required
            min="0"
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Categoria *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Selecione uma categoria</option>
            <option value="Eletrônicos">Eletrônicos</option>
            <option value="Informática">Informática</option>
            <option value="Periféricos">Periféricos</option>
            <option value="Acessórios">Acessórios</option>
            <option value="Outros">Outros</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Descrição</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Descrição detalhada do item..."
          />
        </div>

        <div className="button-group">
          <button type="submit" className="button">
            Atualizar Item
          </button>
          <button
            type="button"
            className="button is-secondary"
            onClick={() => navigate("/items")}
          >
            Cancelar
          </button>
        </div>
      </form>
    </main>
  );
}
