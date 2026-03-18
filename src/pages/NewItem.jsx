import { useContext, useState } from "react";
import { StockContext } from "../contexts/StockContext";
import { useNavigate } from "react-router-dom";

export default function NewItem(){
    const { addItem } = useContext(StockContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        quantity: '',
        category: '',
        description: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.quantity || !formData.category) {
            alert('Por favor, preencha os campos obrigatórios');
            return;
        }

        const newItem = {
            id: Date.now(),
            name: formData.name,
            quantity: parseInt(formData.quantity),
            category: formData.category,
            description: formData.description,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        addItem(newItem);
        navigate('/items');
    };

    return (
        <main>
            <form onSubmit={handleSubmit}>
                <h2>Adicionar Novo Item</h2>
                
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
                    <button type="submit" className="button">Salvar Item</button>
                    <button type="button" className="button is-secondary" onClick={() => navigate('/items')}>Cancelar</button>
                </div>
            </form>
        </main>
    )
}