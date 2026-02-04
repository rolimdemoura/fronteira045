import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FaIcons from 'react-icons/fa';
import styles from './Board.module.css'; // Usando CSS Modules

// URL de placeholder para a imagem de fundo do mapa
// Recomendo substituir por uma imagem customizada que represente a fronteira
// de forma mais artística ou esquemática, para o layout de "mapa livre".
const MAP_BACKGROUND = 'https://i.imgur.com/uG9p1rQ.jpeg'; // Revertendo para a imagem anterior (placeholder)

// Mapeamento de avatares para componentes React-Icons
const AvatarComponents = {
  FaUserNinja: FaIcons.FaUserNinja,
  FaUserTie: FaIcons.FaUserTie,
  FaUserSecret: FaIcons.FaUserSecret,
  FaUserAstronaut: FaIcons.FaUserAstronaut,
  FaUserRobot: FaIcons.FaUserRobot,
};

const Board = ({ G, ctx, moves, playerID }) => {
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [globalToast, setGlobalToast] = useState(null); // Para mensagens globais

  // Efeito para exibir notificações de apreensão (apenas para o jogador afetado)
  useEffect(() => {
    const playerNotification = G.notifications.find(n => n.playerID === playerID);
    if (playerNotification && playerNotification.type === 'apprehended') {
      setNotificationMessage(playerNotification.message);
      setShowNotification(true);
      const timer = setTimeout(() => setShowNotification(false), 5000);
      return () => clearTimeout(timer);
    } else {
      setShowNotification(false); // Esconde se não houver notificação ativa para o jogador
    }
  }, [G.notifications, playerID]);

  // Efeito para exibir mensagens globais (para todos os jogadores)
  useEffect(() => {
    if (G.globalMessage) {
      setGlobalToast(G.globalMessage);
      const timer = setTimeout(() => setGlobalToast(null), 3000); // Global message disappears after 3s
      return () => clearTimeout(timer);
    }
  }, [G.globalMessage]);


  // Função para determinar se a ação de compra é válida
  const canBuyElectronics = () => {
    const currentPlayer = G.players[playerID];
    return ctx.currentPlayer === playerID && currentPlayer.location === 'CDE' && currentPlayer.money >= 200;
  };

  const canBuyIllegalCargo = () => {
    const currentPlayer = G.players[playerID];
    return ctx.currentPlayer === playerID && currentPlayer.location === 'CDE' && currentPlayer.money >= 800;
  };

  // Objeto para mapear a localização para uma posição visual (layout de mapa livre)
  const getLocationStyle = (location) => {
    switch (location) {
      case 'CDE': return { left: '18%', top: '40%' }; // Ajustado para melhor visual no mapa livre
      case 'Ponte': return { left: '50%', top: '25%' }; // Ajustado
      case 'Foz': return { left: '78%', top: '50%' }; // Ajustado
      default: return {};
    }
  };

  // Cores dinâmicas para os tokens dos jogadores (para não ficarem todos iguais no novo estilo)
  const playerColors = ['#00BFFF', '#FF69B4', '#FFD700', '#ADFF2F']; // Azul Céu, Rosa Choque, Ouro, Verde Amarelo
  const getPlayerColor = (id) => playerColors[parseInt(id, 10) % playerColors.length];

  return (
    <div className={styles.boardContainer} style={{ backgroundImage: `url(${MAP_BACKGROUND})` }}>
      {/* Overlay para suavizar a imagem de fundo e melhorar contraste */}
      <div className={styles.boardOverlay}></div>

      {/* Global Toast Message */}
      <AnimatePresence>
        {globalToast && (
          <motion.div
            className={styles.globalToast}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {globalToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notificação de apreensão (modal para o jogador afetado) */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            className={styles.notificationModal}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          >
            <p>{notificationMessage}</p>
            <motion.button
              onClick={() => setShowNotification(false)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={styles.closeButton}
            >
              OK
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Título do Jogo */}
      <motion.h1 
        className={styles.gameTitle}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
      >
        Fronteira 045
      </motion.h1>

      {/* Áreas do mapa (zonas) */}
      <div className={styles.mapZones}> {/* Voltou a ser o container para posicionamento absoluto */}
        {['CDE', 'Ponte', 'Foz'].map((zoneName) => (
          <motion.div
            key={zoneName}
            className={`${styles.zone} ${G.players[playerID].location === zoneName ? styles.currentZone : ''}`}
            onClick={() => moves.travel(zoneName)}
            whileHover={{ scale: 1.03, boxShadow: '0 0 20px rgba(0, 191, 255, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            style={getLocationStyle(zoneName)} // Aplica estilo de posicionamento absoluto
          >
            <span className={styles.zoneLabel}>{zoneName}</span>
            {zoneName === 'CDE' && (
              <div className={styles.shopPanel}>
                <h3>Shopping CDE</h3>
                <motion.button
                  onClick={(e) => { e.stopPropagation(); moves.buyElectronics(); }}
                  disabled={!canBuyElectronics()}
                  whileHover={canBuyElectronics() ? { scale: 1.05 } : {}}
                  whileTap={canBuyElectronics() ? { scale: 0.95 } : {}}
                  className={styles.shopButton}
                >
                  Comprar Eletrônicos ($200)
                </motion.button>
                <motion.button
                  onClick={(e) => { e.stopPropagation(); moves.buyIllegalCargo(); }}
                  disabled={!canBuyIllegalCargo()}
                  whileHover={canBuyIllegalCargo() ? { scale: 1.05 } : {}}
                  whileTap={canBuyIllegalCargo() ? { scale: 0.95 } : {}}
                  className={styles.shopButton_illegal}
                >
                  Comprar Carga Pesada ($800)
                </motion.button>
              </div>
            )}
          </motion.div>
        ))}

        {/* Tokens dos jogadores */}
        {Object.values(G.players).map((player) => {
          const AvatarIcon = AvatarComponents[player.avatarId];
          const tokenColor = getPlayerColor(player.id);
          const isCurrentPlayer = player.id === ctx.currentPlayer;
          const isYourPlayer = player.id === playerID;

          return (
            <motion.div
              key={player.id}
              className={styles.playerToken}
              layout // ESSENCIAL para a transição suave de posição
              animate={getLocationStyle(player.location)} // Anima a mudança de posição absoluta
              transition={{ type: 'spring', stiffness: 150, damping: 15 }}
              style={{
                backgroundColor: tokenColor,
                borderColor: isYourPlayer ? '#4CAF50' : 'transparent', // Borda verde para o próprio jogador
                boxShadow: player.apprehended
                  ? '0 0 25px 8px rgba(255, 0, 0, 0.7)' // Vermelho vibrante para apreensão
                  : (isCurrentPlayer ? `0 0 15px 3px ${tokenColor}` : 'none'), // Brilho para o ativo
                zIndex: isCurrentPlayer ? 100 : 90,
                transform: 'translate(-50%, -50%)', // Centraliza o token na posição (left, top)
              }}
            >
              {AvatarIcon && <AvatarIcon size={30} color="#333" />}
              <span className={styles.playerName}>{player.name}</span>
            </motion.div>
          );
        })}
      </div>

      {/* Painel Inferior do Jogador Ativo */}
      <motion.div
        className={styles.playerPanel}
        initial={{ y: '100%' }}
        animate={{ y: '0%' }}
        transition={{ type: 'spring', stiffness: 50, damping: 10 }}
      >
        <div className={styles.playerInfo}>
          {AvatarComponents[G.players[playerID].avatarId] && (
            React.createElement(AvatarComponents[G.players[playerID].avatarId], {
              size: 40,
              className={styles.playerPanelAvatar}
              style={{ color: getPlayerColor(playerID) }} // Avatar com a cor do jogador
            })
          )}
          <div className={styles.playerStats}>
            <span className={styles.playerName}>{G.players[playerID].name}</span>
            <span className={styles.playerMoney}>$ {G.players[playerID].money}</span>
            <span className={styles.playerLocation}>Local: {G.players[playerID].location}</span>
          </div>
        </div>
        <div className={styles.playerInventory}>
          <h4>Seu Inventário:</h4>
          {G.players[playerID].inventory && G.players[playerID].inventory.length > 0 ? (
            <ul>
              {G.players[playerID].inventory.map((item, index) => (
                <li key={index} className={item.type === 'ilegal' ? styles.illegalItem : styles.legalItem}>
                  {item.name} (${item.value})
                </li>
              ))}
            </ul>
          ) : (
            <p>Vazio</p>
          )}
        </div>
        <div className={styles.opponentSummaries}>
            <h4>Inventários Oponentes:</h4>
            {Object.values(G.players)
                .filter(p => p.id !== playerID)
                .map(opponent => (
                <p key={opponent.id} className={styles.opponentInventorySummary}>
                    {opponent.name} ({opponent.inventory.length} itens)
                </p>
            ))}
        </div>
        <motion.button
          className={styles.endTurnButton}
          onClick={() => moves.endTurn()}
          disabled={ctx.currentPlayer !== playerID}
          whileHover={ctx.currentPlayer === playerID ? { scale: 1.05 } : {}}
          whileTap={ctx.currentPlayer === playerID ? { scale: 0.95 } : {}}
        >
          Passar a Vez
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Board;