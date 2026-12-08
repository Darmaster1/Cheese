import type { BoardItemOption } from '../data/cheeses';

interface BoardGraphicProps {
  shape: BoardItemOption['shape'];
  size?: number;
}

export function CheeseGraphic({ shape, size = 64 }: BoardGraphicProps) {
  switch (shape) {
    case 'brie-wedge':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M12 48 L66 26 L70 42 L14 62 Z" fill="#F4E3B2" stroke="#C8B68E" strokeWidth="1.5" />
          <path d="M12 48 L44 18 L66 26 Z" fill="#FFFDF8" stroke="#DDD2BE" strokeWidth="1.5" />
          <path d="M14 62 L70 42 L70 46 L14 66 Z" fill="#FFFDF8" stroke="#D8CEBA" strokeWidth="1.2" />
          <circle cx="38" cy="44" r="2.2" fill="#E6CF96" />
          <circle cx="52" cy="39" r="1.6" fill="#E6CF96" />
        </svg>
      );
    case 'washed-round':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <ellipse cx="40" cy="48" rx="26" ry="13" fill="#D57D39" stroke="#A65822" strokeWidth="1.5" />
          <path d="M14 36 L14 48 C14 55 25.6 61 40 61 C54.4 61 66 55 66 48 L66 36 Z" fill="#D57D39" stroke="#A65822" strokeWidth="1.5" />
          <ellipse cx="40" cy="36" rx="26" ry="13" fill="#E89A54" stroke="#B66329" strokeWidth="1.5" />
          <ellipse cx="40" cy="36" rx="19" ry="8" fill="#F2BA7D" opacity="0.55" />
        </svg>
      );
    case 'blue-wedge':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M14 54 L66 32 L66 50 L14 66 Z" fill="#F4F1E8" stroke="#C8C1B2" strokeWidth="1.5" />
          <path d="M14 54 L42 18 L66 32 Z" fill="#FAF7F0" stroke="#C8C1B2" strokeWidth="1.5" />
          <path d="M27 52 C32 45, 36 47, 40 42" stroke="#455F75" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M44 46 C49 41, 53 43, 57 38" stroke="#455F75" strokeWidth="2" strokeLinecap="round" />
          <path d="M35 36 C40 31, 45 33, 49 28" stroke="#455F75" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="32" cy="56" r="1.8" fill="#455F75" />
          <circle cx="52" cy="46" r="1.5" fill="#455F75" />
        </svg>
      );
    case 'stilton-wedge':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M18 24 L62 20 L62 56 L18 62 Z" fill="#EFE8D4" stroke="#B6A58A" strokeWidth="1.5" />
          <path d="M62 20 L68 24 L68 58 L62 56 Z" fill="#9E896E" stroke="#7E6B53" strokeWidth="1.2" />
          <path d="M26 36 C33 34, 35 42, 43 39" stroke="#3E586D" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M30 49 C38 46, 44 52, 52 46" stroke="#3E586D" strokeWidth="2" strokeLinecap="round" />
          <path d="M42 29 C48 28, 52 33, 56 30" stroke="#3E586D" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'alpine-wedge':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M12 52 L66 28 L68 46 L14 64 Z" fill="#F2D27A" stroke="#C59C43" strokeWidth="1.5" />
          <path d="M12 52 L44 20 L66 28 Z" fill="#F8DF98" stroke="#C59C43" strokeWidth="1.5" />
          <path d="M66 28 L68 46 L60 49 L59 31 Z" fill="#A67432" />
          <circle cx="36" cy="48" r="1.5" fill="#DFB755" />
          <circle cx="48" cy="42" r="2" fill="#DFB755" />
        </svg>
      );
    case 'grana-shard':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M18 54 L36 22 L62 32 L54 58 L28 62 Z" fill="#F3DC96" stroke="#C9A858" strokeWidth="1.5" />
          <path d="M36 22 L48 38 L28 62" stroke="#DFC06E" strokeWidth="1.2" />
          <circle cx="42" cy="46" r="1.4" fill="#FFFDF8" />
          <circle cx="34" cy="42" r="1.2" fill="#FFFDF8" />
          <circle cx="50" cy="40" r="1.3" fill="#FFFDF8" />
        </svg>
      );
    case 'manchego-slice':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M16 52 L64 30 L64 46 L16 62 Z" fill="#EFE4C4" stroke="#B6A47E" strokeWidth="1.5" />
          <path d="M16 52 L44 22 L64 30 Z" fill="#F7EED5" stroke="#B6A47E" strokeWidth="1.5" />
          <path d="M64 30 L68 33 L68 48 L64 46 Z" fill="#6E5B43" />
          <path d="M64 35 L68 38 M64 40 L68 43" stroke="#9B8669" strokeWidth="1" />
        </svg>
      );
    case 'gouda-wedge':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M14 52 L64 28 L66 46 L16 64 Z" fill="#E39D3B" stroke="#B3701C" strokeWidth="1.5" />
          <path d="M14 52 L42 20 L64 28 Z" fill="#EEB257" stroke="#B3701C" strokeWidth="1.5" />
          <path d="M64 28 L68 31 L69 47 L66 46 Z" fill="#3B3126" />
          <circle cx="39" cy="48" r="1.4" fill="#FFF4D8" />
          <circle cx="50" cy="41" r="1.3" fill="#FFF4D8" />
        </svg>
      );
    case 'goat-log':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <ellipse cx="40" cy="54" rx="20" ry="9" fill="#E9E3D7" stroke="#C5BBA8" strokeWidth="1.5" />
          <path d="M20 30 L20 54 C20 59 29 63 40 63 C51 63 60 59 60 54 L60 30 Z" fill="#F7F4EC" stroke="#C5BBA8" strokeWidth="1.5" />
          <ellipse cx="40" cy="30" rx="20" ry="9" fill="#FFFDF8" stroke="#C5BBA8" strokeWidth="1.5" />
          <path d="M25 39 C33 42, 47 42, 55 39" stroke="#DED6C6" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'burrata-round':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <ellipse cx="40" cy="46" rx="24" ry="18" fill="#FFFDF8" stroke="#DED7C8" strokeWidth="1.6" />
          <path d="M31 28 C33 22, 47 22, 49 28 C44 31, 36 31, 31 28 Z" fill="#F9F6EE" stroke="#DED7C8" strokeWidth="1.5" />
          <path d="M28 45 C33 50, 47 50, 52 45" stroke="#EFEAE0" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'honeycomb':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M18 34 L44 22 L62 34 L56 56 L26 58 Z" fill="#E3A331" stroke="#A66B14" strokeWidth="1.5" />
          <path d="M30 35 L35 32 L40 35 L40 41 L35 44 L30 41 Z" fill="#F5C453" stroke="#C4831D" strokeWidth="1" />
          <path d="M40 35 L45 32 L50 35 L50 41 L45 44 L40 41 Z" fill="#F5C453" stroke="#C4831D" strokeWidth="1" />
          <path d="M35 44 L40 41 L45 44 L45 50 L40 53 L35 50 Z" fill="#F5C453" stroke="#C4831D" strokeWidth="1" />
          <path d="M52 48 C56 54, 53 62, 48 61 C44 60, 47 53, 52 48 Z" fill="#EBA935" />
        </svg>
      );
    case 'figs':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M28 24 C28 19, 34 19, 34 24 C40 30, 44 42, 34 52 C24 58, 16 48, 20 36 C22 30, 26 27, 28 24 Z" fill="#5A3950" stroke="#3D2435" strokeWidth="1.4" />
          <ellipse cx="48" cy="46" rx="14" ry="16" transform="rotate(-18 48 46)" fill="#F3D8D0" stroke="#5A3950" strokeWidth="3.2" />
          <ellipse cx="48" cy="46" rx="9" ry="11" transform="rotate(-18 48 46)" fill="#C9595D" />
          <circle cx="46" cy="44" r="1.2" fill="#FBE6C2" />
          <circle cx="51" cy="48" r="1.2" fill="#FBE6C2" />
          <circle cx="48" cy="51" r="1.1" fill="#FBE6C2" />
        </svg>
      );
    case 'walnuts':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M22 44 C18 32, 30 24, 38 30 C44 26, 56 32, 52 44 C49 52, 42 54, 37 50 C32 54, 25 52, 22 44 Z" fill="#C79963" stroke="#7A562C" strokeWidth="1.5" />
          <path d="M37 31 L37 49 M27 36 C31 39, 31 44, 27 46 M47 36 C43 39, 43 44, 47 46" stroke="#8C6437" strokeWidth="1.3" strokeLinecap="round" />
          <ellipse cx="55" cy="52" rx="10" ry="8" fill="#B5854D" stroke="#7A562C" strokeWidth="1.4" />
        </svg>
      );
    case 'quince':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M18 44 L44 30 L60 40 L34 56 Z" fill="#B6493E" stroke="#7E2B23" strokeWidth="1.5" />
          <path d="M18 44 L34 56 L34 65 L18 53 Z" fill="#8E3229" stroke="#68211B" strokeWidth="1.3" />
          <path d="M34 56 L60 40 L60 49 L34 65 Z" fill="#9D392F" stroke="#68211B" strokeWidth="1.3" />
        </svg>
      );
    case 'cornichons':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M20 50 C24 38, 38 28, 50 24 C54 23, 57 27, 54 31 C45 38, 33 48, 25 54 C21 56, 18 53, 20 50 Z" fill="#5D7B4A" stroke="#3B522D" strokeWidth="1.5" />
          <path d="M34 58 C38 48, 49 40, 59 38 C63 37, 65 41, 61 44 C53 50, 44 58, 38 61 C35 62, 33 60, 34 58 Z" fill="#6D8C57" stroke="#3B522D" strokeWidth="1.5" />
          <circle cx="38" cy="39" r="1.2" fill="#3B522D" />
          <circle cx="48" cy="49" r="1.2" fill="#3B522D" />
        </svg>
      );
    case 'crostini':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <ellipse cx="35" cy="44" rx="20" ry="12" transform="rotate(-14 35 44)" fill="#EAD2A4" stroke="#9B6E34" strokeWidth="2" />
          <ellipse cx="48" cy="48" rx="18" ry="11" transform="rotate(8 48 48)" fill="#F3DFB8" stroke="#9B6E34" strokeWidth="2" />
          <circle cx="44" cy="47" r="1.5" fill="#C9A875" />
          <circle cx="52" cy="50" r="1.2" fill="#C9A875" />
        </svg>
      );
    case 'apple':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M22 46 C20 30, 34 22, 46 28 C58 34, 58 50, 44 56 C32 60, 24 54, 22 46 Z" fill="#C94B3F" stroke="#8C2B22" strokeWidth="1.5" />
          <path d="M28 45 C27 34, 36 27, 45 31 C53 35, 53 47, 43 52 C34 55, 29 50, 28 45 Z" fill="#FAF4DF" />
          <circle cx="39" cy="41" r="1.2" fill="#5C3D28" />
          <path d="M40 24 L43 16" stroke="#5C3D28" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'prosciutto':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M16 44 C26 32, 44 36, 58 26 C64 32, 62 46, 48 52 C34 58, 22 52, 16 44 Z" fill="#D5736C" stroke="#9E4842" strokeWidth="1.4" />
          <path d="M22 45 C32 38, 45 41, 56 33" stroke="#F8EAE3" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M26 50 C36 44, 48 47, 57 40" stroke="#F8EAE3" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export function HeroWheelGraphic() {
  return (
    <svg viewBox="0 0 420 420" fill="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
      <circle cx="210" cy="210" r="190" stroke="#D8CCB6" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="210" cy="210" r="146" fill="#F4EAD5" stroke="#C8B28B" strokeWidth="1.5" />
      <circle cx="210" cy="210" r="134" stroke="#E2D1B0" strokeWidth="1" />
      <path d="M210 210 L345 148 A148 148 0 0 1 350 264 Z" fill="#FAF7F0" stroke="#C8B28B" strokeWidth="1.5" />
      <g transform="translate(26, -8)">
        <path d="M220 214 L348 156 A140 140 0 0 1 352 262 Z" fill="#F2D78F" stroke="#B87924" strokeWidth="1.5" />
        <circle cx="288" cy="204" r="8" fill="#FAF7F0" opacity="0.65" />
        <circle cx="315" cy="225" r="5" fill="#FAF7F0" opacity="0.65" />
        <circle cx="268" cy="222" r="4" fill="#FAF7F0" opacity="0.65" />
      </g>
      <circle cx="152" cy="175" r="10" fill="#FAF7F0" opacity="0.55" />
      <circle cx="195" cy="280" r="14" fill="#FAF7F0" opacity="0.55" />
      <circle cx="138" cy="240" r="6" fill="#FAF7F0" opacity="0.55" />
    </svg>
  );
}
