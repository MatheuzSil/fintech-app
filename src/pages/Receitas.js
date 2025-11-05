import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { receitaService } from '../services/receitaService';
import { FiPlus, FiEdit2, FiTrash2, FiDollarSign } from 'react-icons/fi';

const ReceitasContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h1`
  margin: 0;
  color: #2d3748;
`;

const AddButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #48bb78;
  color: white;
  border: none;
  padding: 0.75rem 1rem;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.2s;

  &:hover {
    background: #38a169;
  }
`;

const FormContainer = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: ${props => (props.show ? 'block' : 'none')};
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  align-items: end;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  margin-bottom: 0.25rem;
  color: #4a5568;
  font-weight: 500;
`;

const Input = styled.input`
  padding: 0.75rem;
  border: 2px solid #e2e8f0;
  border-radius: 5px;
  font-size: 1rem;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #48bb78;
  }
`;

const Select = styled.select`
  padding: 0.75rem;
  border: 2px solid #e2e8f0;
  border-radius: 5px;
  font-size: 1rem;
  background: white;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #48bb78;
  }
`;

const SubmitButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: #48bb78;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.2s;

  &:hover {
    background: #38a169;
  }
`;

const CancelButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: #a0aec0;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  margin-left: 0.5rem;
  transition: background-color 0.2s;

  &:hover {
    background: #718096;
  }
`;

const ReceitasList = styled.div`
  display: grid;
  gap: 1rem;
`;

const ReceitaCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #48bb78;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ReceitaInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const ReceitaIcon = styled.div`
  padding: 0.75rem;
  background: #c6f6d5;
  color: #48bb78;
  border-radius: 50%;
`;

const ReceitaDetails = styled.div``;

const ReceitaTitle = styled.h3`
  margin: 0 0 0.25rem 0;
  color: #2d3748;
`;

const ReceitaDescription = styled.p`
  margin: 0;
  color: #718096;
  font-size: 0.9rem;
`;

const ReceitaValue = styled.div`
  font-size: 1.25rem;
  font-weight: bold;
  color: #48bb78;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const ActionButton = styled.button`
  padding: 0.5rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s;

  &.edit {
    background: #bee3f8;
    color: #2b6cb0;

    &:hover {
      background: #90cdf4;
    }
  }

  &.delete {
    background: #fed7d7;
    color: #c53030;

    &:hover {
      background: #feb2b2;
    }
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 1.1rem;
  color: #718096;
`;

const ErrorContainer = styled.div`
  background: #fed7d7;
  color: #c53030;
  padding: 1rem;
  border-radius: 5px;
  text-align: center;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem;
  color: #718096;
`;

const Receitas = () => {
  const [receitas, setReceitas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingReceita, setEditingReceita] = useState(null);
  const [formData, setFormData] = useState({
    descricao: '',
    valor: '',
    data: new Date().toISOString().split('T')[0],
    categoria: 'Trabalho',
  });

  const categorias = [
    { value: 'Trabalho', label: 'Trabalho' },
    { value: 'Freelance', label: 'Freelance' },
    { value: 'Investimentos', label: 'Investimentos' },
    { value: 'Bonus', label: 'Bônus' },
    { value: 'Outros', label: 'Outros' },
  ];

  useEffect(() => {
    buscarReceitas();
  }, []);

  const buscarReceitas = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await receitaService.buscarReceitas();
      setReceitas(data);
    } catch (err) {
      console.error('Erro ao buscar receitas:', err);
      setError('Erro ao carregar receitas');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      const receitaData = {
        ...formData,
        valor: parseFloat(formData.valor),
      };

      if (editingReceita) {
        await receitaService.atualizarReceita(editingReceita.id, receitaData);
      } else {
        await receitaService.criarReceita(receitaData);
      }

      await buscarReceitas();
      resetForm();
    } catch (err) {
      console.error('Erro ao salvar receita:', err);
      setError('Erro ao salvar receita');
    }
  };

  const handleEdit = receita => {
    setEditingReceita(receita);
    setFormData({
      descricao: receita.descricao,
      valor: receita.valor.toString(),
      data: receita.data,
      categoria: receita.categoria,
    });
    setShowForm(true);
  };

  const handleDelete = async id => {
    if (window.confirm('Tem certeza que deseja excluir esta receita?')) {
      try {
        await receitaService.deletarReceita(id);
        await buscarReceitas();
      } catch (err) {
        console.error('Erro ao excluir receita:', err);
        setError('Erro ao excluir receita');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      descricao: '',
      valor: '',
      data: new Date().toISOString().split('T')[0],
      categoria: 'Trabalho',
    });
    setEditingReceita(null);
    setShowForm(false);
  };

  const formatarMoeda = valor => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(valor);
  };

  const formatarData = data => {
    return new Date(data + 'T00:00:00').toLocaleDateString('pt-BR');
  };

  if (loading) {
    return <LoadingContainer>Carregando receitas...</LoadingContainer>;
  }

  return (
    <ReceitasContainer>
      <Header>
        <Title>Receitas</Title>
        <AddButton onClick={() => setShowForm(!showForm)}>
          <FiPlus />
          Nova Receita
        </AddButton>
      </Header>

      {error && <ErrorContainer>{error}</ErrorContainer>}

      <FormContainer show={showForm}>
        <h3>{editingReceita ? 'Editar Receita' : 'Nova Receita'}</h3>
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor="descricao">Descrição</Label>
            <Input
              type="text"
              id="descricao"
              name="descricao"
              value={formData.descricao}
              onChange={handleInputChange}
              required
              placeholder="Ex: Salário janeiro"
            />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="valor">Valor</Label>
            <Input
              type="number"
              id="valor"
              name="valor"
              value={formData.valor}
              onChange={handleInputChange}
              required
              min="0"
              step="0.01"
              placeholder="0.00"
            />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="data">Data</Label>
            <Input
              type="date"
              id="data"
              name="data"
              value={formData.data}
              onChange={handleInputChange}
              required
            />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="categoria">Categoria</Label>
            <Select
              id="categoria"
              name="categoria"
              value={formData.categoria}
              onChange={handleInputChange}
            >
              {categorias.map(cat => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </Select>
          </FormGroup>
          <div>
            <SubmitButton type="submit">
              {editingReceita ? 'Atualizar' : 'Adicionar'}
            </SubmitButton>
            <CancelButton type="button" onClick={resetForm}>
              Cancelar
            </CancelButton>
          </div>
        </Form>
      </FormContainer>

      <ReceitasList>
        {receitas.length === 0 ? (
          <EmptyState>
            <h3>Nenhuma receita cadastrada</h3>
            <p>
              Comece adicionando sua primeira receita clicando em "Nova Receita"
            </p>
          </EmptyState>
        ) : (
          receitas.map(receita => (
            <ReceitaCard key={receita.id}>
              <ReceitaInfo>
                <ReceitaIcon>
                  <FiDollarSign size={24} />
                </ReceitaIcon>
                <ReceitaDetails>
                  <ReceitaTitle>{receita.descricao}</ReceitaTitle>
                  <ReceitaDescription>
                    {
                      categorias.find(cat => cat.value === receita.categoria)
                        ?.label
                    }{' '}
                    • {formatarData(receita.data)}
                  </ReceitaDescription>
                </ReceitaDetails>
              </ReceitaInfo>
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}
              >
                <ReceitaValue>{formatarMoeda(receita.valor)}</ReceitaValue>
                <ActionButtons>
                  <ActionButton
                    className="edit"
                    onClick={() => handleEdit(receita)}
                    title="Editar receita"
                  >
                    <FiEdit2 size={16} />
                  </ActionButton>
                  <ActionButton
                    className="delete"
                    onClick={() => handleDelete(receita.id)}
                    title="Excluir receita"
                  >
                    <FiTrash2 size={16} />
                  </ActionButton>
                </ActionButtons>
              </div>
            </ReceitaCard>
          ))
        )}
      </ReceitasList>
    </ReceitasContainer>
  );
};

export default Receitas;
