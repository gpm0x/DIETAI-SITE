import { useState } from 'react';
import { VIDEO_DEMO } from './constantes';

/**
 * O MP4 tem 54 MB. Ele só é requisitado depois do clique: antes disso a página
 * carrega apenas o poster em WebP (33 KB), que é um frame do próprio vídeo
 * (t = 2:13). Poster e vídeo usam a mesma proporção, então o play não desloca
 * o layout.
 */
export default function VideoDemonstracao() {
  const [tocando, setTocando] = useState(false);

  return (
    <div className="video-moldura">
      {tocando ? (
        <video
          className="video-peca"
          src="/dietAI.mp4"
          poster="/app/video-poster.webp"
          width={VIDEO_DEMO.largura}
          height={VIDEO_DEMO.altura}
          controls
          autoPlay
          playsInline
        >
          Seu navegador não reproduz vídeo. O arquivo está em /dietAI.mp4.
        </video>
      ) : (
        <button
          type="button"
          className="video-capa"
          onClick={() => setTocando(true)}
          aria-label="Reproduzir a gravação de tela do dietAI, 2 minutos e 15 segundos"
        >
          <img
            className="video-peca"
            src="/app/video-poster.webp"
            width={VIDEO_DEMO.largura}
            height={VIDEO_DEMO.altura}
            alt="Tela inicial do DietAI com o plano de hoje: quarta-feira, 2 de 4 refeições concluídas, 738 de 1287 kcal e a próxima refeição às 16:30"
            loading="lazy"
            decoding="async"
          />
          <span className="video-play" aria-hidden="true">
            &#9654;
          </span>
        </button>
      )}
    </div>
  );
}
