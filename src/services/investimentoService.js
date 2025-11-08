import api from './api';

export const investimentoService = {
  // Buscar todos os investimentos do usuário
  buscarInvestimentos: async () => {
    try {
      // Pegar usuário logado para filtrar apenas seus investimentos
      const userData = localStorage.getItem('fintechUser');
      if (userData) {
        const user = JSON.parse(userData);
        console.log('📊 Buscando investimentos do usuário:', user.id);
        console.log('🌐 URL de busca:', `/investimentos/usuario/${user.id}`);
        const response = await api.get(`/investimentos/usuario/${user.id}`);
        console.log('✅ Investimentos recebidos (raw):', response.data);
        
        // Mapear campos do backend para o frontend
        const investimentosNormalizados = response.data.map(inv => ({
          id: inv.id,
          descricao: inv.nomeInvestimento || inv.descricao,
          valor: inv.valorAplicado || inv.valor,
          data: inv.dataAplicacao || inv.data,
          categoria: inv.tipo || inv.categoria,
          // Manter campos originais para compatibilidade
          nomeInvestimento: inv.nomeInvestimento,
          valorAplicado: inv.valorAplicado,
          dataAplicacao: inv.dataAplicacao,
          tipo: inv.tipo
        }));
        
        console.log('✅ Investimentos normalizados:', investimentosNormalizados);
        return investimentosNormalizados;
      } else {
        // Fallback: buscar todos (não deveria acontecer se estiver logado)
        console.log('⚠️ Usuário não encontrado, buscando todos os investimentos');
        const response = await api.get('/investimentos');
        
        // Mapear campos do backend para o frontend
        const investimentosNormalizados = response.data.map(inv => ({
          id: inv.id,
          descricao: inv.nomeInvestimento || inv.descricao,
          valor: inv.valorAplicado || inv.valor,
          data: inv.dataAplicacao || inv.data,
          categoria: inv.tipo || inv.categoria,
          nomeInvestimento: inv.nomeInvestimento,
          valorAplicado: inv.valorAplicado,
          dataAplicacao: inv.dataAplicacao,
          tipo: inv.tipo
        }));
        
        return investimentosNormalizados;
      }
    } catch (error) {
      console.error('❌ Erro ao buscar investimentos:', error);
      // Se der erro na busca por usuário, tenta buscar todos
      if (error.response?.status === 404 || error.response?.status === 500) {
        console.log('📊 Tentando buscar todos os investimentos como fallback...');
        const response = await api.get('/investimentos');
        
        // Mapear campos também no fallback
        const investimentosNormalizados = response.data.map(inv => ({
          id: inv.id,
          descricao: inv.nomeInvestimento || inv.descricao,
          valor: inv.valorAplicado || inv.valor,
          data: inv.dataAplicacao || inv.data,
          categoria: inv.tipo || inv.categoria,
          nomeInvestimento: inv.nomeInvestimento,
          valorAplicado: inv.valorAplicado,
          dataAplicacao: inv.dataAplicacao,
          tipo: inv.tipo
        }));
        
        return investimentosNormalizados;
      }
      throw error;
    }
  },

  // Criar novo investimento
  criarInvestimento: async investimento => {
    // Pegar usuário logado do localStorage
    const userData = localStorage.getItem('fintechUser');
    let usuarioId = 1; // fallback
    
    if (userData) {
      const user = JSON.parse(userData);
      usuarioId = user.id;
      console.log('👤 Usuário logado encontrado:', user);
    } else {
      console.log('⚠️ Nenhum usuário logado encontrado, usando fallback ID 1');
    }
    
    console.log('💰 Criando investimento para usuário:', usuarioId);
    const investimentoData = {
      descricao: investimento.descricao,
      valor: investimento.valorInvestido, // Mapeando valorInvestido para valor
      data: investimento.dataInvestimento, // Mapeando dataInvestimento para data
      categoria: investimento.tipo, // Mapeando tipo para categoria
      usuario: { id: usuarioId } // OBRIGATÓRIO enviar o usuário
    };
    const response = await api.post('/investimentos', investimentoData);
    return response.data;
  },

  // Atualizar investimento
  atualizarInvestimento: async (id, investimento) => {
    // Pegar usuário logado do localStorage
    const userData = localStorage.getItem('fintechUser');
    let usuarioId = 1; // fallback
    
    if (userData) {
      const user = JSON.parse(userData);
      usuarioId = user.id;
    }
    
    console.log('✏️ Atualizando investimento para usuário:', usuarioId);
    const investimentoData = {
      descricao: investimento.descricao,
      valor: investimento.valorInvestido, // Mapeando valorInvestido para valor
      data: investimento.dataInvestimento, // Mapeando dataInvestimento para data
      categoria: investimento.tipo, // Mapeando tipo para categoria
      usuario: { id: usuarioId } // OBRIGATÓRIO enviar o usuário
    };
    const response = await api.put(`/investimentos/${id}`, investimentoData);
    return response.data;
  },

  // Deletar investimento
  deletarInvestimento: async id => {
    await api.delete(`/investimentos/${id}`);
  },

  // Buscar investimento por ID
  buscarInvestimentoPorId: async id => {
    const response = await api.get(`/investimentos/${id}`);
    return response.data;
  },

  // Buscar investimentos por usuário
  buscarInvestimentosPorUsuario: async usuarioId => {
    const response = await api.get(`/investimentos/usuario/${usuarioId}`);
    return response.data;
  },
};
