import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { dashboardService } from '../services/dashboardService';
import {
  FiDollarSign,
  FiTrendingUp,
  FiTrendingDown,
  FiPieChart,
} from 'react-icons/fi';

const DashboardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const CardsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
`;

const Card = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid ${props => props.borderColor || '#667eea'};
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: between;
  margin-bottom: 1rem;
`;

const CardIcon = styled.div`
  padding: 0.5rem;
  border-radius: 50%;
  background: ${props => props.bgColor || '#e6f3ff'};
  color: ${props => props.color || '#667eea'};
  margin-right: 1rem;
`;

const CardTitle = styled.h3`
  margin: 0;
  color: #4a5568;
  font-size: 0.9rem;
  font-weight: 500;
`;

const CardValue = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: ${props => props.color || '#2d3748'};
`;

const ChartContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const ChartCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const ChartTitle = styled.h3`
  margin: 0 0 1rem 0;
  color: #4a5568;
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

const Dashboard = () => {
  const [resumo, setResumo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    buscarDadosDashboard();
  }, []);

  const buscarDadosDashboard = async () => {
    try {
      setLoading(true);
      setError(null);

      const dadosResumo = await dashboardService.buscarResumoFinanceiro();
      setResumo(dadosResumo);
    } catch (err) {
      console.error('Erro ao buscar dados do dashboard:', err);
      setError('Erro ao carregar dados do dashboard');
    } finally {
      setLoading(false);
    }
  };

  const formatarMoeda = valor => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(valor || 0);
  };

  if (loading) {
    return (
      <LoadingContainer>Carregando dados do dashboard...</LoadingContainer>
    );
  }

  if (error) {
    return <ErrorContainer>{error}</ErrorContainer>;
  }

  return (
    <DashboardContainer>
      <h1>Dashboard Financeiro</h1>

      <CardsContainer>
        <Card borderColor="#48bb78">
          <CardHeader>
            <CardIcon bgColor="#c6f6d5" color="#48bb78">
              <FiDollarSign size={24} />
            </CardIcon>
            <CardTitle>Saldo Atual</CardTitle>
          </CardHeader>
          <CardValue color="#48bb78">
            {formatarMoeda(resumo?.saldoAtual)}
          </CardValue>
        </Card>

        <Card borderColor="#4299e1">
          <CardHeader>
            <CardIcon bgColor="#bee3f8" color="#4299e1">
              <FiTrendingUp size={24} />
            </CardIcon>
            <CardTitle>Total Receitas (Mês)</CardTitle>
          </CardHeader>
          <CardValue color="#4299e1">
            {formatarMoeda(resumo?.totalReceitasMes)}
          </CardValue>
        </Card>

        <Card borderColor="#ed8936">
          <CardHeader>
            <CardIcon bgColor="#fbd38d" color="#ed8936">
              <FiTrendingDown size={24} />
            </CardIcon>
            <CardTitle>Total Despesas (Mês)</CardTitle>
          </CardHeader>
          <CardValue color="#ed8936">
            {formatarMoeda(resumo?.totalDespesasMes)}
          </CardValue>
        </Card>

        <Card borderColor="#9f7aea">
          <CardHeader>
            <CardIcon bgColor="#e9d8fd" color="#9f7aea">
              <FiPieChart size={24} />
            </CardIcon>
            <CardTitle>Investimentos</CardTitle>
          </CardHeader>
          <CardValue color="#9f7aea">
            {formatarMoeda(resumo?.totalInvestimentos)}
          </CardValue>
        </Card>
      </CardsContainer>

      <ChartContainer>
        <ChartCard>
          <ChartTitle>Resumo do Mês</ChartTitle>
          <div style={{ color: '#718096', fontSize: '0.9rem' }}>
            <p>📈 Receitas: {formatarMoeda(resumo?.totalReceitasMes)}</p>
            <p>📉 Despesas: {formatarMoeda(resumo?.totalDespesasMes)}</p>
            <p
              style={{
                color:
                  resumo?.totalReceitasMes - resumo?.totalDespesasMes >= 0
                    ? '#48bb78'
                    : '#e53e3e',
                fontWeight: 'bold',
              }}
            >
              💰 Resultado:{' '}
              {formatarMoeda(
                resumo?.totalReceitasMes - resumo?.totalDespesasMes
              )}
            </p>
          </div>
        </ChartCard>

        <ChartCard>
          <ChartTitle>Próximas Funcionalidades</ChartTitle>
          <div style={{ color: '#718096', fontSize: '0.9rem' }}>
            <p>📊 Gráfico de despesas por categoria</p>
            <p>📈 Evolução do saldo no tempo</p>
            <p>🎯 Metas financeiras</p>
            <p>📋 Relatórios detalhados</p>
          </div>
        </ChartCard>
      </ChartContainer>
    </DashboardContainer>
  );
};

export default Dashboard;
