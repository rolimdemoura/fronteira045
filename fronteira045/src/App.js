import React from 'react';
import { Client } from 'boardgame.io/react';
import { Local } from 'boardgame.io/multiplayer';
import { Fronteira045 } from './Game'; // Usando o nome do jogo atualizado
import Board from './Board';
import './App.css'; // Para estilos globais se necessário

// Importe as fontes 'Roboto', 'Montserrat' e 'Audiowide' do Google Fonts
// Adicione no seu public/index.html ou App.css:
/*
  @import url('https://fonts.googleapis.com/css2?family=Audiowide&family=Montserrat:wght@400;700&family=Roboto:wght@300;400;700&display=swap');
*/


const Fronteira045Client = Client({ // Cliente com o nome do jogo atualizado
  game: Fronteira045, // Jogo com o nome atualizado
  board: Board,
  numPlayers: 2, // Ajuste para o número de jogadores desejado
  multiplayer: Local(), // Para jogar localmente com múltiplos clientes na mesma janela
  debug: true, // Habilita o painel de debug do boardgame.io
});

function App() {
  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#2c3e50', // Fundo principal da App.js também mais suave
    }}>
      {/* Exemplo de como usar o Client para múltiplos jogadores localmente */}
      <div style={{ flex: 1, height: '100%' }}>
        <Fronteira045Client playerID="0" />
      </div>
      <div style={{ flex: 1, height: '100%' }}>
        <Fronteira045Client playerID="1" />
      </div>
      {/* Adicione mais clients se numPlayers for maior que 2 */}
    </div>
  );
}

export default App;