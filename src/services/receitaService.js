import api from './api';

export const receitaService = {
  // Buscar todas as receitas do usuário
  buscarReceitas: async () => {
    try {
      // Pegar usuário logado para filtrar apenas suas receitas
      const userData = localStorage.getItem('fintechUser');
      if (userData) {
        const user = JSON.parse(userData);
        console.log('📊 Buscando receitas do usuário:', user.id);
        const response = await api.get(`/receitas/usuario/${user.id}`);
        return response.data;
      } else {
        // Fallback: buscar todas (não deveria acontecer se estiver logado)
        console.log('⚠️ Usuário não encontrado, buscando todas as receitas');
        const response = await api.get('/receitas');
        return response.data;
      }
    } catch (error) {
      console.error('❌ Erro ao buscar receitas:', error);
      // Se der erro na busca por usuário, tenta buscar todas
      if (error.response?.status === 404 || error.response?.status === 500) {
        console.log('📊 Tentando buscar todas as receitas como fallback...');
        const response = await api.get('/receitas');
        return response.data;
      }
      throw error;
    }
  },

  // Criar nova receita
  criarReceita: async receita => {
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
    
    console.log('💰 Criando receita para usuário:', usuarioId);
    const receitaData = {
      descricao: receita.descricao,
      valor: receita.valor,
      data: receita.data,
      categoria: receita.categoria,
      usuario: { id: usuarioId } // OBRIGATÓRIO enviar o usuário
    };
    
    console.log('📤 Dados enviados para o backend:', JSON.stringify(receitaData, null, 2));
    
    try {
      const response = await api.post('/receitas', receitaData);
      console.log('✅ Receita criada com sucesso:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Erro detalhado ao criar receita:');
      console.error('Status:', error.response?.status);
      console.error('Status Text:', error.response?.statusText);
      console.error('Response Data:', error.response?.data);
      console.error('Request Data que foi enviado:', receitaData);
      console.error('Full Error:', error);
      
      // Se for erro 500, mostrar informações específicas
      if (error.response?.status === 500) {
        console.error('🚨 ERRO 500 - Problema no servidor:');
        console.error('Verifique se o usuário ID', usuarioId, 'existe no banco');
        console.error('Verifique os logs do backend no IntelliJ');
      }
      
      throw error;
    }
  },

  // Atualizar receita
  atualizarReceita: async (id, receita) => {
    // Pegar usuário logado do localStorage
    const userData = localStorage.getItem('fintechUser');
    let usuarioId = 1; // fallback
    
    if (userData) {
      const user = JSON.parse(userData);
      usuarioId = user.id;
    }
    
    console.log('✏️ Atualizando receita para usuário:', usuarioId);
    const receitaData = {
      descricao: receita.descricao,
      valor: receita.valor,
      data: receita.data,
      categoria: receita.categoria,
      usuario: { id: usuarioId } // OBRIGATÓRIO enviar o usuário
    };
    const response = await api.put(`/receitas/${id}`, receitaData);
    return response.data;
  },

  // Deletar receita
  deletarReceita: async id => {
    await api.delete(`/receitas/${id}`);
  },

  // Buscar receita por ID
  buscarReceitaPorId: async id => {
    const response = await api.get(`/receitas/${id}`);
    return response.data;
  },

  // Buscar receitas por usuário
  buscarReceitasPorUsuario: async usuarioId => {
    const response = await api.get(`/receitas/usuario/${usuarioId}`);
    return response.data;
  },
};
