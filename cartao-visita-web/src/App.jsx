import React, { useState, useEffect } from 'react'
import CartaoVisita from './components/CartaoVisita'
import { Plus, Users, ChevronLeft, ChevronRight } from 'lucide-react'
import './App.css'

function App() {
  // Estado para gerenciar múltiplos usuários
  const [usuarios, setUsuarios] = useState([
    {
      id: 1,
      nome: 'Ana Silva',
      cargo: 'Desenvolvedora Frontend',
      inicial: 'A',
      email: 'ana.silva@email.com',
      telefone: '(11) 99999-9999',
      linkedin: 'linkedin.com/in/anasilva',
      resumo: 'Desenvolvedora apaixonada por criar experiências digitais incríveis. Especialista em React Native e design responsivo.',
      avatarImage: null
    }
  ]);
  
  const [usuarioAtual, setUsuarioAtual] = useState(0);
  const [mostrarLista, setMostrarLista] = useState(false);

  // Carregar usuários do localStorage
  useEffect(() => {
    const usuariosSalvos = localStorage.getItem('cartaoVisitaUsuarios');
    if (usuariosSalvos) {
      setUsuarios(JSON.parse(usuariosSalvos));
    }
  }, []);

  // Salvar usuários no localStorage
  const salvarUsuarios = (novosUsuarios) => {
    setUsuarios(novosUsuarios);
    localStorage.setItem('cartaoVisitaUsuarios', JSON.stringify(novosUsuarios));
  };

  // Adicionar novo usuário
  const adicionarUsuario = () => {
    const novoUsuario = {
      id: Date.now(),
      nome: 'Novo Usuário',
      cargo: 'Cargo/Profissão',
      inicial: 'N',
      email: 'email@exemplo.com',
      telefone: '(11) 00000-0000',
      linkedin: 'linkedin.com/in/seuperfil',
      resumo: 'Descreva seu perfil profissional aqui...',
      avatarImage: null
    };
    
    const novosUsuarios = [...usuarios, novoUsuario];
    salvarUsuarios(novosUsuarios);
    setUsuarioAtual(novosUsuarios.length - 1);
  };

  // Atualizar usuário atual
  const atualizarUsuario = (dadosAtualizados) => {
    const novosUsuarios = [...usuarios];
    novosUsuarios[usuarioAtual] = { ...novosUsuarios[usuarioAtual], ...dadosAtualizados };
    salvarUsuarios(novosUsuarios);
  };

  // Excluir usuário
  const excluirUsuario = (index) => {
    if (usuarios.length > 1) {
      const novosUsuarios = usuarios.filter((_, i) => i !== index);
      salvarUsuarios(novosUsuarios);
      if (usuarioAtual >= novosUsuarios.length) {
        setUsuarioAtual(novosUsuarios.length - 1);
      }
    }
  };

  // Navegar entre usuários
  const usuarioAnterior = () => {
    setUsuarioAtual(prev => prev > 0 ? prev - 1 : usuarios.length - 1);
  };

  const proximoUsuario = () => {
    setUsuarioAtual(prev => prev < usuarios.length - 1 ? prev + 1 : 0);
  };

  return (
    <div className="app-background-gradient">
      <div className="app-overlay">
        <div className="container-centralizado">
          {/* Header com controles de usuários */}
          <div className="header-centralizado">
            <div className="titulo-container">
              <h1 className="titulo-principal">
                Cartão de Visita Digital
              </h1>
              <button
                onClick={() => setMostrarLista(!mostrarLista)}
                className="btn-usuarios"
                title="Gerenciar usuários"
              >
                <Users size={20} />
              </button>
            </div>
            
            {/* Controles de navegação */}
            {usuarios.length > 1 && (
              <div className="controles-navegacao">
                <button onClick={usuarioAnterior} className="btn-navegacao">
                  <ChevronLeft size={20} />
                </button>
                <span className="contador-usuarios">
                  {usuarioAtual + 1} de {usuarios.length}
                </span>
                <button onClick={proximoUsuario} className="btn-navegacao">
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
            
            <p className="subtitulo">Conecte-se comigo profissionalmente</p>
          </div>

          {/* Lista de usuários */}
          {mostrarLista && (
            <div className="lista-usuarios">
              <div className="lista-header">
                <h3>Gerenciar Usuários</h3>
                <button onClick={adicionarUsuario} className="btn-adicionar">
                  <Plus size={16} />
                  Adicionar
                </button>
              </div>
              <div className="usuarios-grid">
                {usuarios.map((usuario, index) => (
                  <div
                    key={usuario.id}
                    className={`usuario-item ${index === usuarioAtual ? 'ativo' : ''}`}
                    onClick={() => {
                      setUsuarioAtual(index);
                      setMostrarLista(false);
                    }}
                  >
                    <div className="usuario-avatar">
                      {usuario.avatarImage ? (
                        <img src={usuario.avatarImage} alt="Avatar" />
                      ) : (
                        <span>{usuario.inicial}</span>
                      )}
                    </div>
                    <div className="usuario-info">
                      <div className="usuario-nome">{usuario.nome}</div>
                      <div className="usuario-cargo">{usuario.cargo}</div>
                    </div>
                    {usuarios.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          excluirUsuario(index);
                        }}
                        className="btn-excluir"
                        title="Excluir usuário"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Cartão de visita do usuário atual */}
          <CartaoVisita 
            usuario={usuarios[usuarioAtual]}
            onUpdate={atualizarUsuario}
          />
        </div>
      </div>
    </div>
  )
}

export default App
