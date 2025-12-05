import type { ReactNode } from 'react';
import type { Avatar as AvatarType, FaceFeatures, EquippedItems } from '../../types';
import styles from './Avatar.module.css';

interface AvatarProps {
  avatar?: AvatarType;
  size?: 'small' | 'medium' | 'large';
}

const defaultFaceFeatures: FaceFeatures = {
  face_shape: 'face_oval',
  eyes: 'eyes_normal',
  ears: 'ears_normal',
  nose: 'nose_normal',
  lips: 'lips_smile',
  chin: 'chin_normal',
  beard: 'beard_none',
};

const defaultEquipped: EquippedItems = {
  hair: 'hair_default',
  top: 'top_tshirt',
  bottom: 'bottom_jeans',
  background: 'bg_office',
};

export function Avatar({ avatar, size = 'medium' }: AvatarProps) {
  const sizeMap = {
    small: 100,
    medium: 200,
    large: 300,
  };

  const actualSize = sizeMap[size];
  const equipped = avatar?.equipped_items || defaultEquipped;
  const face = avatar?.face_features || defaultFaceFeatures;

  return (
    <div className={styles.avatarContainer} style={{ width: actualSize, height: actualSize }}>
      <svg viewBox="0 0 100 100" className={styles.avatar}>
        {/* Background */}
        <Background type={equipped.background} />
        
        {/* Body */}
        <Body />
        
        {/* Bottom (pants/skirt) */}
        <Bottom type={equipped.bottom} />
        
        {/* Top (shirt/hoodie) */}
        <Top type={equipped.top} />
        
        {/* Head with face shape */}
        <Head faceShape={face.face_shape} chin={face.chin} />
        
        {/* Ears */}
        <Ears type={face.ears} />
        
        {/* Hair (back layer for long hair) */}
        <HairBack type={equipped.hair} />
        
        {/* Nose */}
        <Nose type={face.nose} />
        
        {/* Eyes */}
        <Eyes type={face.eyes} />
        
        {/* Lips */}
        <Lips type={face.lips} />
        
        {/* Beard */}
        <Beard type={face.beard} />
        
        {/* Hair (front layer) */}
        <HairFront type={equipped.hair} />
        
        {/* Accessory */}
        <Accessory type={equipped.accessory} />
      </svg>
    </div>
  );
}

function Background({ type }: { type?: string }) {
  const colors: Record<string, string> = {
    bg_office: '#E8E8E8',
    bg_nature: '#90EE90',
    bg_space: '#191970',
    bg_castle: '#DEB887',
  };
  return <rect width="100" height="100" fill={colors[type || 'bg_office'] || '#E8E8E8'} />;
}

function Body() {
  return (
    <>
      {/* Neck */}
      <rect x="45" y="45" width="10" height="8" fill="#FFDAB9" />
      {/* Body shape */}
      <ellipse cx="50" cy="70" rx="18" ry="22" fill="#FFDAB9" />
    </>
  );
}

function Head({ faceShape, chin }: { faceShape: string; chin: string }) {
  // Base head shape varies by face_shape
  const shapes: Record<string, ReactNode> = {
    face_oval: <ellipse cx="50" cy="35" rx="15" ry="17" fill="#FFDAB9" />,
    face_round: <circle cx="50" cy="35" r="16" fill="#FFDAB9" />,
    face_square: (
      <rect x="35" y="20" width="30" height="32" rx="5" fill="#FFDAB9" />
    ),
    face_heart: (
      <path d="M50 52 Q35 45 35 30 Q35 18 50 18 Q65 18 65 30 Q65 45 50 52" fill="#FFDAB9" />
    ),
    face_long: <ellipse cx="50" cy="35" rx="13" ry="19" fill="#FFDAB9" />,
  };

  // Chin modifiers
  const chinModifiers: Record<string, ReactNode> = {
    chin_normal: null,
    chin_pointed: <path d="M43 48 L50 55 L57 48" fill="#FFDAB9" />,
    chin_round: <ellipse cx="50" cy="50" rx="8" ry="5" fill="#FFDAB9" />,
    chin_square: <rect x="42" y="47" width="16" height="6" fill="#FFDAB9" />,
  };

  return (
    <>
      {shapes[faceShape] || shapes.face_oval}
      {chinModifiers[chin]}
    </>
  );
}

function Ears({ type }: { type: string }) {
  const ears: Record<string, ReactNode> = {
    ears_normal: (
      <>
        <ellipse cx="35" cy="35" rx="3" ry="4" fill="#FFDAB9" />
        <ellipse cx="65" cy="35" rx="3" ry="4" fill="#FFDAB9" />
      </>
    ),
    ears_small: (
      <>
        <ellipse cx="36" cy="35" rx="2" ry="3" fill="#FFDAB9" />
        <ellipse cx="64" cy="35" rx="2" ry="3" fill="#FFDAB9" />
      </>
    ),
    ears_big: (
      <>
        <ellipse cx="34" cy="35" rx="4" ry="6" fill="#FFDAB9" />
        <ellipse cx="66" cy="35" rx="4" ry="6" fill="#FFDAB9" />
      </>
    ),
    ears_pointed: (
      <>
        <path d="M35 38 L35 32 L30 25 L35 30 L35 38" fill="#FFDAB9" />
        <path d="M65 38 L65 32 L70 25 L65 30 L65 38" fill="#FFDAB9" />
      </>
    ),
  };

  return ears[type] || ears.ears_normal;
}

function Eyes({ type }: { type: string }) {
  const eyes: Record<string, ReactNode> = {
    eyes_normal: (
      <>
        <ellipse cx="44" cy="33" rx="2.5" ry="3" fill="#2C1810" />
        <ellipse cx="56" cy="33" rx="2.5" ry="3" fill="#2C1810" />
        <circle cx="45" cy="32" r="0.8" fill="white" />
        <circle cx="57" cy="32" r="0.8" fill="white" />
      </>
    ),
    eyes_big: (
      <>
        <ellipse cx="44" cy="33" rx="4" ry="4.5" fill="#2C1810" />
        <ellipse cx="56" cy="33" rx="4" ry="4.5" fill="#2C1810" />
        <circle cx="45.5" cy="31.5" r="1.5" fill="white" />
        <circle cx="57.5" cy="31.5" r="1.5" fill="white" />
      </>
    ),
    eyes_small: (
      <>
        <ellipse cx="44" cy="34" rx="1.5" ry="2" fill="#2C1810" />
        <ellipse cx="56" cy="34" rx="1.5" ry="2" fill="#2C1810" />
        <circle cx="44.5" cy="33.5" r="0.5" fill="white" />
        <circle cx="56.5" cy="33.5" r="0.5" fill="white" />
      </>
    ),
    eyes_cat: (
      <>
        <path d="M41 33 Q44 30 47 33 Q44 35 41 33" fill="#2C1810" />
        <path d="M53 33 Q56 30 59 33 Q56 35 53 33" fill="#2C1810" />
        <circle cx="44.5" cy="32.5" r="0.6" fill="#90EE90" />
        <circle cx="56.5" cy="32.5" r="0.6" fill="#90EE90" />
      </>
    ),
    eyes_droopy: (
      <>
        <path d="M41 32 Q44 35 47 34" stroke="#2C1810" strokeWidth="2" fill="none" />
        <path d="M53 34 Q56 35 59 32" stroke="#2C1810" strokeWidth="2" fill="none" />
        <ellipse cx="44" cy="34" rx="2" ry="2.5" fill="#2C1810" />
        <ellipse cx="56" cy="34" rx="2" ry="2.5" fill="#2C1810" />
        <circle cx="44.5" cy="33" r="0.7" fill="white" />
        <circle cx="56.5" cy="33" r="0.7" fill="white" />
      </>
    ),
    eyes_sharp: (
      <>
        <path d="M40 34 L44 32 L48 34 L44 35 Z" fill="#2C1810" />
        <path d="M52 34 L56 32 L60 34 L56 35 Z" fill="#2C1810" />
        <circle cx="44" cy="33.5" r="0.5" fill="white" />
        <circle cx="56" cy="33.5" r="0.5" fill="white" />
      </>
    ),
  };

  return (
    <>
      {eyes[type] || eyes.eyes_normal}
      {/* Blush - always show */}
      <ellipse cx="40" cy="40" rx="3" ry="2" fill="#FFB6C1" opacity="0.4" />
      <ellipse cx="60" cy="40" rx="3" ry="2" fill="#FFB6C1" opacity="0.4" />
    </>
  );
}

function Nose({ type }: { type: string }) {
  const noses: Record<string, ReactNode> = {
    nose_normal: (
      <path d="M50 36 L51 40 L49 40 Z" fill="#E8C4A0" opacity="0.6" />
    ),
    nose_small: (
      <circle cx="50" cy="38" r="1" fill="#E8C4A0" opacity="0.5" />
    ),
    nose_big: (
      <ellipse cx="50" cy="38" rx="3" ry="4" fill="#E8C4A0" opacity="0.4" />
    ),
    nose_pointed: (
      <path d="M50 34 L52 42 L48 42 Z" fill="#E8C4A0" opacity="0.5" />
    ),
    nose_flat: (
      <path d="M47 39 Q50 40 53 39" stroke="#E8C4A0" strokeWidth="1.5" fill="none" opacity="0.6" />
    ),
  };

  return noses[type] || noses.nose_normal;
}

function Lips({ type }: { type: string }) {
  const lips: Record<string, ReactNode> = {
    lips_normal: (
      <path d="M46 43 Q50 45 54 43" stroke="#E07070" strokeWidth="1.5" fill="none" />
    ),
    lips_thin: (
      <path d="M46 43 Q50 44 54 43" stroke="#D06060" strokeWidth="1" fill="none" />
    ),
    lips_thick: (
      <>
        <path d="M45 43 Q50 41 55 43" stroke="#C05050" strokeWidth="1" fill="none" />
        <path d="M45 43 Q50 47 55 43" fill="#E07070" />
      </>
    ),
    lips_smile: (
      <>
        <path d="M45 42 Q50 47 55 42" stroke="#E07070" strokeWidth="1.5" fill="none" />
        <path d="M46 43 Q50 45 54 43" fill="#FF9090" opacity="0.3" />
      </>
    ),
    lips_serious: (
      <line x1="46" y1="44" x2="54" y2="44" stroke="#C08080" strokeWidth="1.5" />
    ),
  };

  return lips[type] || lips.lips_smile;
}

function Beard({ type }: { type: string }) {
  const beards: Record<string, ReactNode | null> = {
    beard_none: null,
    beard_stubble: (
      <>
        {[...Array(15)].map((_, i) => (
          <circle
            key={i}
            cx={44 + (i % 5) * 3}
            cy={45 + Math.floor(i / 5) * 3}
            r="0.3"
            fill="#4A4A4A"
            opacity="0.5"
          />
        ))}
      </>
    ),
    beard_goatee: (
      <path d="M47 45 Q50 55 53 45 Q50 50 47 45" fill="#4A3C31" />
    ),
    beard_full: (
      <path d="M38 42 Q38 55 50 58 Q62 55 62 42 Q55 45 50 45 Q45 45 38 42" fill="#4A3C31" opacity="0.9" />
    ),
    beard_mustache: (
      <path d="M43 43 Q46 45 50 43 Q54 45 57 43 Q54 44 50 44 Q46 44 43 43" fill="#4A3C31" />
    ),
  };

  return beards[type] || null;
}

function HairBack({ type }: { type?: string }) {
  // Back layer of hair (for long hair styles)
  if (type === 'hair_long' || type === 'hair_ponytail') {
    return (
      <>
        <path d="M35 35 Q33 50 35 70" stroke="#8B4513" strokeWidth="8" fill="none" />
        <path d="M65 35 Q67 50 65 70" stroke="#8B4513" strokeWidth="8" fill="none" />
      </>
    );
  }
  return null;
}

function HairFront({ type }: { type?: string }) {
  const hairs: Record<string, ReactNode | null> = {
    hair_default: (
      <path d="M35 32 Q50 18 65 32 Q67 27 65 22 Q50 12 35 22 Q33 27 35 32" fill="#2C1810" />
    ),
    hair_short: (
      <path d="M35 30 Q50 15 65 30 Q67 25 65 20 Q50 10 35 20 Q33 25 35 30" fill="#4A3C31" />
    ),
    hair_long: (
      <path d="M35 30 Q50 12 65 30 Q67 25 65 18 Q50 5 35 18 Q33 25 35 30" fill="#8B4513" />
    ),
    hair_punk: (
      <>
        <path d="M35 30 Q50 15 65 30 Q67 25 65 20 Q50 10 35 20 Q33 25 35 30" fill="#FF1493" />
        <path d="M42 20 L44 3 L48 16 L50 0 L52 16 L56 3 L58 20" fill="#FF1493" />
      </>
    ),
    hair_bald: null,
    hair_curly: (
      <>
        <circle cx="38" cy="22" r="5" fill="#5D4E37" />
        <circle cx="50" cy="18" r="6" fill="#5D4E37" />
        <circle cx="62" cy="22" r="5" fill="#5D4E37" />
        <circle cx="35" cy="30" r="4" fill="#5D4E37" />
        <circle cx="44" cy="24" r="5" fill="#5D4E37" />
        <circle cx="56" cy="24" r="5" fill="#5D4E37" />
        <circle cx="65" cy="30" r="4" fill="#5D4E37" />
      </>
    ),
    hair_ponytail: (
      <>
        <path d="M35 30 Q50 15 65 30 Q67 25 65 20 Q50 10 35 20 Q33 25 35 30" fill="#8B4513" />
        <ellipse cx="50" cy="15" rx="4" ry="3" fill="#8B4513" />
        <path d="M50 18 Q55 25 50 60" stroke="#8B4513" strokeWidth="6" fill="none" />
      </>
    ),
  };

  return hairs[type || 'hair_default'] || hairs.hair_default;
}

function Top({ type }: { type?: string }) {
  const colors: Record<string, string> = {
    top_tshirt: '#4A90D9',
    top_hoodie: '#808080',
    top_suit: '#2C3E50',
    top_kimono: '#DC143C',
  };
  const color = colors[type || 'top_tshirt'] || '#4A90D9';

  if (type === 'top_kimono') {
    return (
      <>
        <path d="M32 55 L50 50 L68 55 L65 85 L35 85 Z" fill={color} />
        <path d="M50 50 L50 85" stroke="#FFD700" strokeWidth="2" />
        <path d="M40 60 L60 60" stroke="#FFD700" strokeWidth="1" />
      </>
    );
  }

  if (type === 'top_hoodie') {
    return (
      <>
        <ellipse cx="50" cy="70" rx="18" ry="20" fill={color} />
        <path d="M42 50 Q50 45 58 50" stroke={color} strokeWidth="8" fill="none" />
        <ellipse cx="50" cy="75" rx="5" ry="8" fill="#606060" />
      </>
    );
  }

  return (
    <>
      <ellipse cx="50" cy="70" rx="17" ry="18" fill={color} />
      <rect x="43" y="48" width="14" height="5" fill={color} />
    </>
  );
}

function Bottom({ type }: { type?: string }) {
  const colors: Record<string, string> = {
    bottom_jeans: '#1E3A5F',
    bottom_shorts: '#8B4513',
    bottom_skirt: '#FF69B4',
  };
  const color = colors[type || 'bottom_jeans'] || '#1E3A5F';

  if (type === 'bottom_shorts') {
    return (
      <>
        <rect x="38" y="82" width="10" height="10" fill={color} rx="2" />
        <rect x="52" y="82" width="10" height="10" fill={color} rx="2" />
      </>
    );
  }

  if (type === 'bottom_skirt') {
    return <path d="M35 82 Q50 95 65 82 L62 92 Q50 100 38 92 Z" fill={color} />;
  }

  return (
    <>
      <rect x="38" y="82" width="10" height="16" fill={color} rx="2" />
      <rect x="52" y="82" width="10" height="16" fill={color} rx="2" />
    </>
  );
}

function Accessory({ type }: { type?: string }) {
  const accessories: Record<string, ReactNode | null> = {
    acc_glasses: (
      <>
        <rect x="39" y="30" width="9" height="7" rx="1" fill="none" stroke="#333" strokeWidth="1" />
        <rect x="52" y="30" width="9" height="7" rx="1" fill="none" stroke="#333" strokeWidth="1" />
        <line x1="48" y1="33" x2="52" y2="33" stroke="#333" strokeWidth="1" />
      </>
    ),
    acc_headphones: (
      <>
        <path d="M35 30 Q35 15 50 15 Q65 15 65 30" stroke="#333" strokeWidth="2" fill="none" />
        <ellipse cx="35" cy="33" rx="4" ry="5" fill="#333" />
        <ellipse cx="65" cy="33" rx="4" ry="5" fill="#333" />
      </>
    ),
    acc_crown: (
      <path d="M38 20 L40 12 L45 17 L50 8 L55 17 L60 12 L62 20 Z" fill="#FFD700" stroke="#DAA520" strokeWidth="0.5" />
    ),
  };

  return accessories[type || ''] || null;
}
