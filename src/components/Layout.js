import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import styled from 'styled-components';
import {
  FiHome,
  FiDollarSign,
  FiTrendingUp,
  FiTrendingDown,
  FiLogOut,
  FiUser,
} from 'react-icons/fi';

const LayoutContainer = styled.div`
  display: flex;
  min-height: 100vh;
`;

const Sidebar = styled.nav`
  width: 250px;
  background: #2d3748;
  color: white;
  padding: 1rem;
  box-shadow: 2px 0 4px rgba(0, 0, 0, 0.1);
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 2rem;
  text-align: center;
  color: #667eea;
`;

const NavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const NavItem = styled.li`
  margin-bottom: 0.5rem;
`;

const NavLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: white;
  text-decoration: none;
  padding: 0.75rem 1rem;
  border-radius: 5px;
  transition: background-color 0.2s;

  &:hover {
    background-color: #4a5568;
  }

  &.active {
    background-color: #667eea;
  }
`;

const MainContent = styled.main`
  flex: 1;
  background-color: #f7fafc;
`;

const Header = styled.header`
  background: white;
  padding: 1rem 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const LogoutButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #e53e3e;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background: #c53030;
  }
`;

const Content = styled.div`
  padding: 2rem;
`;

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = path => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <LayoutContainer>
      <Sidebar>
        <Logo>💰 Mais Dindin</Logo>
        <NavList>
          <NavItem>
            <NavLink to="/dashboard" className={isActive('/dashboard')}>
              <FiHome />
              Dashboard
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink to="/receitas" className={isActive('/receitas')}>
              <FiTrendingUp />
              Receitas
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink to="/despesas" className={isActive('/despesas')}>
              <FiTrendingDown />
              Despesas
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink to="/investimentos" className={isActive('/investimentos')}>
              <FiDollarSign />
              Investimentos
            </NavLink>
          </NavItem>
        </NavList>
      </Sidebar>

      <MainContent>
        <Header>
          <h1>Bem-vindo(a) ao Mais Dindin</h1>
          <UserInfo>
            <div
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <FiUser />
              <span>{user?.nome}</span>
            </div>
            <LogoutButton onClick={handleLogout}>
              <FiLogOut />
              Sair
            </LogoutButton>
          </UserInfo>
        </Header>
        <Content>{children}</Content>
      </MainContent>
    </LayoutContainer>
  );
};

export default Layout;
