import { useContext } from "react";
import { StockContext } from "../contexts/StockContext";
import { useParams, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import DeleteButton from "../components/DeleteButton";

export default function IndividualItem(){
    const { items } = useContext(StockContext);
    const { id } = useParams();
    const navigate = useNavigate();
    const item = items.find(item => item.id === parseInt(id));

    if (!item) {
        return (
            <main>
                <div className="empty-state">
                    <h2>Item não encontrado</h2>
                    <p>O item que você está procurando não existe ou foi removido.</p>
                    <button className="button" onClick={() => navigate('/items')}>Voltar para Itens</button>
                </div>
            </main>
        );
    }

    return (
        <main>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <button type="button" className="button is-secondary" onClick={() => navigate('/items')}>← Voltar</button>
                
                <div className="card" style={{ marginTop: '2rem' }}>
                    <h2>{item.name}</h2>
                    
                    <div className="form-group" style={{ marginTop: '1.5rem' }}>
                        <label style={{ color: 'var(--text-secondary)' }}>ID do Item</label>
                        <p style={{ fontSize: '1.1rem', color: 'var(--accent)' }}>{item.id}</p>
                    </div>

                    <div className="form-group">
                        <label style={{ color: 'var(--text-secondary)' }}>Quantidade em Estoque</label>
                        <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: item.quantity > 5 ? 'var(--accent)' : '#ff9800' }}>
                            {item.quantity} unidade{item.quantity !== 1 ? 's' : ''}
                        </p>
                    </div>

                    <div className="form-group">
                        <label style={{ color: 'var(--text-secondary)' }}>Categoria</label>
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>{item.category}</p>
                    </div>

                    {item.description && (
                        <div className="form-group">
                            <label style={{ color: 'var(--text-secondary)' }}>Descrição</label>
                            <p style={{ fontSize: '1rem', color: 'var(--text-primary)', lineHeight: '1.6' }}>{item.description}</p>
                        </div>
                    )}

                    <div className="form-group">
                        <label style={{ color: 'var(--text-secondary)' }}>Data de Criação</label>
                        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                            {new Date(item.createdAt).toLocaleDateString('pt-BR', { 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                        </p>
                    </div>

                    <div className="form-group">
                        <label style={{ color: 'var(--text-secondary)' }}>Última Atualização</label>
                        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                            {new Date(item.updatedAt).toLocaleDateString('pt-BR', { 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                        </p>
                    </div>

                    <div className="button-group">
                        <Link to={`/items/${item.id}/update`} className="button">Editar Item</Link>
                        <DeleteButton idToRemove={item.id} />
                        <button className="button is-secondary" onClick={() => navigate('/items')}>Voltar</button>
                    </div>
                </div>
            </div>
        </main>
    )
}