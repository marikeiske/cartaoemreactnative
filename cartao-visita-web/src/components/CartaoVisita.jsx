import React, { useState, useRef, useEffect } from 'react';
import { Mail, Phone, Linkedin, Edit3, Save, X, Camera, User } from 'lucide-react';

const CartaoVisita = ({ usuario, onUpdate }) => {
  // Estados para edição
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef(null);
  
  // Estados temporários para edição
  const [tempPerfil, setTempPerfil] = useState(usuario);

  // Atualizar tempPerfil quando o usuário mudar
  useEffect(() => {
    setTempPerfil(usuario);
    setIsEditing(false);
  }, [usuario]);

  // Funções de navegação
  const abrirEmail = () => {
    window.open(`mailto:${usuario.email}`, '_blank');
  };

  const abrirTelefone = () => {
    window.open(`tel:${usuario.telefone}`, '_blank');
  };

  const abrirLinkedIn = () => {
    window.open(`https://${usuario.linkedin}`, '_blank');
  };

  // Funções de edição
  const iniciarEdicao = () => {
    setTempPerfil(usuario);
    setIsEditing(true);
  };

  const cancelarEdicao = () => {
    setTempPerfil(usuario);
    setIsEditing(false);
  };

  const salvarEdicao = () => {
    onUpdate(tempPerfil);
    setIsEditing(false);
  };

  const handleInputChange = (campo, valor) => {
    setTempPerfil(prev => ({
      ...prev,
      [campo]: valor
    }));
  };

  // Função de upload de foto
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setTempPerfil(prev => ({
          ...prev,
          avatarImage: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="cartao-container">
      <div className="cartao">
        {/* Botões de Ação */}
        <div className="acoes-cartao">
          {!isEditing ? (
            <button 
              onClick={iniciarEdicao}
              className="btn-acao btn-editar"
              title="Editar cartão"
            >
              <Edit3 size={16} />
            </button>
          ) : (
            <div className="acoes-edicao">
              <button 
                onClick={salvarEdicao}
                className="btn-acao btn-salvar"
                title="Salvar alterações"
              >
                <Save size={16} />
              </button>
              <button 
                onClick={cancelarEdicao}
                className="btn-acao btn-cancelar"
                title="Cancelar edição"
              >
                <X size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Input oculto para upload de arquivo */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          accept="image/*"
          style={{ display: 'none' }}
        />

        {/* Seção Superior: Avatar + Nome e Cargo */}
        <div className="secao-superior">
          {/* Avatar */}
          <div className="avatar-container">
            <div className="avatar" onClick={isEditing ? triggerFileUpload : undefined}>
              {usuario.avatarImage ? (
                <img src={usuario.avatarImage} alt="Avatar" className="avatar-image" />
              ) : (
                <span className="inicial-avatar">{usuario.inicial}</span>
              )}
              {isEditing && (
                <div className="avatar-overlay">
                  <Camera size={20} />
                </div>
              )}
            </div>
          </div>
          
          {/* Informações Principais */}
          <div className="informacoes-principais">
            {isEditing ? (
              <>
                <input
                  type="text"
                  value={tempPerfil.nome}
                  onChange={(e) => handleInputChange('nome', e.target.value)}
                  className="input-edicao input-nome"
                  placeholder="Nome completo"
                />
                <input
                  type="text"
                  value={tempPerfil.cargo}
                  onChange={(e) => handleInputChange('cargo', e.target.value)}
                  className="input-edicao input-cargo"
                  placeholder="Cargo/Profissão"
                />
              </>
            ) : (
              <>
                <h1 className="nome">{usuario.nome}</h1>
                <h2 className="cargo">{usuario.cargo}</h2>
              </>
            )}
          </div>
        </div>

        {/* Seção de Contatos */}
        <div className="secao-contatos">
          <h3 className="titulo-secao">Contatos</h3>
          
          {/* Email */}
          <div className="item-contato">
            <Mail className="icone-contato" size={16} />
            <span className="label-contato">Email:</span>
            {isEditing ? (
              <input
                type="email"
                value={tempPerfil.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="input-edicao input-contato"
                placeholder="seu.email@email.com"
              />
            ) : (
              <button onClick={abrirEmail} className="valor-contato-btn">
                {usuario.email}
              </button>
            )}
          </div>
          
          {/* Telefone */}
          <div className="item-contato">
            <Phone className="icone-contato" size={16} />
            <span className="label-contato">Telefone:</span>
            {isEditing ? (
              <input
                type="tel"
                value={tempPerfil.telefone}
                onChange={(e) => handleInputChange('telefone', e.target.value)}
                className="input-edicao input-contato"
                placeholder="(11) 99999-9999"
              />
            ) : (
              <button onClick={abrirTelefone} className="valor-contato-btn">
                {usuario.telefone}
              </button>
            )}
          </div>
          
          {/* LinkedIn */}
          <div className="item-contato">
            <Linkedin className="icone-contato" size={16} />
            <span className="label-contato">LinkedIn:</span>
            {isEditing ? (
              <input
                type="text"
                value={tempPerfil.linkedin}
                onChange={(e) => handleInputChange('linkedin', e.target.value)}
                className="input-edicao input-contato"
                placeholder="linkedin.com/in/seuperfil"
              />
            ) : (
              <button onClick={abrirLinkedIn} className="valor-contato-btn">
                {usuario.linkedin}
              </button>
            )}
          </div>
        </div>

        {/* Seção de Resumo */}
        <div className="secao-resumo">
          <h3 className="titulo-secao">Sobre</h3>
          {isEditing ? (
            <textarea
              value={tempPerfil.resumo}
              onChange={(e) => handleInputChange('resumo', e.target.value)}
              className="input-edicao textarea-resumo"
              placeholder="Descreva seu perfil profissional..."
              rows={3}
            />
          ) : (
            <p className="texto-resumo">{usuario.resumo}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartaoVisita;

