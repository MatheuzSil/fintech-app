import api from './api';

export const dashboardService = {
  // Buscar resumo financeiro calculado no frontend (enquanto não há endpoint específico)
  buscarResumoFinanceiro: async () => {
    try {
      // Pegar usuário logado para filtrar dados apenas dele
      const userData = localStorage.getItem('fintechUser');
      let usuarioId = 1; // fallback
      
      if (userData) {
        const user = JSON.parse(userData);
        usuarioId = user.id;
        console.log('📊 Dashboard: Buscando dados do usuário:', usuarioId);
      } else {
        console.log('⚠️ Dashboard: Nenhum usuário logado encontrado, usando fallback ID 1');
      }

      // Buscar dados APENAS do usuário logado
      const [receitas, despesas, investimentos] = await Promise.all([
        api.get(`/receitas/usuario/${usuarioId}`),
        api.get(`/despesas/usuario/${usuarioId}`),
        api.get(`/investimentos/usuario/${usuarioId}`),
      ]);

      console.log('✅ Dashboard: Dados recebidos:', {
        receitas: receitas.data?.length || 0,
        despesas: despesas.data?.length || 0, 
        investimentos: investimentos.data?.length || 0
      });

      const receitasData = receitas.data || [];
      const despesasData = despesas.data || [];
      const investimentosData = investimentos.data || [];

      // Calcular totais do mês atual
      const agora = new Date();
      const mesAtual = agora.getMonth();
      const anoAtual = agora.getFullYear();

      const totalReceitasMes = receitasData
        .filter(r => {
          const dataReceita = new Date(r.data + 'T00:00:00');
          return (
            dataReceita.getMonth() === mesAtual &&
            dataReceita.getFullYear() === anoAtual
          );
        })
        .reduce((total, r) => total + (r.valor || 0), 0);

      const totalDespesasMes = despesasData
        .filter(d => {
          const dataDespesa = new Date(d.data + 'T00:00:00');
          return (
            dataDespesa.getMonth() === mesAtual &&
            dataDespesa.getFullYear() === anoAtual
          );
        })
        .reduce((total, d) => total + (d.valor || 0), 0);

      // Para investimentos, usar valorAplicado em vez de valor
      const totalInvestimentos = investimentosData.reduce(
        (total, i) => total + (i.valorAplicado || i.valor || 0),
        0
      );

      // Calcular saldo (receitas - despesas)
      const saldoAtual = totalReceitasMes - totalDespesasMes;

      return {
        saldoAtual,
        totalReceitasMes,
        totalDespesasMes,
        totalInvestimentos,
      };
    } catch (error) {
      console.error('Erro ao calcular resumo financeiro:', error);
      // Retornar valores zerados em caso de erro
      return {
        saldoAtual: 0,
        totalReceitasMes: 0,
        totalDespesasMes: 0,
        totalInvestimentos: 0,
      };
    }
  },
};
