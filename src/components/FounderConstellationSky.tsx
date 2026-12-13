import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Sparkles,
  Compass,
  Clock,
  MapPin,
  Eye,
  Maximize2,
  Minimize2,
  X,
  Share2,
  Check,
  QrCode,
  Smartphone,
  Layers,
  Crosshair,
  Headphones,
  ArrowRight
} from 'lucide-react';

interface StarData {
  name: string;
  constellation: string;
  az: number; // Azimuth in degrees (0 = North, 90 = East, 180 = South, 270 = West)
  alt: number; // Altitude in degrees (-90 = Nadir, 0 = Horizon, 90 = Zenith)
  mag: number; // Visual magnitude (lower = brighter)
  color: string;
  desc?: string;
  isSpecial?: boolean;
}

interface ConstellationLine {
  constellation: string;
  region: 'zenith' | 'west' | 'east' | 'south' | 'north';
  color: string;
  stars: [string, string][];
}

// Astronomical data for Melaka, Malaysia (2.187636, 102.251623) at 18:54 MYT (20 mins before sunset)
const CELESTIAL_STARS: StarData[] = [
  // ZENITH (Overhead)
  { name: 'Betelgeuse', constellation: 'Orion', az: 205, alt: 76, mag: 0.5, color: '#FDBA74', desc: 'Red supergiant in Orion' },
  { name: 'Rigel', constellation: 'Orion', az: 215, alt: 68, mag: 0.18, color: '#93C5FD', desc: 'Blue-white supergiant in Orion' },
  { name: 'Bellatrix', constellation: 'Orion', az: 220, alt: 75, mag: 1.64, color: '#BFDBFE' },
  { name: 'Alnitak', constellation: 'Orion', az: 210, alt: 72, mag: 1.74, color: '#E0E7FF' },
  { name: 'Alnilam', constellation: 'Orion', az: 212, alt: 71, mag: 1.69, color: '#E0E7FF' },
  { name: 'Mintaka', constellation: 'Orion', az: 214, alt: 70, mag: 2.25, color: '#E0E7FF' },
  { name: 'Saiph', constellation: 'Orion', az: 202, alt: 67, mag: 2.07, color: '#BFDBFE' },
  { name: 'Sirius', constellation: 'Canis Major', az: 185, alt: 64, mag: -1.46, color: '#E0F2FE', desc: 'Brightest star in the sky', isSpecial: true },
  { name: 'Adhara', constellation: 'Canis Major', az: 180, alt: 54, mag: 1.5, color: '#BFDBFE' },
  { name: 'Wezen', constellation: 'Canis Major', az: 175, alt: 52, mag: 1.83, color: '#FEF08A' },
  { name: 'Murzim', constellation: 'Canis Major', az: 192, alt: 62, mag: 1.98, color: '#BFDBFE' },
  { name: 'Procyon', constellation: 'Canis Minor', az: 145, alt: 66, mag: 0.34, color: '#FEF9C3' },

  // WEST (Setting) - Pisces & Aries
  { name: 'Low Amber Sun ☉', constellation: 'Pisces', az: 268, alt: 4, mag: -26.7, color: '#F59E0B', desc: 'Low amber sun setting in Pisces', isSpecial: true },
  { name: 'Faint 2.58% Crescent ☽', constellation: 'Pisces', az: 265, alt: 7, mag: -6.0, color: '#F1F5F9', desc: 'Paper-thin 2.58% crescent about to disappear', isSpecial: true },
  { name: 'Mercury ☿', constellation: 'Pisces', az: 272, alt: 10, mag: -0.2, color: '#FED7AA', desc: 'Mercury in Pisces' },
  { name: 'Jupiter ♃', constellation: 'Pisces', az: 270, alt: 12, mag: -2.1, color: '#FEF08A', desc: 'Jupiter in Pisces' },
  { name: 'Alrescha', constellation: 'Pisces', az: 275, alt: 16, mag: 3.82, color: '#BFDBFE' },
  { name: 'Fum al Samakah', constellation: 'Pisces', az: 285, alt: 12, mag: 4.48, color: '#E0E7FF' },
  { name: 'Venus ♀ (Evening Star)', constellation: 'Aries', az: 280, alt: 28, mag: -4.0, color: '#FDE047', desc: 'Venus blazing as evening star', isSpecial: true },
  { name: 'Saturn ♄', constellation: 'Aries', az: 278, alt: 32, mag: 0.3, color: '#FCD34D', desc: 'Saturn in Aries' },
  { name: 'Hamal', constellation: 'Aries', az: 288, alt: 30, mag: 2.01, color: '#FED7AA' },
  { name: 'Sheratan', constellation: 'Aries', az: 284, alt: 26, mag: 2.64, color: '#E0E7FF' },

  // EAST (Rising) - Virgo & Leo
  { name: 'Spica (Virgo Rising)', constellation: 'Virgo', az: 98, alt: 8, mag: 0.98, color: '#93C5FD', desc: 'Virgo rising in the East', isSpecial: true },
  { name: 'Vindemiatrix', constellation: 'Virgo', az: 85, alt: 18, mag: 2.85, color: '#FEF08A' },
  { name: 'Porrima', constellation: 'Virgo', az: 92, alt: 15, mag: 2.74, color: '#FEF9C3' },
  { name: 'Regulus', constellation: 'Leo', az: 65, alt: 42, mag: 1.36, color: '#BFDBFE' },
  { name: 'Denebola', constellation: 'Leo', az: 72, alt: 28, mag: 2.14, color: '#E0E7FF' },

  // SOUTH - Crux & Scorpio
  { name: 'Mars ♂ (Red in Scorpio)', constellation: 'Scorpio', az: 130, alt: 22, mag: -0.5, color: '#EF4444', desc: 'Mars red in Scorpio', isSpecial: true },
  { name: 'Acrux', constellation: 'Crux', az: 165, alt: 18, mag: 0.77, color: '#93C5FD', desc: 'Southern Cross', isSpecial: true },
  { name: 'Mimosa', constellation: 'Crux', az: 160, alt: 20, mag: 1.25, color: '#93C5FD' },
  { name: 'Gacrux', constellation: 'Crux', az: 164, alt: 24, mag: 1.59, color: '#FCA5A5' },
  { name: 'Alpha Centauri', constellation: 'Centaurus', az: 150, alt: 15, mag: -0.27, color: '#FEF08A', desc: 'Alpha Centauri', isSpecial: true },

  // NORTH - Ursa Major
  { name: 'Dubhe', constellation: 'Ursa Major', az: 15, alt: 12, mag: 1.81, color: '#FED7AA', desc: 'Ursa Major' },
  { name: 'Merak', constellation: 'Ursa Major', az: 18, alt: 9, mag: 2.37, color: '#E0E7FF' },
  { name: 'Alioth', constellation: 'Ursa Major', az: 34, alt: 15, mag: 1.76, color: '#E0E7FF' },
  { name: 'Polaris', constellation: 'Ursa Minor', az: 0, alt: 2.2, mag: 1.97, color: '#FEF9C3', desc: 'Polaris' }
];

const CONSTELLATION_LINES: ConstellationLine[] = [
  {
    constellation: 'Orion',
    region: 'zenith',
    color: '#FBBF24',
    stars: [
      ['Betelgeuse', 'Bellatrix'],
      ['Betelgeuse', 'Alnitak'],
      ['Bellatrix', 'Mintaka'],
      ['Alnitak', 'Alnilam'],
      ['Alnilam', 'Mintaka'],
      ['Alnitak', 'Saiph'],
      ['Mintaka', 'Rigel'],
      ['Saiph', 'Rigel']
    ]
  },
  {
    constellation: 'Canis Major',
    region: 'zenith',
    color: '#38BDF8',
    stars: [
      ['Sirius', 'Murzim'],
      ['Sirius', 'Adhara'],
      ['Adhara', 'Wezen']
    ]
  },
  {
    constellation: 'Pisces',
    region: 'west',
    color: '#60A5FA',
    stars: [
      ['Low Amber Sun ☉', 'Faint 2.58% Crescent ☽'],
      ['Faint 2.58% Crescent ☽', 'Mercury ☿'],
      ['Mercury ☿', 'Jupiter ♃'],
      ['Jupiter ♃', 'Alrescha'],
      ['Alrescha', 'Fum al Samakah']
    ]
  },
  {
    constellation: 'Aries',
    region: 'west',
    color: '#F472B6',
    stars: [
      ['Venus ♀ (Evening Star)', 'Saturn ♄'],
      ['Saturn ♄', 'Hamal'],
      ['Hamal', 'Sheratan']
    ]
  },
  {
    constellation: 'Virgo',
    region: 'east',
    color: '#34D399',
    stars: [
      ['Spica (Virgo Rising)', 'Porrima'],
      ['Porrima', 'Vindemiatrix']
    ]
  },
  {
    constellation: 'Crux',
    region: 'south',
    color: '#FACC15',
    stars: [
      ['Acrux', 'Gacrux'],
      ['Mimosa', 'Acrux']
    ]
  }
];

interface FounderConstellationSkyProps {
  lang?: string;
}

const SKY_TRANSLATIONS: Record<string, {
  badge: string;
  title: string;
  subtitle: string;
  esgNote: string;
  enterVr: string;
  shareLink: string;
  copied: string;
  scanLabel: string;
  vrBadge: string;
  readStory: string;
  gyroOn: string;
  gyroOff: string;
  toggleAudio: string;
  toggleGyro: string;
  exitVr: string;
  overhead: string;
  west: string;
  east: string;
  mars: string;
  celestialCoords: string;
  constellations: string;
  grid: string;
  storyTitle: string;
  storyBadge: string;
  pillar1Title: string;
  pillar1Desc: string;
  pillar2Title: string;
  pillar2Desc: string;
  pillar3Title: string;
  pillar3Desc: string;
  storyQuote: string;
  storyQuoteHighlight: string;
  enterSky: string;
}> = {
  EN: {
    badge: 'A Mini Surprise For You',
    title: 'A sky worth leaving behind',
    subtitle: 'Scan with your phone to step into our 360° VR Constellation Sky.',
    esgNote: 'This is our ESG artifact.',
    enterVr: 'Enter 360° VR Sky Experience',
    shareLink: 'Share VR Link',
    copied: 'Link Copied',
    scanLabel: 'SCAN TO LAUNCH VR',
    vrBadge: '360° VR CELESTIAL DOME',
    readStory: 'Read Story',
    gyroOn: 'Gyro: ON',
    gyroOff: 'Gyro: OFF',
    toggleAudio: 'Toggle Cosmic Harmonic Audio',
    toggleGyro: 'Toggle Gyroscope Motion VR',
    exitVr: 'Exit VR',
    overhead: '🌌 Overhead (Orion & Sirius)',
    west: '🌇 West (Pisces & Moon)',
    east: '🌅 East (Virgo Rising)',
    mars: '🔴 Mars in Scorpio',
    celestialCoords: '2.187636, 102.251623 • 18:54 MYT • 20 mins before sunset • Virgo rising, Pisces setting',
    constellations: 'Constellations',
    grid: 'Grid',
    storyTitle: 'A sky worth leaving behind',
    storyBadge: 'This is our ESG artifact.',
    pillar1Title: 'For the babies of future',
    pillar1Desc: 'So children born 50 years from now can still look up and see Orion, Sirius, and the faint 2.58% crescent that marked our beginning.',
    pillar2Title: 'ESG world built-in',
    pillar2Desc: 'Light pollution is reversible. This VR is a promise to keep horizons dark enough for stars — measurable, preservable, teachable.',
    pillar3Title: 'Exact moment, exact place',
    pillar3Desc: 'Not a generic sky. 2.187636, 102.251623 • 18:54 MYT • 20 mins before sunset. Virgo rising, Pisces setting. Verified astronomy.',
    storyQuote: '“When our founder first came to this world, this is what the sky looked like over Melaka. Low amber sun in Pisces, a paper-thin moon about to disappear, Venus blazing as evening star, Mars red in Scorpio. We etched it in glass and code so future generations can stand under the same dusk — even if cities grow brighter. ',
    storyQuoteHighlight: 'This is our ESG artifact.”',
    enterSky: 'Enter Constellation Sky'
  },
  CN: {
    badge: '专属特别惊喜',
    title: '一片值得留给未来的星空',
    subtitle: '用手机扫码即可踏入 360° VR 原生星座穹顶。',
    esgNote: '这是我们献给世界的 ESG 永恒印记。',
    enterVr: '进入 360° VR 星空体验',
    shareLink: '分享 VR 链接',
    copied: '链接已复制',
    scanLabel: '扫码开启 VR 星空',
    vrBadge: '360° VR 原生星空穹顶',
    readStory: '阅读星空故事',
    gyroOn: '陀螺仪: 开启',
    gyroOff: '陀螺仪: 关闭',
    toggleAudio: '切换宇宙和弦音律',
    toggleGyro: '切换陀螺仪体感交互',
    exitVr: '退出 VR',
    overhead: '🌌 天顶 (猎户座与天狼星)',
    west: '🌇 西方 (双鱼座与新月)',
    east: '🌅 东方 (室女座升起)',
    mars: '🔴 天蝎座中的火星',
    celestialCoords: '2.187636, 102.251623 • 18:54 MYT • 日落前20分钟 • 室女升起，双鱼西落',
    constellations: '星座连线',
    grid: '天球网格',
    storyTitle: '一片值得留给未来的星空',
    storyBadge: '这是我们献给世界的 ESG 永恒印记。',
    pillar1Title: '为了未来的孩子们',
    pillar1Desc: '让50年后出生的孩子们，依然能抬头看见猎户座、天狼星，以及见证我们起点的 2.58% 细微娥眉月。',
    pillar2Title: '原生内嵌的 ESG 精神',
    pillar2Desc: '光污染是可逆的。这套 VR 体验是一份让地平线保持纯净与幽暗的承诺——可量化、可留存、可传承。',
    pillar3Title: '确切时刻，确切地点',
    pillar3Desc: '绝非泛化的星空。东经 102.251623，北纬 2.187636 • 马六甲 18:54 MYT • 日落前20分钟。室女座升起，双鱼座沉落。经权威天文测算。',
    storyQuote: '“当我们的创始人初降这个世界时，马六甲上空的苍穹正是如此景象：低沉琥珀色的太阳沉入双鱼座，薄如蝉翼的新月即将隐没，金星作为长庚星璀璨闪耀，火星在天蝎座泛着赤红。我们将它刻入玻璃与代码之中，让后代即使在日益璀璨的都市中，也能伫立在同一片黄昏星空之下。',
    storyQuoteHighlight: '这是我们的 ESG 永恒印记。”',
    enterSky: '踏入星座苍穹'
  },
  MY: {
    badge: 'Kejutan Istimewa Untuk Anda',
    title: 'Langit yang berharga untuk diwarisi',
    subtitle: 'Imbas dengan telefon pintar anda untuk melangkah ke Langit Buruj VR 360°.',
    esgNote: 'Ini adalah artifak ESG kami.',
    enterVr: 'Masuk Pengalaman Langit VR 360°',
    shareLink: 'Kongsi Pautan VR',
    copied: 'Pautan Disalin',
    scanLabel: 'IMBAS UNTUK BUKA VR',
    vrBadge: 'KUBAH LANGIT VR 360°',
    readStory: 'Baca Kisah',
    gyroOn: 'Giroskop: HIDUP',
    gyroOff: 'Giroskop: PADAM',
    toggleAudio: 'Togol Audio Harmoni Kosmik',
    toggleGyro: 'Togol Sensor Gerakan Giroskop',
    exitVr: 'Keluar VR',
    overhead: '🌌 Atas Kepala (Orion & Sirius)',
    west: '🌇 Barat (Pisces & Bulan)',
    east: '🌅 Timur (Virgo Terbit)',
    mars: '🔴 Marikh di Scorpio',
    celestialCoords: '2.187636, 102.251623 • 18:54 MYT • 20 min sebelum matahari terbenam • Virgo terbit, Pisces terbenam',
    constellations: 'Buruj',
    grid: 'Grid',
    storyTitle: 'Langit yang berharga untuk diwarisi',
    storyBadge: 'Ini adalah artifak ESG kami.',
    pillar1Title: 'Untuk generasi masa depan',
    pillar1Desc: 'Supaya anak-anak yang lahir 50 tahun dari sekarang masih boleh mendongak dan melihat Orion, Sirius, dan sabit 2.58% yang menandakan permulaan kami.',
    pillar2Title: 'Dunia ESG terbina di dalamnya',
    pillar2Desc: 'Pencemaran cahaya boleh dipulihkan. VR ini adalah janji untuk mengekalkan ufuk yang cukup gelap untuk bintang — boleh diukur, dipelihara dan dipelajari.',
    pillar3Title: 'Detik tepat, lokasi tepat',
    pillar3Desc: 'Bukan langit generik. 2.187636, 102.251623 • 18:54 MYT • 20 minit sebelum matahari terbenam. Virgo terbit, Pisces terbenam. Astronomi disahkan.',
    storyQuote: '“Apabila pengasas kami pertama kali hadir ke dunia ini, inilah rupa langit di Melaka. Matahari amber rendah di Pisces, bulan nipis yang bakal hilang, Zuhrah menyala sebagai bintang petang, Marikh merah di Scorpio. Kami abadikan ia dalam kaca dan kod agar generasi masa depan dapat berdiri di bawah senja yang sama — walaupun bandar semakin terang.',
    storyQuoteHighlight: 'Ini adalah artifak ESG kami.”',
    enterSky: 'Masuk Langit Buruj'
  },
  JP: {
    badge: 'あなたへの特別なサプライズ',
    title: '未来へ遺す価値ある星空',
    subtitle: 'スマートフォンでスキャンして、360° VR 星座ドームへお入りください。',
    esgNote: 'これは私たちが世界に捧げるESGの証です。',
    enterVr: '360° VR 星空体験を起動',
    shareLink: 'VR リンクを共有',
    copied: 'リンクをコピーしました',
    scanLabel: 'スキャンしてVRを起動',
    vrBadge: '360° VR 天球ドーム',
    readStory: 'ストーリーを読む',
    gyroOn: 'ジャイロ: ON',
    gyroOff: 'ジャイロ: OFF',
    toggleAudio: '宇宙ハーモニック音響を切り替え',
    toggleGyro: 'ジャイロセンサー体感操作を切り替え',
    exitVr: 'VRを終了',
    overhead: '🌌 天頂 (オリオン座＆シリウス)',
    west: '🌇 西空 (うお座＆三日月)',
    east: '🌅 東空 (おとめ座の上昇)',
    mars: '🔴 さそり座の火星',
    celestialCoords: '2.187636, 102.251623 • 18:54 MYT • 日没20分前 • おとめ座上昇・うお座没',
    constellations: '星座ライン',
    grid: '天球グリッド',
    storyTitle: '未来へ遺す価値ある星空',
    storyBadge: 'これは私たちが世界に捧げるESGの証です。',
    pillar1Title: '未来に生まれる子どもたちのために',
    pillar1Desc: '50年後に生まれる子どもたちも、オリオン座やシリウス、そして私たちの始まりを告げた2.58%の繊細な月を見上げられるように。',
    pillar2Title: '本質に組み込まれた ESG 精神',
    pillar2Desc: '光害は可逆的です。このVRは、星空が見える暗い地平線を守り続けるという約束です——測定可能で、保存可能で、継承できるものとして。',
    pillar3Title: '正確な瞬間、正確な場所',
    pillar3Desc: '架空の星空ではありません。東経102.251623、北緯2.187636 • 18:54 MYT • 日没20分前。おとめ座が昇り、うお座が沈む。検証済みの正確な天文学データ。',
    storyQuote: '「私たちの創業者がこの世に誕生した時、マラッカの上空にはこのような夕景が広がっていました。うお座に沈む琥珀色の太陽、消えゆく紙のように薄い月、夕暮れの空に輝く金星、さそり座で赤く燃える火星。都市の明かりが増しても、未来の世代が同じ黄昏の下に立てるよう、ガラスとコードに刻み込みました。',
    storyQuoteHighlight: 'これが私たちのESGの証です。」',
    enterSky: '星空ドームへ入る'
  }
};

export const FounderConstellationSky: React.FC<FounderConstellationSkyProps> = ({ lang = 'EN' }) => {
  const normalizedLang = lang === 'MS' ? 'MY' : (lang === 'JA' ? 'JP' : lang);
  const currentLang = (normalizedLang as 'EN' | 'CN' | 'MY' | 'JP') || 'EN';
  const t = SKY_TRANSLATIONS[currentLang] || SKY_TRANSLATIONS.EN;

  const [isOpen, setIsOpen] = useState(false);
  const [showStoryModal, setShowStoryModal] = useState(true);
  const [ambientAudio, setAmbientAudio] = useState(false);
  const [gyroActive, setGyroActive] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hudActive, setHudActive] = useState(true);
  const [gridActive, setGridActive] = useState(true);

  // 360 Camera orientation - centered towards Orion/Zenith at dusk
  const [camAz, setCamAz] = useState(210);
  const [camAlt, setCamAlt] = useState(45);
  const [fov, setFov] = useState(70);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDragging = useRef(false);
  const lastMousePos = useRef({ x: 0, y: 0 });
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorRefs = useRef<OscillatorNode[]>([]);

  // Direct share link
  const getShareUrl = () => {
    if (typeof window !== 'undefined') {
      const base = window.location.origin + window.location.pathname;
      return `${base}#sky`;
    }
    return 'https://keystoneintelligence.com/#sky';
  };

  // URL Hash check: Auto launch fullscreen VR when scanned/navigated to #sky
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#sky' || window.location.hash === '#founder-sky') {
        setIsOpen(true);
        setShowStoryModal(true);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    setShowStoryModal(true);
    if (typeof window !== 'undefined' && window.location.hash !== '#sky') {
      window.history.pushState(null, '', '#sky');
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    stopAmbientAudio();
    if (typeof window !== 'undefined' && (window.location.hash === '#sky' || window.location.hash === '#founder-sky')) {
      window.history.pushState(null, '', window.location.pathname);
    }
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(getShareUrl());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Ambient Cosmic Synthesizer using Web Audio API
  const toggleAmbientAudio = () => {
    if (ambientAudio) {
      stopAmbientAudio();
      setAmbientAudio(false);
    } else {
      startAmbientAudio();
      setAmbientAudio(true);
    }
  };

  const startAmbientAudio = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const freqs = [108, 144, 216, 432];
      oscillatorRefs.current = freqs.map((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        gain.gain.setValueAtTime(0.015, ctx.currentTime);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        return osc;
      });
    } catch {
      // Audio autoplay policy handled
    }
  };

  const stopAmbientAudio = () => {
    if (oscillatorRefs.current.length > 0) {
      oscillatorRefs.current.forEach(osc => {
        try { osc.stop(); osc.disconnect(); } catch { /* ignore */ }
      });
      oscillatorRefs.current = [];
    }
    if (audioCtxRef.current) {
      try { audioCtxRef.current.close(); } catch { /* ignore */ }
      audioCtxRef.current = null;
    }
  };

  // Device orientation / Gyroscope VR
  useEffect(() => {
    const handleDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (!gyroActive) return;
      if (e.alpha !== null && e.beta !== null) {
        setCamAz((360 - e.alpha + 180) % 360);
        const pitch = Math.max(-20, Math.min(85, e.beta - 45));
        setCamAlt(pitch);
      }
    };

    if (gyroActive && window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', handleDeviceOrientation);
    }
    return () => window.removeEventListener('deviceorientation', handleDeviceOrientation);
  }, [gyroActive]);

  const toggleGyro = async () => {
    if (typeof (DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> }).requestPermission === 'function') {
      try {
        const response = await (DeviceOrientationEvent as unknown as { requestPermission: () => Promise<string> }).requestPermission();
        if (response === 'granted') {
          setGyroActive(!gyroActive);
        }
      } catch {
        setGyroActive(!gyroActive);
      }
    } else {
      setGyroActive(!gyroActive);
    }
  };

  const lookTowards = (az: number, alt: number) => {
    setCamAz(az);
    setCamAlt(alt);
  };

  // 360 Planetarium Canvas Renderer
  const renderPlanetarium = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Cosmic twilight gradient over Melaka dusk
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, '#030712'); // Deep space
    bgGrad.addColorStop(0.5, '#0B132B'); // Mid twilight
    bgGrad.addColorStop(0.85, '#1C2541'); // Low twilight glow
    bgGrad.addColorStop(1, '#351C2C'); // Warm sunset dusk horizon
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Project coordinates
    const project = (az: number, alt: number) => {
      let deltaAz = az - camAz;
      while (deltaAz > 180) deltaAz -= 360;
      while (deltaAz < -180) deltaAz += 360;

      const deltaAlt = alt - camAlt;
      const radFov = (fov * Math.PI) / 180;
      const x = width / 2 + (deltaAz * (Math.PI / 180) / radFov) * width;
      const y = height / 2 - (deltaAlt * (Math.PI / 180) / radFov) * height;
      const isVisible = Math.abs(deltaAz) < fov * 0.95 && Math.abs(deltaAlt) < fov * 0.95;
      return { x, y, isVisible };
    };

    // Draw Celestial Coordinate Grid
    if (gridActive) {
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
      ctx.lineWidth = 1;
      [0, 30, 60, 90].forEach(a => {
        ctx.beginPath();
        for (let z = 0; z <= 360; z += 5) {
          const pt = project(z, a);
          if (z === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      });

      // Horizon line
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      for (let z = 0; z <= 360; z += 4) {
        const pt = project(z, 0);
        if (z === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Starfield
    const time = Date.now() * 0.0015;
    for (let i = 0; i < 260; i++) {
      const az = ((i * 37.7) % 360);
      const alt = ((i * 19.3) % 90);
      const pt = project(az, alt);
      if (pt.isVisible) {
        const twinkle = Math.sin(time + i) * 0.4 + 0.6;
        ctx.fillStyle = `rgba(255, 255, 255, ${0.4 * twinkle})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, (i % 4 === 0 ? 1.4 : 0.9), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Constellation Lines
    if (hudActive) {
      CONSTELLATION_LINES.forEach(c => {
        ctx.strokeStyle = c.color;
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = 0.65;

        c.stars.forEach(([s1Name, s2Name]) => {
          const s1 = CELESTIAL_STARS.find(s => s.name === s1Name);
          const s2 = CELESTIAL_STARS.find(s => s.name === s2Name);
          if (s1 && s2) {
            const p1 = project(s1.az, s1.alt);
            const p2 = project(s2.az, s2.alt);
            if (p1.isVisible || p2.isVisible) {
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        });
        ctx.globalAlpha = 1.0;
      });
    }

    // Stars & Planetary Luminaries
    CELESTIAL_STARS.forEach(star => {
      const pt = project(star.az, star.alt);
      if (!pt.isVisible) return;

      const baseRadius = Math.max(2.5, 6.5 - star.mag * 0.9);
      const pulse = star.isSpecial ? Math.sin(time * 3) * 1.8 + 2.5 : 0;

      // Glow halo
      const grad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, baseRadius * 4 + pulse);
      grad.addColorStop(0, star.color);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, baseRadius * 4 + pulse, 0, Math.PI * 2);
      ctx.fill();

      // Core
      ctx.fillStyle = star.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, baseRadius, 0, Math.PI * 2);
      ctx.fill();

      // Labels & Rings
      if (hudActive || star.isSpecial) {
        ctx.fillStyle = star.isSpecial ? '#FCD34D' : '#E2E8F0';
        ctx.font = star.isSpecial ? 'bold 11px "JetBrains Mono", monospace' : '10px "Inter", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(star.name, pt.x, pt.y + baseRadius + 13);

        if (star.isSpecial) {
          ctx.strokeStyle = star.color;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, baseRadius + 5, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    });

    // Cardinal Horizon Markers
    const cardinals = [
      { name: 'N (0°)', az: 0, alt: 0, color: '#A855F7' },
      { name: 'E (90° · Virgo Rising)', az: 90, alt: 0, color: '#10B981' },
      { name: 'S (180°)', az: 180, alt: 0, color: '#EAB308' },
      { name: 'W (270° · Pisces Setting)', az: 270, alt: 0, color: '#3B82F6' },
      { name: 'ZENITH (+90° · Orion & Sirius)', az: camAz, alt: 89, color: '#F59E0B' }
    ];

    cardinals.forEach(card => {
      const pt = project(card.az, card.alt);
      if (pt.isVisible) {
        ctx.fillStyle = card.color;
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`[ ${card.name} ]`, pt.x, pt.y - 8);
      }
    });

    // Center Reticle
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 12, height / 2);
    ctx.lineTo(width / 2 + 12, height / 2);
    ctx.moveTo(width / 2, height / 2 - 12);
    ctx.lineTo(width / 2, height / 2 + 12);
    ctx.stroke();
  }, [camAz, camAlt, fov, gridActive, hudActive]);

  // VR Render Loop
  useEffect(() => {
    let animId: number;
    const loop = () => {
      if (isOpen) {
        renderPlanetarium();
      }
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [renderPlanetarium, isOpen]);

  // Fullscreen Canvas Resize & Orientation Change handler
  useEffect(() => {
    let timeoutId: number | undefined;
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };
    const handleOrientationChange = () => {
      handleResize();
      // Secondary check after mobile orientation transition completes
      timeoutId = window.setTimeout(handleResize, 150);
    };

    if (isOpen) {
      handleResize();
      window.addEventListener('resize', handleResize);
      window.addEventListener('orientationchange', handleOrientationChange);
    }
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleOrientationChange);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isOpen]);

  // Drag Controls
  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    lastMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const dx = e.clientX - lastMousePos.current.x;
    const dy = e.clientY - lastMousePos.current.y;
    lastMousePos.current = { x: e.clientX, y: e.clientY };

    const sensitivity = (fov / 70) * 0.35;
    setCamAz(prev => (prev - dx * sensitivity + 360) % 360);
    setCamAlt(prev => Math.max(-15, Math.min(88, prev + dy * sensitivity)));
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setFov(prev => Math.max(35, Math.min(105, prev + (e.deltaY > 0 ? 4 : -4))));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      isDragging.current = true;
      lastMousePos.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - lastMousePos.current.x;
    const dy = e.touches[0].clientY - lastMousePos.current.y;
    lastMousePos.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };

    const sensitivity = (fov / 70) * 0.4;
    setCamAz(prev => (prev - dx * sensitivity + 360) % 360);
    setCamAlt(prev => Math.max(-15, Math.min(88, prev + dy * sensitivity)));
  };

  return (
    <>
      {/* SCANNER WIDGET IN FOUNDER'S SECTION */}
      <div className="mt-10 sm:mt-12 bg-[#0F172A] text-white p-6 sm:p-8 rounded-2xl border border-[var(--border-muted)]/40 shadow-xl relative overflow-hidden group">
        {/* Subtle celestial ambient light */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent-gold)]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-slate-700/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
          {/* ESSENTIAL TEXT */}
          <div className="space-y-3.5 max-w-lg text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-gold)]/10 border border-[var(--accent-gold)]/30 text-[var(--accent-gold)] text-[10px] font-mono font-medium tracking-[0.2em] uppercase">
              <Sparkles size={11} className="text-[var(--accent-gold)]" />
              <span>{t.badge}</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-light text-white tracking-tight font-sans">
              <span className="text-[var(--accent-gold)] font-medium underline decoration-[var(--accent-gold)]/40 underline-offset-4">
                {t.title}
              </span>.
            </h3>

            <p className="text-xs sm:text-[13px] text-slate-300 font-light leading-relaxed font-sans">
              {t.subtitle}
              <span className="block mt-1.5 text-[var(--accent-gold)] font-medium tracking-wide">
                {t.esgNote}
              </span>
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <button
                type="button"
                onClick={handleOpen}
                className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-xs bg-[var(--accent-gold)] hover:bg-[#d6ba6b] text-[#1A1A18] font-bold text-xs uppercase tracking-wider shadow-sm active:scale-95 transition-all cursor-pointer"
              >
                <Eye size={14} />
                <span>{t.enterVr}</span>
              </button>

              <button
                type="button"
                onClick={copyShareLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xs bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 border border-white/20 font-mono text-xs tracking-wider transition-colors cursor-pointer"
              >
                {copied ? <Check size={13} className="text-emerald-400" /> : <Share2 size={13} />}
                <span>{copied ? t.copied : t.shareLink}</span>
              </button>
            </div>
          </div>

          {/* QR CODE BOX (TRANSPARENT BACKGROUND & REFINED SYSTEM ALIGNMENT) */}
          <div
            onClick={handleOpen}
            className="flex flex-col items-center justify-center p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-[var(--accent-gold)]/40 hover:border-[var(--accent-gold)] shadow-lg backdrop-blur-md shrink-0 cursor-pointer transition-all hover:scale-[1.02] group/qr"
            title="Scan or click to enter 360° VR Sky"
          >
            <div className="p-2 rounded-xl flex items-center justify-center">
              <QRCodeSVG
                value={getShareUrl()}
                size={120}
                level="M"
                includeMargin={false}
                fgColor="#FAF9F5"
                bgColor="transparent"
              />
            </div>
            <div className="mt-2.5 text-[9px] font-mono font-medium tracking-[0.2em] text-[var(--accent-gold)] uppercase flex items-center gap-1.5 group-hover/qr:text-amber-300 transition-colors">
              <QrCode size={11} className="text-[var(--accent-gold)]" />
              <span>{t.scanLabel}</span>
            </div>
          </div>
        </div>
      </div>

      {/* FULLSCREEN VR EXPERIENCE OVERLAY */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black overflow-hidden flex flex-col select-none animate-in fade-in duration-300">
          
          {/* 360 VR CANVAS FILLING FULL SCREEN */}
          <canvas
            ref={canvasRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onWheel={handleWheel}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseUp}
            className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing z-0"
          />

          {/* TOP HUD BAR */}
          <div className="relative z-10 p-2.5 sm:p-5 landscape:p-2 landscape:px-3 flex items-center justify-between pointer-events-none">
            <div className="pointer-events-auto flex items-center gap-2 bg-black/70 backdrop-blur-md px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-amber-400/30 text-amber-300 text-[11px] sm:text-xs font-mono">
              <div className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              <span className="font-bold tracking-wider uppercase">{t.vrBadge}</span>
            </div>

            <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setShowStoryModal(true)}
                className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-[11px] sm:text-xs font-mono font-semibold transition-colors cursor-pointer flex items-center gap-1.5 backdrop-blur-md"
              >
                <Sparkles size={12} className="sm:size-[13px]" />
                <span className="hidden xs:inline">{t.readStory}</span>
              </button>

              <button
                type="button"
                onClick={toggleAmbientAudio}
                className={`p-1.5 sm:p-2 rounded-lg border text-xs transition-colors cursor-pointer backdrop-blur-md ${
                  ambientAudio
                    ? 'bg-amber-500 text-black border-amber-400 font-bold'
                    : 'bg-black/70 text-slate-300 border-white/20 hover:text-white'
                }`}
                title={t.toggleAudio}
              >
                <Headphones size={14} className="sm:size-[15px]" />
              </button>

              <button
                type="button"
                onClick={toggleGyro}
                className={`px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg border text-[11px] sm:text-xs font-mono transition-colors cursor-pointer backdrop-blur-md flex items-center gap-1 ${
                  gyroActive
                    ? 'bg-amber-400 text-black border-amber-400 font-bold'
                    : 'bg-black/70 text-slate-300 border-white/20 hover:text-white'
                }`}
                title={t.toggleGyro}
              >
                <Smartphone size={12} className="sm:size-[13px]" />
                <span className="hidden sm:inline">{gyroActive ? t.gyroOn : t.gyroOff}</span>
              </button>

              <button
                type="button"
                onClick={handleClose}
                className="p-1.5 sm:p-2 rounded-lg bg-black/70 hover:bg-red-500 text-white border border-white/20 transition-colors cursor-pointer backdrop-blur-md"
                aria-label={t.exitVr}
              >
                <X size={16} className="sm:size-[18px]" />
              </button>
            </div>
          </div>

          {/* QUICK ORIENT COMPASS AT TOP RIGHT */}
          <div className="relative z-10 px-3 sm:px-4 flex flex-wrap justify-end gap-1 sm:gap-1.5 pointer-events-none">
            <button
              type="button"
              onClick={() => lookTowards(210, 75)}
              className="pointer-events-auto px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-black/60 hover:bg-amber-500 hover:text-black text-amber-300 text-[9px] sm:text-[10px] font-mono border border-amber-500/30 backdrop-blur-md transition-colors cursor-pointer"
            >
              {t.overhead}
            </button>
            <button
              type="button"
              onClick={() => lookTowards(270, 15)}
              className="pointer-events-auto px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-black/60 hover:bg-blue-500 hover:text-white text-blue-300 text-[9px] sm:text-[10px] font-mono border border-blue-500/30 backdrop-blur-md transition-colors cursor-pointer"
            >
              {t.west}
            </button>
            <button
              type="button"
              onClick={() => lookTowards(98, 15)}
              className="pointer-events-auto px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-black/60 hover:bg-emerald-500 hover:text-black text-emerald-300 text-[9px] sm:text-[10px] font-mono border border-emerald-500/30 backdrop-blur-md transition-colors cursor-pointer"
            >
              {t.east}
            </button>
            <button
              type="button"
              onClick={() => lookTowards(130, 25)}
              className="pointer-events-auto px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-black/60 hover:bg-rose-500 hover:text-white text-rose-300 text-[9px] sm:text-[10px] font-mono border border-rose-500/30 backdrop-blur-md transition-colors cursor-pointer"
            >
              {t.mars}
            </button>
          </div>

          {/* BOTTOM CONTROLS BAR */}
          <div className="mt-auto relative z-10 p-2.5 sm:p-5 landscape:p-2 landscape:px-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <div className="pointer-events-auto text-[10px] sm:text-[11px] font-mono text-cyan-300/90 bg-black/70 backdrop-blur-md px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg border border-white/10 truncate max-w-[240px] sm:max-w-none">
              {t.celestialCoords}
            </div>

            <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setHudActive(!hudActive)}
                className={`text-[11px] sm:text-xs font-mono px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg border transition-colors cursor-pointer backdrop-blur-md ${
                  hudActive ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50' : 'bg-black/70 text-slate-400 border-white/20'
                }`}
              >
                <Layers size={12} className="inline mr-1 sm:mr-1.5" />
                {t.constellations}
              </button>

              <button
                type="button"
                onClick={() => setGridActive(!gridActive)}
                className={`text-[11px] sm:text-xs font-mono px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg border transition-colors cursor-pointer backdrop-blur-md ${
                  gridActive ? 'bg-amber-500/20 text-amber-300 border-amber-500/50' : 'bg-black/70 text-slate-400 border-white/20'
                }`}
              >
                <Crosshair size={12} className="inline mr-1 sm:mr-1.5" />
                {t.grid}
              </button>
            </div>
          </div>

          {/* STORY MESSAGE MODAL (POPS UP AFTER SCAN / LAUNCH) */}
          {showStoryModal && (
            <div className="fixed inset-0 z-30 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in zoom-in-95 duration-200">
              <div className="relative w-full max-w-2xl bg-[#0F172A] border border-[var(--accent-gold)]/40 text-white rounded-2xl shadow-2xl p-4 sm:p-8 landscape:p-4 landscape:space-y-3 space-y-4 sm:space-y-6 max-h-[calc(100dvh-24px)] overflow-y-auto">
                
                {/* Glow accent */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-[var(--accent-gold)]/10 rounded-full blur-3xl pointer-events-none" />

                {/* HEADER */}
                <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-3 sm:pb-4">
                  <div>
                    <h2 className="text-xl sm:text-3xl font-light text-white tracking-tight font-sans">
                      <span className="text-[var(--accent-gold)] font-medium underline decoration-[var(--accent-gold)]/40 underline-offset-4">
                        {t.storyTitle}
                      </span>.
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm font-mono text-[var(--accent-gold)] font-medium tracking-wide">
                      {t.storyBadge}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowStoryModal(false)}
                    className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* 3 CORE PILLARS */}
                <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-slate-300 font-sans">
                  <div className="p-3 sm:p-3.5 landscape:p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                    <div className="font-medium text-[var(--accent-gold)] font-sans text-sm sm:text-base">
                      {t.pillar1Title}
                    </div>
                    <p className="text-slate-300 font-light leading-relaxed text-xs sm:text-sm">
                      {t.pillar1Desc}
                    </p>
                  </div>

                  <div className="p-3 sm:p-3.5 landscape:p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                    <div className="font-medium text-slate-200 font-sans text-sm sm:text-base">
                      {t.pillar2Title}
                    </div>
                    <p className="text-slate-300 font-light leading-relaxed text-xs sm:text-sm">
                      {t.pillar2Desc}
                    </p>
                  </div>

                  <div className="p-3 sm:p-3.5 landscape:p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                    <div className="font-medium text-[var(--accent-taupe)] font-sans text-sm sm:text-base">
                      {t.pillar3Title}
                    </div>
                    <p className="text-slate-300 font-light leading-relaxed text-xs sm:text-sm">
                      {t.pillar3Desc}
                    </p>
                  </div>

                  {/* FOUNDER ESSENCE STATEMENT */}
                  <div className="pt-2 border-t border-slate-800/80 italic text-slate-300 text-xs sm:text-sm leading-relaxed font-light">
                    {t.storyQuote}
                    <span className="text-[var(--accent-gold)] font-medium not-italic">{t.storyQuoteHighlight}</span>
                  </div>
                </div>

                {/* ENTER FULLSCREEN SKY BUTTON */}
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowStoryModal(false)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xs bg-[var(--accent-gold)] hover:bg-[#d6ba6b] text-[#1A1A18] font-bold text-xs uppercase tracking-wider shadow-sm active:scale-95 transition-all cursor-pointer"
                  >
                    <span>{t.enterSky}</span>
                    <ArrowRight size={15} />
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>
      )}
    </>
  );
};
