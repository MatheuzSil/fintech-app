import api from './api';

export const despesaService = {
  // Buscar todas as despesas do usuário logado
  buscarDespesas: async () => {
    try {
      // Primeiro tenta buscar despesas do usuário específico se tiver o ID
      const userData = localStorage.getItem('fintechUser');
      if (userData) {
        const user = JSON.parse(userData);
        console.log('📊 Buscando despesas do usuário:', user.id);
        const response = await api.get(`/despesas/usuario/${user.id}`);
        return response.data;
      } else {
        // Fallback: buscar todas (útil durante desenvolvimento)
        console.log('📊 Buscando todas as despesas (fallback)');
        const response = await api.get('/despesas');
        return response.data;
      }
    } catch (error) {
      console.error('❌ Erro ao buscar despesas:', error);
      // Se der erro específico, tenta buscar todas as despesas
      if (error.response?.status === 404 || error.response?.status === 500) {
        console.log('📊 Tentando buscar todas as despesas...');
        const response = await api.get('/despesas');
        return response.data;
      }
      throw error;
    }
  },

  // Criar nova despesa
  criarDespesa: async despesa => {
    // Pegar o usuário logado do localStorage
    const userData = localStorage.getItem('fintechUser');
    let usuarioId = 1; // fallback
    
    if (userData) {
      const user = JSON.parse(userData);
      usuarioId = user.id;
      console.log('👤 Usuário logado encontrado:', user);
    } else {
      console.log('⚠️ Nenhum usuário logado encontrado, usando fallback ID 1');
    }
    
    console.log('💰 Criando despesa para usuário:', usuarioId);
    const despesaData = {
      ...despesa,
      usuario: { id: usuarioId },
    };
    
    console.log('📤 Dados enviados para o backend:', JSON.stringify(despesaData, null, 2));
    
    try {
      const response = await api.post('/despesas', despesaData);
      console.log('✅ Despesa criada com sucesso:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Erro detalhado ao criar despesa:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
        message: error.message
      });
      throw error;
    }
  },

  // Atualizar despesa
  atualizarDespesa: async (id, despesa) => {
    // Pegar o usuário logado do localStorage
    const userData = localStorage.getItem('fintechUser');
    let usuarioId = 1; // fallback
    
    if (userData) {
      const user = JSON.parse(userData);
      usuarioId = user.id;
    }
    
    console.log('✏️ Atualizando despesa para usuário:', usuarioId);
    const despesaData = {
      ...despesa,
      usuario: { id: usuarioId },
    };
    const response = await api.put(`/despesas/${id}`, despesaData);
    return response.data;
  },

  // Deletar despesa
  deletarDespesa: async id => {
    await api.delete(`/despesas/${id}`);
  },

  // Buscar despesa por ID
  buscarDespesaPorId: async id => {
    const response = await api.get(`/despesas/${id}`);
    return response.data;
  },

  // Buscar despesas por usuário
  buscarDespesasPorUsuario: async usuarioId => {
    const response = await api.get(`/despesas/usuario/${usuarioId}`);
    return response.data;
  },
};
