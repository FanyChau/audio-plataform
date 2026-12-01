import type { Audio } from '../../domain/entities/Audio';

interface CardAudioProps {
    audio: Audio;
}

const IMAGEM_PADRAO = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&q=80';

export function CardAudio ({ audio }: CardAudioProps){
    //Converte Segundos em minutos (ex: 1800s -> 30min)
    const duracaoEmMinutos = Math.floor((audio.duracaoEmSegundos || 0) / 60);

    return (
        <div style={{
            border: '1px solid #282828',
            borderRadius: '8px',
            padding: '16px',
            width: '200px',
            backgroundColor: '#181818',
            color: '#fff',
            fontFamily: 'sans-serif',
            textAlign: 'left',
        }}>
            <img
                src={audio.capaUrl || IMAGEM_PADRAO}
                alt={audio.titulo}
                onError={(e) => {
                    const imagem = e.currentTarget;
                    imagem.onerror = null;
                    imagem.src = IMAGEM_PADRAO;
                }}
                style={{ width: '100%', borderRadius: '6px', height: '140px', objectFit: 'cover'}}
            />

            <h3 style={{ margin: '12px 0 4px 0', fontSize: '1rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
            {audio.titulo}
            </h3>

            <p style={{ margin: 0, color: "#b3b3b3", fontSize:       '0.85rem'}}>{audio.artista}</p>

            <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontSize: '0.75rem', color: '#888'}}>
            <span style={{ textTransform: 'uppercase', fontWeight: 'bold'}}>{audio.categoria}</span> 
            <span>{duracaoEmMinutos} min</span>
            </div>
    </div>        
    );
}