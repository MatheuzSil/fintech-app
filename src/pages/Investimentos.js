import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { investimentoService } from '../services/investimentoService';
import { FiPlus, FiEdit2, FiTrash2, FiTrendingUp } from 'react-icons/fi';

const InvestimentosContainer = styled.div`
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
  background: #9f7aea;
  color: white;
  border: none;
  padding: 0.75rem 1rem;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.2s;

  &:hover {
    background: #805ad5;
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
    border-color: #9f7aea;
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
    border-color: #9f7aea;
  }
`;

const SubmitButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: #9f7aea;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.2s;

  &:hover {
    background: #805ad5;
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

const InvestimentosList = styled.div`
  display: grid;
  gap: 1rem;
`;

const InvestimentoCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #9f7aea;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const InvestimentoInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const InvestimentoIcon = styled.div`
  padding: 0.75rem;
  background: #e9d8fd;
  color: #9f7aea;
  border-radius: 50%;
`;

const InvestimentoDetails = styled.div``;

const InvestimentoTitle = styled.h3`
  margin: 0 0 0.25rem 0;
  color: #2d3748;
`;

const InvestimentoDescription = styled.p`
  margin: 0;
  color: #718096;
  font-size: 0.9rem;
`;

const InvestimentoValue = styled.div`
  text-align: right;
`;

const ValorInvestido = styled.div`
  font-size: 1.1rem;
  font-weight: bold;
  color: #9f7aea;
`;

const ValorAtual = styled.div`
  font-size: 0.9rem;
  color: #718096;
  margin-top: 0.25rem;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-left: 1rem;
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

const Investimentos = () => {
  const [investimentos, setInvestimentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingInvestimento, setEditingInvestimento] = useState(null);
  const [filtroTipo, setFiltroTipo] = useState('');
  const [formData, setFormData] = useState({
    descricao: '',
    valorInvestido: '',
    dataInvestimento: new Date().toISOString().split('T')[0],
    tipo: 'Renda Fixa',
  });

  const tipos = [
    { value: 'Renda Fixa', label: 'Renda Fixa' },
    { value: 'Renda Variável', label: 'Renda Variável' },
    { value: 'Fundos', label: 'Fundos de Investimento' },
    { value: 'Tesouro Direto', label: 'Tesouro Direto' },
    { value: 'CDB', label: 'CDB' },
    { value: 'LCI/LCA', label: 'LCI/LCA' },
    { value: 'Ações', label: 'Ações' },
    { value: 'FIIs', label: 'FIIs' },
    { value: 'Criptomoedas', label: 'Criptomoedas' },
    { value: 'Outros', label: 'Outros' },
  ];

  useEffect(() => {
    buscarInvestimentos();
  }, []);

  const buscarInvestimentos = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await investimentoService.buscarInvestimentos();
      setInvestimentos(data);
    } catch (err) {
      console.error('Erro ao buscar investimentos:', err);
      setError('Erro ao carregar investimentos');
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
      const investimentoData = {
        ...formData,
        valorInvestido: parseFloat(formData.valorInvestido),
        valorAtual: parseFloat(formData.valorAtual),
      };

      if (editingInvestimento) {
        await investimentoService.atualizarInvestimento(
          editingInvestimento.id,
          investimentoData
        );
      } else {
        await investimentoService.criarInvestimento(investimentoData);
      }

      await buscarInvestimentos();
      resetForm();
    } catch (err) {
      console.error('Erro ao salvar investimento:', err);
      setError('Erro ao salvar investimento');
    }
  };

  const handleEdit = investimento => {
    setEditingInvestimento(investimento);
    setFormData({
      descricao: investimento.descricao,
      valorInvestido: investimento.valor.toString(),
      dataInvestimento: investimento.data,
      tipo: investimento.categoria,
    });
    setShowForm(true);
  };

  const handleDelete = async id => {
    if (window.confirm('Tem certeza que deseja excluir este investimento?')) {
      try {
        await investimentoService.deletarInvestimento(id);
        await buscarInvestimentos();
      } catch (err) {
        console.error('Erro ao excluir investimento:', err);
        setError('Erro ao excluir investimento');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      descricao: '',
      valorInvestido: '',
      dataInvestimento: new Date().toISOString().split('T')[0],
      tipo: 'Renda Fixa',
    });
    setEditingInvestimento(null);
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

  const investimentosFiltrados = filtroTipo
    ? investimentos.filter(
        investimento => investimento.categoria === filtroTipo
      )
    : investimentos;

  if (loading) {
    return <LoadingContainer>Carregando investimentos...</LoadingContainer>;
  }

  return (
    <InvestimentosContainer>
      <Header>
        <Title>Investimentos</Title>
        <AddButton onClick={() => setShowForm(!showForm)}>
          <FiPlus />
          Novo Investimento
        </AddButton>
      </Header>

      {error && <ErrorContainer>{error}</ErrorContainer>}

      <FilterContainer>
        <Label htmlFor="filtroTipo">Filtrar por tipo:</Label>
        <Select
          id="filtroTipo"
          value={filtroTipo}
          onChange={e => setFiltroTipo(e.target.value)}
        >
          <option value="">Todos os tipos</option>
          {tipos.map(tipo => (
            <option key={tipo.value} value={tipo.value}>
              {tipo.label}
            </option>
          ))}
        </Select>
      </FilterContainer>

      <FormContainer show={showForm}>
        <h3>
          {editingInvestimento ? 'Editar Investimento' : 'Novo Investimento'}
        </h3>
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
              placeholder="Ex: CDB Banco X"
            />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="valorInvestido">Valor Investido</Label>
            <Input
              type="number"
              id="valorInvestido"
              name="valorInvestido"
              value={formData.valorInvestido}
              onChange={handleInputChange}
              required
              min="0"
              step="0.01"
              placeholder="0.00"
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="dataInvestimento">Data do Investimento</Label>
            <Input
              type="date"
              id="dataInvestimento"
              name="dataInvestimento"
              value={formData.dataInvestimento}
              onChange={handleInputChange}
              required
            />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="tipo">Tipo</Label>
            <Select
              id="tipo"
              name="tipo"
              value={formData.tipo}
              onChange={handleInputChange}
            >
              {tipos.map(tipo => (
                <option key={tipo.value} value={tipo.value}>
                  {tipo.label}
                </option>
              ))}
            </Select>
          </FormGroup>

          <div>
            <SubmitButton type="submit">
              {editingInvestimento ? 'Atualizar' : 'Adicionar'}
            </SubmitButton>
            <CancelButton type="button" onClick={resetForm}>
              Cancelar
            </CancelButton>
          </div>
        </Form>
      </FormContainer>

      <InvestimentosList>
        {investimentosFiltrados.length === 0 ? (
          <EmptyState>
            <h3>
              {filtroTipo
                ? `Nenhum investimento encontrado do tipo "${tipos.find(t => t.value === filtroTipo)?.label}"`
                : 'Nenhum investimento cadastrado'}
            </h3>
            <p>
              {filtroTipo
                ? 'Tente selecionar um tipo diferente ou limpar o filtro'
                : 'Comece adicionando seu primeiro investimento clicando em "Novo Investimento"'}
            </p>
          </EmptyState>
        ) : (
          investimentosFiltrados.map(investimento => {
            return (
              <InvestimentoCard key={investimento.id}>
                <InvestimentoInfo>
                  <InvestimentoIcon>
                    <FiTrendingUp size={24} />
                  </InvestimentoIcon>
                  <InvestimentoDetails>
                    <InvestimentoTitle>
                      {investimento.descricao}
                    </InvestimentoTitle>
                    <InvestimentoDescription>
                      {
                        tipos.find(
                          tipo => tipo.value === investimento.categoria
                        )?.label
                      }
                      {' • '}
                      {formatarData(investimento.data)}
                    </InvestimentoDescription>
                  </InvestimentoDetails>
                </InvestimentoInfo>

                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <InvestimentoValue>
                    <ValorInvestido>
                      {formatarMoeda(investimento.valor)}
                    </ValorInvestido>
                    <ValorAtual>Valor investido</ValorAtual>
                  </InvestimentoValue>

                  <ActionButtons>
                    <ActionButton
                      className="edit"
                      onClick={() => handleEdit(investimento)}
                      title="Editar investimento"
                    >
                      <FiEdit2 size={16} />
                    </ActionButton>
                    <ActionButton
                      className="delete"
                      onClick={() => handleDelete(investimento.id)}
                      title="Excluir investimento"
                    >
                      <FiTrash2 size={16} />
                    </ActionButton>
                  </ActionButtons>
                </div>
              </InvestimentoCard>
            );
          })
        )}
      </InvestimentosList>
    </InvestimentosContainer>
  );
};

export default Investimentos;
