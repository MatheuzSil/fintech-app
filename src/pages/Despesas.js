import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { despesaService } from '../services/despesaService';
import { FiPlus, FiEdit2, FiTrash2, FiCreditCard } from 'react-icons/fi';

const DespesasContainer = styled.div`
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
  background: #e53e3e;
  color: white;
  border: none;
  padding: 0.75rem 1rem;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.2s;

  &:hover {
    background: #c53030;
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
    border-color: #e53e3e;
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
    border-color: #e53e3e;
  }
`;

const SubmitButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: #e53e3e;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.2s;

  &:hover {
    background: #c53030;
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

const DespesasList = styled.div`
  display: grid;
  gap: 1rem;
`;

const DespesaCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #e53e3e;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const DespesaInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const DespesaIcon = styled.div`
  padding: 0.75rem;
  background: #fed7d7;
  color: #e53e3e;
  border-radius: 50%;
`;

const DespesaDetails = styled.div``;

const DespesaTitle = styled.h3`
  margin: 0 0 0.25rem 0;
  color: #2d3748;
`;

const DespesaDescription = styled.p`
  margin: 0;
  color: #718096;
  font-size: 0.9rem;
`;

const DespesaValue = styled.div`
  font-size: 1.25rem;
  font-weight: bold;
  color: #e53e3e;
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

const FilterContainer = styled.div`
  background: white;
  padding: 1rem;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  gap: 1rem;
  align-items: center;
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

const Despesas = () => {
  const [despesas, setDespesas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingDespesa, setEditingDespesa] = useState(null);
  const [filtroCategoria, setFiltroCategoria] = useState('');
  const [formData, setFormData] = useState({
    descricao: '',
    valor: '',
    data: new Date().toISOString().split('T')[0],
    categoria: 'Alimentação',
  });

  const categorias = [
    { value: 'Alimentação', label: 'Alimentação' },
    { value: 'Transporte', label: 'Transporte' },
    { value: 'Moradia', label: 'Moradia' },
    { value: 'Saúde', label: 'Saúde' },
    { value: 'Educação', label: 'Educação' },
    { value: 'Entretenimento', label: 'Entretenimento' },
    { value: 'Roupas', label: 'Roupas' },
    { value: 'Tecnologia', label: 'Tecnologia' },
    { value: 'Outros', label: 'Outros' },
  ];

  useEffect(() => {
    buscarDespesas();
  }, []);

  const buscarDespesas = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('📊 Iniciando busca de despesas...');
      
      const data = await despesaService.buscarDespesas();
      console.log('✅ Despesas carregadas:', data);
      
      setDespesas(data || []);
    } catch (err) {
      console.error('❌ Erro ao buscar despesas:', err);
      console.error('Status:', err.response?.status);
      console.error('Data:', err.response?.data);
      
      let errorMessage = 'Erro ao carregar despesas';
      
      if (err.response?.status === 401) {
        errorMessage = 'Não autorizado. Faça login novamente.';
      } else if (err.response?.status === 404) {
        errorMessage = 'Endpoint de despesas não encontrado';
      } else if (err.response?.status === 500) {
        errorMessage = 'Erro no servidor. Tente novamente.';
      } else if (err.message?.includes('Network Error') || err.code === 'ECONNREFUSED') {
        errorMessage = 'Backend não está respondendo. Verifique se o servidor está rodando.';
      }
      
      setError(errorMessage);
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
      const despesaData = {
        ...formData,
        valor: parseFloat(formData.valor),
      };

      if (editingDespesa) {
        await despesaService.atualizarDespesa(editingDespesa.id, despesaData);
      } else {
        await despesaService.criarDespesa(despesaData);
      }

      await buscarDespesas();
      resetForm();
    } catch (err) {
      console.error('Erro ao salvar despesa:', err);
      setError('Erro ao salvar despesa');
    }
  };

  const handleEdit = despesa => {
    setEditingDespesa(despesa);
    setFormData({
      descricao: despesa.descricao,
      valor: despesa.valor.toString(),
      data: despesa.data,
      categoria: despesa.categoria,
    });
    setShowForm(true);
  };

  const handleDelete = async id => {
    if (window.confirm('Tem certeza que deseja excluir esta despesa?')) {
      try {
        await despesaService.deletarDespesa(id);
        await buscarDespesas();
      } catch (err) {
        console.error('Erro ao excluir despesa:', err);
        setError('Erro ao excluir despesa');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      descricao: '',
      valor: '',
      data: new Date().toISOString().split('T')[0],
      categoria: 'Alimentação',
    });
    setEditingDespesa(null);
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

  const despesasFiltradas = filtroCategoria
    ? despesas.filter(despesa => despesa.categoria === filtroCategoria)
    : despesas;

  if (loading) {
    return <LoadingContainer>Carregando despesas...</LoadingContainer>;
  }

  return (
    <DespesasContainer>
      <Header>
        <Title>Despesas</Title>
        <AddButton onClick={() => setShowForm(!showForm)}>
          <FiPlus />
          Nova Despesa
        </AddButton>
      </Header>

      {error && <ErrorContainer>{error}</ErrorContainer>}

      <FilterContainer>
        <Label htmlFor="filtroCategoria">Filtrar por categoria:</Label>
        <Select
          id="filtroCategoria"
          value={filtroCategoria}
          onChange={e => setFiltroCategoria(e.target.value)}
        >
          <option value="">Todas as categorias</option>
          {categorias.map(cat => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </Select>
      </FilterContainer>

      <FormContainer show={showForm}>
        <h3>{editingDespesa ? 'Editar Despesa' : 'Nova Despesa'}</h3>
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
              placeholder="Ex: Supermercado"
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
              {editingDespesa ? 'Atualizar' : 'Adicionar'}
            </SubmitButton>
            <CancelButton type="button" onClick={resetForm}>
              Cancelar
            </CancelButton>
          </div>
        </Form>
      </FormContainer>

      <DespesasList>
        {despesasFiltradas.length === 0 ? (
          <EmptyState>
            <h3>
              {filtroCategoria
                ? `Nenhuma despesa encontrada na categoria "${categorias.find(c => c.value === filtroCategoria)?.label}"`
                : 'Nenhuma despesa cadastrada'}
            </h3>
            <p>
              {filtroCategoria
                ? 'Tente selecionar uma categoria diferente ou limpar o filtro'
                : 'Comece adicionando sua primeira despesa clicando em "Nova Despesa"'}
            </p>
          </EmptyState>
        ) : (
          despesasFiltradas.map(despesa => (
            <DespesaCard key={despesa.id}>
              <DespesaInfo>
                <DespesaIcon>
                  <FiCreditCard size={24} />
                </DespesaIcon>
                <DespesaDetails>
                  <DespesaTitle>{despesa.descricao}</DespesaTitle>
                  <DespesaDescription>
                    {
                      categorias.find(cat => cat.value === despesa.categoria)
                        ?.label
                    }{' '}
                    • {formatarData(despesa.data)}
                  </DespesaDescription>
                </DespesaDetails>
              </DespesaInfo>
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}
              >
                <DespesaValue>-{formatarMoeda(despesa.valor)}</DespesaValue>
                <ActionButtons>
                  <ActionButton
                    className="edit"
                    onClick={() => handleEdit(despesa)}
                    title="Editar despesa"
                  >
                    <FiEdit2 size={16} />
                  </ActionButton>
                  <ActionButton
                    className="delete"
                    onClick={() => handleDelete(despesa.id)}
                    title="Excluir despesa"
                  >
                    <FiTrash2 size={16} />
                  </ActionButton>
                </ActionButtons>
              </div>
            </DespesaCard>
          ))
        )}
      </DespesasList>
    </DespesasContainer>
  );
};

export default Despesas;
