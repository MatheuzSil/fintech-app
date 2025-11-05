import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const RegisterContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const RegisterCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 2rem;
  color: #333;
  font-size: 2rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Input = styled.input`
  padding: 1rem;
  border: 2px solid #e1e5e9;
  border-radius: 5px;
  font-size: 1rem;
  transition: border-color 0.3s;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const Button = styled.button`
  padding: 1rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background: #5a67d8;
  }

  &:disabled {
    background: #a0aec0;
    cursor: not-allowed;
  }
`;

const Message = styled.div`
  padding: 0.75rem;
  border-radius: 5px;
  text-align: center;
  margin-bottom: 1rem;

  &.error {
    background: #fed7d7;
    color: #c53030;
  }

  &.success {
    background: #c6f6d5;
    color: #2d7d32;
  }
`;

const LinkContainer = styled.div`
  text-align: center;
  margin-top: 1rem;

  a {
    color: #667eea;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const Register = () => {
      const [formData, setFormData] = useState({
        nome: '',
        email: '',
        cpf: '',
        senha: '',
        confirmarSenha: ''
    });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });

    // Validação do CPF
    if (formData.cpf.length !== 11 || !/^\d{11}$/.test(formData.cpf)) {
      setMessage({ text: 'CPF deve ter exatamente 11 números', type: 'error' });
      setLoading(false);
      return;
    }

    // Validação das senhas
    if (formData.senha !== formData.confirmarSenha) {
      setMessage({ text: 'As senhas não coincidem', type: 'error' });
      setLoading(false);
      return;
    }

    if (formData.senha.length < 6) {
      setMessage({
        text: 'A senha deve ter pelo menos 6 caracteres',
        type: 'error',
      });
      setLoading(false);
      return;
    }

        try {
            const result = await register(formData.nome, formData.email, formData.cpf, formData.senha);      if (result.success) {
        setMessage({ text: result.message, type: 'success' });
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        setMessage({ text: result.message, type: 'error' });
      }
    } catch (err) {
      setMessage({ text: 'Erro inesperado. Tente novamente.', type: 'error' });
    }

    setLoading(false);
  };

  return (
    <RegisterContainer>
      <RegisterCard>
        <Title>Cadastrar</Title>
        {message.text && (
          <Message className={message.type}>{message.text}</Message>
        )}

        <Form onSubmit={handleSubmit}>
          <Input
            type="text"
            name="nome"
            placeholder="Nome completo"
            value={formData.nome}
            onChange={handleChange}
            required
          />
                              <Input
                        type="email"
                        name="email"
                        placeholder="E-mail"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    <Input
                        type="text"
                        name="cpf"
                        placeholder="CPF (somente números)"
                        value={formData.cpf}
                        onChange={handleChange}
                        maxLength={11}
                        required
                    />
          <Input
            type="password"
            name="senha"
            placeholder="Senha (mínimo 6 caracteres)"
            value={formData.senha}
            onChange={handleChange}
            required
          />
          <Input
            type="password"
            name="confirmarSenha"
            placeholder="Confirmar senha"
            value={formData.confirmarSenha}
            onChange={handleChange}
            required
          />
          <Button type="submit" disabled={loading}>
            {loading ? 'Cadastrando...' : 'Cadastrar'}
          </Button>
        </Form>

        <LinkContainer>
          <p>
            Já tem uma conta? <Link to="/login">Fazer login</Link>
          </p>
        </LinkContainer>
      </RegisterCard>
    </RegisterContainer>
  );
};

export default Register;
