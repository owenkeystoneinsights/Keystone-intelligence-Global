import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, ExternalLink, Compass, Train, Copy, Check, Layers } from 'lucide-react';

interface PnbMapWidgetProps {
  lang: string;
}

export const PnbMapWidget: React.FC<PnbMapWidgetProps> = ({ lang }) => {
  const [copied, setCopied] = useState(false);
  const [deviceType, setDeviceType] = useState<'ios' | 'android' | 'desktop'>('desktop');
  const [showEmbed, setShowEmbed] = useState(true);

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera || '';
    if (/iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream) {
      setDeviceType('ios');
    } else if (/android/i.test(userAgent)) {
      setDeviceType('android');
    } else {
      setDeviceType('desktop');
    }
  }, []);

  const coordinates = {
    lat: 3.1413,
    lng: 101.6974,
    label: '3.1413° N, 101.6974° E'
  };

  const address = 'Level 21 & 22, Presint Merdeka 118, Kuala Lumpur City Centre, 50000 Kuala Lumpur, Malaysia';

  // Smart Universal link based on device
  const getSmartMapUrl = () => {
    if (deviceType === 'ios') {
      return `https://maps.apple.com/?q=Keystone+Intelligence+Global+Merdeka+118&ll=${coordinates.lat},${coordinates.lng}&z=16`;
    }
    return `https://www.google.com/maps/search/?api=1&query=Keystone+Intelligence+Global+(Keystone+Insights)+Merdeka+118+Kuala+Lumpur`;
  };

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=Keystone+Intelligence+Global+(Keystone+Insights)+Merdeka+118+Kuala+Lumpur`;
  const appleMapsUrl = `https://maps.apple.com/?q=Keystone+Intelligence+Global+Merdeka+118&ll=${coordinates.lat},${coordinates.lng}&z=16`;
  const wazeUrl = `https://waze.com/ul?ll=${coordinates.lat},${coordinates.lng}&navigate=yes`;

  const copyAddress = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const labels = {
    EN: {
      badge: 'Global Headquarters Map Guide',
      title: 'Global Headquarters (Merdeka 118)',
      subtitle: 'Presint Merdeka 118, Kuala Lumpur city center',
      getDirections: 'Open in Phone Map',
      appleMaps: 'Apple Maps',
      googleMaps: 'Google Maps',
      waze: 'Waze',
      transit: 'MRT Merdeka (100m) • LRT Plaza Rakyat (250m) • Hang Tuah (400m)',
      nearby: 'Nearby: Chinatown / Petaling St (350m) • KL Sentral (2.2km) • KLCC (2.8km)',
      copyAddr: 'Copy Address',
      copied: 'Copied!',
      toggleEmbed: 'Live Map',
      toggleVector: 'Compass View'
    },
    CN: {
      badge: '全球总部位置与地图导航',
      title: '全球总部 (默迪卡 118)',
      subtitle: '吉隆坡市中心 Presint Merdeka 118',
      getDirections: '在手机地图中打开',
      appleMaps: '苹果地图 (Apple Maps)',
      googleMaps: '谷歌地图 (Google Maps)',
      waze: '位智 (Waze)',
      transit: '捷运 MRT Merdeka (100米) • 轻快铁 LRT Plaza Rakyat (250米) • 汉都亚站 (400米)',
      nearby: '周边：茨厂街 (350米) • 吉隆坡中央车站 KL Sentral (2.2公里) • 双子塔 KLCC (2.8公里)',
      copyAddr: '复制地址',
      copied: '已复制！',
      toggleEmbed: '实时地图',
      toggleVector: '方位视图'
    },
    MY: {
      badge: 'Panduan Peta Ibu Pejabat Global',
      title: 'Ibu Pejabat Global (Merdeka 118)',
      subtitle: 'Presint Merdeka 118, pusat bandar Kuala Lumpur',
      getDirections: 'Buka di Peta Telefon',
      appleMaps: 'Apple Maps',
      googleMaps: 'Google Maps',
      waze: 'Waze',
      transit: 'MRT Merdeka (100m) • LRT Plaza Rakyat (250m) • Hang Tuah (400m)',
      nearby: 'Berdekatan: Jalan Petaling (350m) • KL Sentral (2.2km) • KLCC (2.8km)',
      copyAddr: 'Salin Alamat',
      copied: 'Disalin!',
      toggleEmbed: 'Peta Langsung',
      toggleVector: 'Paparan Kompas'
    },
    MS: {
      badge: 'Panduan Peta Ibu Pejabat Global',
      title: 'Ibu Pejabat Global (Merdeka 118)',
      subtitle: 'Presint Merdeka 118, pusat bandar Kuala Lumpur',
      getDirections: 'Buka di Peta Telefon',
      appleMaps: 'Apple Maps',
      googleMaps: 'Google Maps',
      waze: 'Waze',
      transit: 'MRT Merdeka (100m) • LRT Plaza Rakyat (250m) • Hang Tuah (400m)',
      nearby: 'Berdekatan: Jalan Petaling (350m) • KL Sentral (2.2km) • KLCC (2.8km)',
      copyAddr: 'Salin Alamat',
      copied: 'Disalin!',
      toggleEmbed: 'Peta Langsung',
      toggleVector: 'Paparan Kompas'
    },
    JP: {
      badge: 'グローバル本社所在地＆マップガイド',
      title: 'グローバル本社 (ムルデカ 118)',
      subtitle: 'クアラルンプール都心部 Presint Merdeka 118',
      getDirections: 'スマホのマップアプリで開く',
      appleMaps: 'Apple Maps',
      googleMaps: 'Google Maps',
      waze: 'Waze',
      transit: 'MRT Merdeka駅 (100m) • LRT Plaza Rakyat駅 (250m) • Hang Tuah駅 (400m)',
      nearby: '近隣：チャイナタウン / 茨廠街 (350m) • KLセントラル (2.2km) • KLCC (2.8km)',
      copyAddr: '住所をコピー',
      copied: 'コピー完了！',
      toggleEmbed: 'ライブマップ',
      toggleVector: 'コンパス俯瞰'
    },
    JA: {
      badge: '所在地＆マップガイド',
      title: 'ムルデカ 118 本社所在地',
      subtitle: 'クアラルンプール都心部 Presint Merdeka 118',
      getDirections: 'スマホのマップアプリで開く',
      appleMaps: 'Apple Maps',
      googleMaps: 'Google Maps',
      waze: 'Waze',
      transit: 'MRT Merdeka駅 (100m) • LRT Plaza Rakyat駅 (250m) • Hang Tuah駅 (400m)',
      nearby: '近隣：チャイナタウン / 茨廠街 (350m) • KLセントラル (2.2km) • KLCC (2.8km)',
      copyAddr: '住所をコピー',
      copied: 'コピー完了！',
      toggleEmbed: 'ライブマップ',
      toggleVector: 'コンパス俯瞰'
    }
  };

  const l = labels[lang as keyof typeof labels] || labels.EN;

  return (
    <div className="w-full bg-white rounded-xl border border-gray-200/90 shadow-sm overflow-hidden">
      {/* HEADER BAR */}
      <div className="px-4 py-3 bg-gray-50/90 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <span className="text-[10px] uppercase font-bold tracking-wider text-gray-800 font-mono">
            {l.badge}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowEmbed(!showEmbed)}
            className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-gray-600 hover:text-black bg-white px-2 py-1 rounded border border-gray-200 shadow-2xs transition-colors cursor-pointer"
          >
            <Layers size={11} /> {showEmbed ? l.toggleVector : l.toggleEmbed}
          </button>
          <button
            type="button"
            onClick={copyAddress}
            className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-gray-600 hover:text-black bg-white px-2 py-1 rounded border border-gray-200 shadow-2xs transition-colors cursor-pointer"
          >
            {copied ? <Check size={11} className="text-emerald-600" /> : <Copy size={11} />}
            {copied ? l.copied : l.copyAddr}
          </button>
        </div>
      </div>

      {/* MAP DISPLAY AREA */}
      <div className="relative h-40 sm:h-44 w-full bg-[#E5E3DF] overflow-hidden">
        {showEmbed ? (
          <iframe
            title="Keystone Intelligence Global (Keystone Insights) — Google Maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.8231902528064!2d101.69737937412039!3d3.141338753202376!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc4993d79b589d%3A0xa96266b459f705fe!2sKeystone%20Intelligence%20Global(Keystone%20Insights)!5e0!3m2!1sen!2smy!4v1796164621975!5m2!1sen!2smy"
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <div className="w-full h-full relative bg-slate-900 flex items-center justify-center p-3">
            {/* STYLIZED METROPOLITAN SCHEMATIC BACKGROUND */}
            <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:14px_14px]" />
            
            {/* SCHEMATIC GRID LINES & DISTRICT ARCS */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
              <line x1="10%" y1="50%" x2="90%" y2="50%" stroke="#64748B" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="50%" y1="10%" x2="50%" y2="90%" stroke="#64748B" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="50%" cy="50%" r="55" fill="none" stroke="#0EA5E9" strokeWidth="1" strokeDasharray="2 4" />
              <circle cx="50%" cy="50%" r="90" fill="none" stroke="#64748B" strokeWidth="0.7" />
            </svg>

            {/* SURROUNDING LANDMARK NODES FOR SPATIAL CONTEXT */}
            <div className="absolute top-2.5 left-3 text-left">
              <div className="text-[8.5px] font-mono text-cyan-400 font-bold tracking-wider">▲ KLCC / PETRONAS</div>
              <div className="text-[7.5px] text-gray-400 font-mono">2.8 km NE</div>
            </div>

            <div className="absolute top-2.5 right-3 text-right">
              <div className="text-[8.5px] font-mono text-amber-400 font-bold tracking-wider">▲ KL TOWER</div>
              <div className="text-[7.5px] text-gray-400 font-mono">1.6 km N</div>
            </div>

            <div className="absolute bottom-2.5 left-3 text-left">
              <div className="text-[8.5px] font-mono text-emerald-400 font-bold tracking-wider">▼ KL SENTRAL</div>
              <div className="text-[7.5px] text-gray-400 font-mono">2.2 km SW</div>
            </div>

            <div className="absolute bottom-2.5 right-3 text-right">
              <div className="text-[8.5px] font-mono text-purple-400 font-bold tracking-wider">▼ TRX / BUKIT BINTANG</div>
              <div className="text-[7.5px] text-gray-400 font-mono">1.4 km SE</div>
            </div>

            {/* CENTER MERDEKA 118 EPICENTER PIN */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="relative flex items-center justify-center">
                <span className="animate-ping absolute inline-flex h-10 w-10 rounded-full bg-amber-400 opacity-40" />
                <div className="relative w-8 h-8 rounded-full bg-amber-500 text-black flex items-center justify-center shadow-lg border-2 border-white font-bold">
                  <MapPin size={16} className="fill-black text-black" />
                </div>
              </div>
              <div className="mt-1.5 bg-black/85 backdrop-blur-md px-2.5 py-1 rounded border border-white/20 text-white shadow-md max-w-[210px]">
                <div className="text-[10px] font-bold text-amber-300">KEYSTONE INTELLIGENCE GLOBAL</div>
                <div className="text-[8px] text-gray-300 font-mono">Level 21 &amp; 22, Presint Merdeka 118</div>
                <div className="text-[7.5px] text-emerald-400 font-mono">50000 Kuala Lumpur · Malaysia</div>
              </div>
            </div>
          </div>
        )}

        {/* FLOATING ACTION OVERLAY */}
        <a
          href={getSmartMapUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 px-2.5 py-1 bg-black/90 hover:bg-black text-white text-[9.5px] font-bold uppercase tracking-wider rounded-md shadow-lg backdrop-blur-md border border-white/20 transition-transform active:scale-95 cursor-pointer"
        >
          <Navigation size={11} className="text-amber-400" />
          {l.getDirections}
        </a>
      </div>

      {/* QUICK MAP APP LAUNCHERS */}
      <div className="p-3.5 bg-gray-50/60 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="text-[9.5px] uppercase font-bold text-gray-600 tracking-wider flex items-center gap-1">
            <Compass size={12} className="text-gray-400" />
            <span>{l.title}</span>
          </div>
          <span className="text-[8.5px] font-mono text-gray-400">{coordinates.label}</span>
        </div>

        {/* 1-TAP MAP CONNECTORS (APPLE, GOOGLE, WAZE) */}
        <div className="grid grid-cols-3 gap-1.5">
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1 py-1.5 px-2 bg-white hover:bg-gray-100 border border-gray-200 rounded text-center text-[9.5px] font-semibold text-gray-800 shadow-2xs transition-colors cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#4285F4] shrink-0" />
            <span className="truncate">Google</span>
            <ExternalLink size={9} className="text-gray-400 shrink-0" />
          </a>

          <a
            href={appleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1 py-1.5 px-2 bg-white hover:bg-gray-100 border border-gray-200 rounded text-center text-[9.5px] font-semibold text-gray-800 shadow-2xs transition-colors cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#000000] shrink-0" />
            <span className="truncate">Apple</span>
            <ExternalLink size={9} className="text-gray-400 shrink-0" />
          </a>

          <a
            href={wazeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1 py-1.5 px-2 bg-white hover:bg-gray-100 border border-gray-200 rounded text-center text-[9.5px] font-semibold text-gray-800 shadow-2xs transition-colors cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#33CCFF] shrink-0" />
            <span className="truncate">Waze</span>
            <ExternalLink size={9} className="text-gray-400 shrink-0" />
          </a>
        </div>

        {/* TRANSIT & PROXIMITY HINTS */}
        <div className="pt-2 border-t border-gray-200/70 text-[9.5px] text-gray-500 space-y-0.5">
          <div className="flex items-center gap-1.5 text-gray-700">
            <Train size={11} className="text-gray-400 shrink-0" />
            <span className="font-medium">{l.transit}</span>
          </div>
          <p className="text-[9px] text-gray-400 pl-4">{l.nearby}</p>
        </div>
      </div>
    </div>
  );
};
