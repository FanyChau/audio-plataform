import './App.css'
import { useState } from 'react';
import { ListenerPage } from './presentation/pages/listener/ListenerPage';
import { CreatorPage } from './presentation/pages/creator/CreatorPage';
import { MockAudioRepository } from './data/repositories/MockAudioRepository';

//Instancia UNICA partilhada por toda a aplicacao
const audioRepository = new MockAudioRepository();

function App() {
  const [paginaAtual, setPaginaAtual] = useState<'listener' | 'creator'>('listener');
  return (
    <div>
      {/* Barra de Navegacao Simples */}
      <nav style={{
        display: 'flex',
        gap: '12px',
        padding: '16px 24px',
        backgroundColor: '#000',
        borderBottom: '1px solid #282828'
      }}>
        <button
          onClick={() => setPaginaAtual('listener')}
          style={{
            padding: '8px 16px',
            borderRadius: '20px',
            border: 'none',
            backgroundColor: paginaAtual === 'listener' ? '#1ed760' : '#282828',
            color: paginaAtual === 'listener' ? '#000' : '#fff',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}>
            Area do Ouvinte
          </button>

          <button
            onClick={() => setPaginaAtual('creator')}
            style={{
              padding: '8px 16px',
              borderRadius: '20px', 
              border: 'none',
              backgroundColor: paginaAtual === 'creator' ? '#1ed760' : '#282828',
              color: paginaAtual === 'creator' ? '#000' : '#fff',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            Painel do Criador
          </button>
      </nav>

      {/* Renderizacao Condicional da Pagina*/}
      {paginaAtual === 'listener' ? (
        <ListenerPage repository={audioRepository} />
      ) : (
      <CreatorPage repository={audioRepository} />
      )}
    </div>
  );
}

export default App
