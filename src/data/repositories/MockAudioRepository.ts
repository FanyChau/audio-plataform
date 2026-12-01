import type { Audio } from '../../domain/entities/Audio';
import type { AudioRepositoryProtocol } from '../protocols/AudioRepositoryProtocol';

//Lista inicial de audios simulados para testes
const MOCK_AUDIOS: Audio[] = [
    {
    id: '1',
    titulo: 'Clen Code na Pratica',
    artista: 'Podcast Dev',
    duracaoEmSegundos: 1800,
    urlFicheiro: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300&q=80',
    capaUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300&q=80',
    categoria: 'podcast',
    criadoEm: new Date()
    },
    {
        id: '2',
        titulo: 'Sintaxe e Tipos no TypeScript',
        artista: 'Aula Tech',
        duracaoEmSegundos: 900,
        urlFicheiro: 'https://images.unsplash.com/photo-1511671782779-c97d3d2a1d4?w=300&q=80',
        capaUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d2a1d4?w=300&q=80',
        categoria: 'estudo',
        criadoEm: new Date()
    }

];

export class MockAudioRepository implements AudioRepositoryProtocol {
    private audios: Audio[] = [...MOCK_AUDIOS];

    async buscarTodos(): Promise<Audio[]> {
    // Simula  o atraso natural de uma rede (3000ms)
    await new Promise((resolve) => setTimeout(resolve, 300));
    return this.audios;
    }

    async buscarPorId(id: string): Promise<Audio | null>{
        await new Promise((resolve) => setTimeout(resolve, 300));
        const audio = this.audios.find((item) => item.id === id);
        return audio || null;
    }

    async salvar(audio: Audio): Promise<void> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        this.audios.push(audio);
    }
}
