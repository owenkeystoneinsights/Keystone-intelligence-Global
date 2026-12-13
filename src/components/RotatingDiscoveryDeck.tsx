import React, { useCallback, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Compass,
  Cpu,
  ExternalLink,
  Globe2,
  Hand,
  QrCode,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

interface RotatingDiscoveryDeckProps {
  lang: string;
}

interface JourneySwipeCard {
  step: string;
  journeyStage: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  footerNote: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLink?: { label: string; href: string; external?: boolean };
  icon: 'compass' | 'brain' | 'cpu' | 'globe' | 'founder' | 'payment';
  accentClass: string;
}

const DECK_HEADER: Record<
  string,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    swipeHint: string;
    prev: string;
    next: string;
    swipeLeftCue: string;
    swipeRightCue: string;
  }
> = {
  EN: {
    eyebrow: 'CUSTOMER JOURNEY · SWIPE CARDS',
    title: 'From First Curiosity to Trusted Partnership',
    subtitle:
      'Swipe left or right through the Keystone customer journey — from foundational philosophy and global entities to verified partners and instant settlement.',
    swipeHint: 'Swipe card left or right · Drag, tap arrows, or select a step',
    prev: 'Previous step',
    next: 'Next step',
    swipeLeftCue: 'Next Step →',
    swipeRightCue: '← Previous',
  },
  CN: {
    eyebrow: '客户旅程 · 滑动探索卡片',
    title: '从初识探索到深度信赖',
    subtitle:
      '左右滑动浏览基石客户旅程卡片——从核心哲学、全球三实体架构、国际合作伙伴网络到实时动态结算与高管咨询。',
    swipeHint: '左右滑动卡片 · 支持触控拖拽、箭头切换或点击步骤',
    prev: '上一步',
    next: '下一步',
    swipeLeftCue: '下一步 →',
    swipeRightCue: '← 上一步',
  },
  MY: {
    eyebrow: 'PERJALANAN PELANGGAN · LERET KAD',
    title: 'Dari Rasa Ingin Tahu ke Kepercayaan',
    subtitle:
      'Leret ke kiri atau kanan melalui kad perjalanan pelanggan Keystone — daripada falsafah teras dan entiti global hingga rakan kongsi disahkan dan pembayaran dinamik.',
    swipeHint: 'Leret kad kiri atau kanan · Seret, tekan anak panah atau pilih tahap',
    prev: 'Langkah sebelum',
    next: 'Langkah seterusnya',
    swipeLeftCue: 'Seterusnya →',
    swipeRightCue: '← Sebelum',
  },
  JP: {
    eyebrow: 'カスタマージャーニー · スワイプカード',
    title: '最初の関心から確かな信頼へ',
    subtitle:
      '左右にスワイプしてキーストーンのカスタマージャーニーを巡る——理念、グローバル法人体制、公式パートナー網、ダイレクト決済まで一望できます。',
    swipeHint: 'カードを左右にスワイプ · ドラッグ、矢印ボタン、ステップ選択に対応',
    prev: '前へ',
    next: '次へ',
    swipeLeftCue: '次のステップ →',
    swipeRightCue: '← 前へ',
  },
};

const CARDS_BY_LANG: Record<string, JourneySwipeCard[]> = {
  EN: [
    {
      step: '01',
      journeyStage: 'STEP 01 · CURIOSITY',
      title: 'Clarity Before Complexity',
      subtitle: 'Knowledge creates understanding. Understanding creates better decisions.',
      description:
        'Every engagement begins with clarity. Anchored at Merdeka 118 in Kuala Lumpur, Keystone aligns intellectual rigor, practical software engineering, and cross-border governance into one coherent architecture.',
      highlights: [
        'Three-entity architecture spanning Malaysia & Delaware, USA',
        'Multilingual stewardship across English, Mandarin, Malay & Japanese',
        'Headquartered at Level 21 & 22, Presint Merdeka 118',
      ],
      footerNote: 'Kuala Lumpur · Delaware · Global Ecosystem',
      ctaLabel: 'View Architecture',
      ctaHref: '#engine',
      icon: 'compass',
      accentClass: 'border-t-amber-600/80',
    },
    {
      step: '02',
      journeyStage: 'STEP 02 · INTELLECTUAL CORE',
      title: 'Keystone Intelligence Global',
      subtitle: 'Frameworks, Methodologies & Kaito AI Ambassador',
      description:
        'The intellectual foundation where proprietary methodologies, compliance blueprints, and strategic insights originate — paired with Kaito to translate complex systems into approachable understanding.',
      highlights: [
        'Verified active global LEI record via LEI Worldwide',
        'Official SSM Malaysia BizTrust verification QR',
        'Intelligence · Insights · Impact mandate',
      ],
      footerNote: 'Ideas & Intellectual Property · Malaysia HQ',
      ctaLabel: 'Expand LEI Record',
      ctaHref: '#engine',
      icon: 'brain',
      accentClass: 'border-t-slate-800',
    },
    {
      step: '03',
      journeyStage: 'STEP 03 · DIGITAL EXECUTION',
      title: 'Keystone Digital Sdn Bhd',
      subtitle: 'Turning Methodology into Production Software',
      description:
        'Where Keystone’s ideas become working tools — practical software platforms, automated operational workflows, and accessible digital infrastructure built for real businesses.',
      highlights: [
        'Verified active global LEI via Ubisecure RapidLEI & Nasdaq LEI',
        'Microsoft Partner Marketplace listed capability',
        'Direct PayNet DuitNow EMVCo dynamic payment rail',
      ],
      footerNote: 'Technology & Software Factory · Malaysia',
      ctaLabel: 'Explore Capabilities',
      ctaHref: '#landscape',
      icon: 'cpu',
      accentClass: 'border-t-emerald-700',
    },
    {
      step: '04',
      journeyStage: 'STEP 04 · GLOBAL REACH',
      title: 'US Extension & Enterprise Networks',
      subtitle: 'Keystone Insights Corp (Delaware) · Verified Global Standards',
      description:
        'Extending commercial engineering and cross-border technology advisory into North America with verified international enterprise procurement networks and identity consortia.',
      highlights: [
        'SAP Ariba Business Network & Microsoft Partner Marketplace',
        'Bloomberg LEI & GS1 US verified corporate standing',
        'PKI Consortium · Cloud Signature Consortium · OpenID · Unicode',
      ],
      footerNote: 'Delaware Corporation · Lewes, United States',
      ctaLabel: 'SAP Ariba Profile',
      ctaHref:
        'https://portal.us.bn.cloud.ariba.com/dashboard/public/appext/company-profile#/?bnoId=BNO-100000187850630',
      secondaryLink: {
        label: 'Microsoft Partner',
        href: 'https://marketplace.microsoft.com/en-us/partners/467acc8f-1561-4618-b4c1-42687f023793/overview',
        external: true,
      },
      icon: 'globe',
      accentClass: 'border-t-blue-700',
    },
    {
      step: '05',
      journeyStage: 'STEP 05 · TRUST & LEADERSHIP',
      title: 'Founder Stewardship & Qualifications',
      subtitle: 'Owen Lim — Chartered Banking, OpenAPI & Quantum Readiness',
      description:
        'Grounded in private wealth discipline, client craftsmanship, and five spoken languages, Keystone’s leadership bridges institutional financial governance with modern open-API and quantum security awareness.',
      highlights: [
        'Associate Chartered Banker (ACB) — AICB Credly Verified',
        'OpenAPI Fundamentals — The Linux Foundation',
        'Introduction to Quantum Technologies — QSECDEF',
      ],
      footerNote: 'Five Languages · Credly & Certificate Verified',
      ctaLabel: 'Meet the Founder',
      ctaHref: '#founder',
      icon: 'founder',
      accentClass: 'border-t-amber-700',
    },
    {
      step: '06',
      journeyStage: 'STEP 06 · DIRECT ACTION',
      title: 'Settlement & Executive Consultation',
      subtitle: 'Dynamic DuitNow Payment Gateway & Direct Dispatch',
      description:
        'Move seamlessly from discovery to action with live dynamic DuitNow MYR QR settlement, direct WeChat & WhatsApp channels, five official corporate email routes, and concise executive scheduling.',
      highlights: [
        'Live dynamic DuitNow EMVCo QR with custom MYR & reference',
        'Direct WeChat, WhatsApp, LinkedIn & multi-domain official emails',
        'Published Privacy Policy & RFC 9116 Security Policy',
      ],
      footerNote: 'Dynamic MYR Rail · Direct Executive Access',
      ctaLabel: 'Open Payment Gateway',
      ctaHref: '#payment',
      secondaryLink: { label: 'Book Appointment', href: '#contact', external: false },
      icon: 'payment',
      accentClass: 'border-t-[#E6005C]',
    },
  ],
  CN: [
    {
      step: '01',
      journeyStage: '第 01 步 · 初识理念',
      title: '化繁为简，洞见未来',
      subtitle: '知识孕育理解，理解驱动更优决策。',
      description:
        '每一次合作皆始于清晰。总部位于吉隆坡默迪卡 118，基石生态将深度智识、实用软件工程与跨境治理融为一体，打造可持续的全球架构。',
      highlights: [
        '横跨马来西亚与美国特拉华州的三实体全球布局',
        '中、英、马、日多语种国际运营视野',
        '坐落于吉隆坡默迪卡 118（21 & 22 层）',
      ],
      footerNote: '吉隆坡 · 特拉华州 · 全球生态',
      ctaLabel: '探索生态架构',
      ctaHref: '#engine',
      icon: 'compass',
      accentClass: 'border-t-amber-600/80',
    },
    {
      step: '02',
      journeyStage: '第 02 步 · 智识核心',
      title: '基石智慧 (Keystone Intelligence Global)',
      subtitle: '原创方法论、框架与 AI 大使 Kaito',
      description:
        '作为生态的智识中枢，专注原创框架与战略洞见，并携手马来西亚 AI 知识大使 Kaito，将专业架构转化为通俗易懂的共识。',
      highlights: [
        '通过 LEI Worldwide 官方核验的全球法人档案',
        '马来西亚 SSM BizTrust 官方二维码认证',
        '智识 · 洞见 · 影响三大核心支柱',
      ],
      footerNote: '思想与知识产权 · 马来西亚总部',
      ctaLabel: '展开 LEI 档案',
      ctaHref: '#engine',
      icon: 'brain',
      accentClass: 'border-t-slate-800',
    },
    {
      step: '03',
      journeyStage: '第 03 步 · 数字落地',
      title: '基石科技 (Keystone Digital Sdn Bhd)',
      subtitle: '将原创框架转化为生产级软件工具',
      description:
        '将基石智慧的研究与方法论落地为实用软件平台、自动化工作流与可扩展商业数字设施，让技术真正服务真实企业。',
      highlights: [
        '通过 RapidLEI 与 Nasdaq LEI 核验的全球实体档案',
        'Microsoft Partner Marketplace 官方合作伙伴名录',
        '集成 PayNet DuitNow EMVCo 动态实时结算通道',
      ],
      footerNote: '科技与软件工场 · 马来西亚',
      ctaLabel: '了解核心业务',
      ctaHref: '#landscape',
      icon: 'cpu',
      accentClass: 'border-t-emerald-700',
    },
    {
      step: '04',
      journeyStage: '第 04 步 · 全球标准',
      title: '美国商业延伸与企业合作网络',
      subtitle: 'Keystone Insights Corp (特拉华州) · 国际联盟认证',
      description:
        '将企业软件工程与跨境技术咨询延伸至北美市场，依托国际企业采购网络及密码学、数字身份标准组织建立可验证信任。',
      highlights: [
        'SAP Ariba 商业网络与 Microsoft Partner 官方认证',
        'Bloomberg LEI 与 GS1 US 官方实体背书',
        'PKI 联盟 · 云签名联盟 · OpenID 基金会 · Unicode 联盟',
      ],
      footerNote: '美国特拉华州股份有限公司',
      ctaLabel: 'SAP Ariba 档案',
      ctaHref:
        'https://portal.us.bn.cloud.ariba.com/dashboard/public/appext/company-profile#/?bnoId=BNO-100000187850630',
      secondaryLink: {
        label: 'Microsoft Partner',
        href: 'https://marketplace.microsoft.com/en-us/partners/467acc8f-1561-4618-b4c1-42687f023793/overview',
        external: true,
      },
      icon: 'globe',
      accentClass: 'border-t-blue-700',
    },
    {
      step: '05',
      journeyStage: '第 05 步 · 信赖领航',
      title: '创始人背景与权威资质',
      subtitle: 'Owen Lim — 特许银行、OpenAPI 与量子安全视野',
      description:
        '融合私人财富管理纪律、五语种全球视野与现代开放接口及量子技术认证，以诚信与匠心守护每一次合作。',
      highlights: [
        'AICB 特许副银行家 (ACB) — Credly 官方徽章',
        'The Linux Foundation — OpenAPI 基础认证',
        'QSECDEF — 量子技术导论认证',
      ],
      footerNote: '五语种背景 · 官方证书可预览核验',
      ctaLabel: '认识创始人',
      ctaHref: '#founder',
      icon: 'founder',
      accentClass: 'border-t-amber-700',
    },
    {
      step: '06',
      journeyStage: '第 06 步 · 即刻启程',
      title: '动态支付与高管预约',
      subtitle: 'DuitNow 动态网关与多渠道直联',
      description:
        '支持自定义马币金额与参考号的 DuitNow EMVCo 动态二维码，同时提供微信、WhatsApp、五大官方邮箱与精简预约表单。',
      highlights: [
        '实时生成带金额与参考号的 DuitNow EMVCo 动态二维码',
        '支持微信、WhatsApp、领英与五大官方域名邮箱',
        '完整公开的隐私政策与 RFC 9116 安全政策',
      ],
      footerNote: '动态马币结算 · 高管直联',
      ctaLabel: '进入支付网关',
      ctaHref: '#payment',
      secondaryLink: { label: '预约咨询', href: '#contact', external: false },
      icon: 'payment',
      accentClass: 'border-t-[#E6005C]',
    },
  ],
  MY: [
    {
      step: '01',
      journeyStage: 'LANGKAH 01 · RASA INGIN TAHU',
      title: 'Kejelasan Mendahului Kerumitan',
      subtitle: 'Pengetahuan mencipta pemahaman. Pemahaman melahirkan keputusan lebih baik.',
      description:
        'Berpusat di Merdeka 118 Kuala Lumpur, ekosistem Keystone menyatukan ketelitian intelektual, kejuruteraan perisian praktikal dan tadbir urus rentas sempadan.',
      highlights: [
        'Seni bina tiga entiti merentasi Malaysia & Delaware, AS',
        'Operasi pelbagai bahasa EN · CN · MY · JP',
        'Beribu pejabat di Aras 21 & 22, Presint Merdeka 118',
      ],
      footerNote: 'Kuala Lumpur · Delaware · Ekosistem Global',
      ctaLabel: 'Lihat Seni Bina',
      ctaHref: '#engine',
      icon: 'compass',
      accentClass: 'border-t-amber-600/80',
    },
    {
      step: '02',
      journeyStage: 'LANGKAH 02 · TERAS INTELEKTUAL',
      title: 'Keystone Intelligence Global',
      subtitle: 'Kerangka, Metodologi & Duta AI Kaito',
      description:
        'Asas intelektual di mana metodologi, pelan pematuhan dan pandangan strategik dibangunkan bersama Kaito untuk mendekatkan seni bina teknikal kepada komuniti.',
      highlights: [
        'Rekod LEI global aktif disahkan melalui LEI Worldwide',
        'QR pengesahan rasmi SSM Malaysia BizTrust',
        'Mandat Intelligence · Insights · Impact',
      ],
      footerNote: 'Idea & Harta Intelek · Ibu Pejabat Malaysia',
      ctaLabel: 'Buka Rekod LEI',
      ctaHref: '#engine',
      icon: 'brain',
      accentClass: 'border-t-slate-800',
    },
    {
      step: '03',
      journeyStage: 'LANGKAH 03 · PELAKSANAAN DIGITAL',
      title: 'Keystone Digital Sdn Bhd',
      subtitle: 'Menukar Metodologi kepada Perisian Produksi',
      description:
        'Menukar idea Keystone menjadi platform perisian praktikal, aliran kerja automatik dan infrastruktur digital berskala untuk perniagaan sebenar.',
      highlights: [
        'Rekod LEI global aktif melalui RapidLEI & Nasdaq LEI',
        'Tersenarai di Microsoft Partner Marketplace',
        'Saluran pembayaran dinamik DuitNow EMVCo PayNet',
      ],
      footerNote: 'Kilang Teknologi & Perisian · Malaysia',
      ctaLabel: 'Lihat Keupayaan',
      ctaHref: '#landscape',
      icon: 'cpu',
      accentClass: 'border-t-emerald-700',
    },
    {
      step: '04',
      journeyStage: 'LANGKAH 04 · JANGKAUAN GLOBAL',
      title: 'Perluasan AS & Rangkaian Perusahaan',
      subtitle: 'Keystone Insights Corp (Delaware) · Piawaian Global',
      description:
        'Memperluaskan kejuruteraan perisian dan nasihat teknologi rentas sempadan ke Amerika Utara bersama rangkaian perolehan perusahaan global dan konsortium identiti.',
      highlights: [
        'SAP Ariba Business Network & Microsoft Partner Marketplace',
        'Pengesahan rasmi Bloomberg LEI & GS1 US',
        'PKI Consortium · Cloud Signature Consortium · OpenID · Unicode',
      ],
      footerNote: 'Korporasi Delaware · Amerika Syarikat',
      ctaLabel: 'Profil SAP Ariba',
      ctaHref:
        'https://portal.us.bn.cloud.ariba.com/dashboard/public/appext/company-profile#/?bnoId=BNO-100000187850630',
      secondaryLink: {
        label: 'Microsoft Partner',
        href: 'https://marketplace.microsoft.com/en-us/partners/467acc8f-1561-4618-b4c1-42687f023793/overview',
        external: true,
      },
      icon: 'globe',
      accentClass: 'border-t-blue-700',
    },
    {
      step: '05',
      journeyStage: 'LANGKAH 05 · KEPERCAYAAN',
      title: 'Kepimpinan & Kelayakan Pengasas',
      subtitle: 'Owen Lim — Perbankan Bertauliah, OpenAPI & Kesediaan Kuantum',
      description:
        'Berteraskan disiplin pengurusan kekayaan, kefasihan lima bahasa serta pengiktirafan perbankan bertauliah, API terbuka dan teknologi kuantum.',
      highlights: [
        'Associate Chartered Banker (ACB) — Disahkan AICB di Credly',
        'OpenAPI Fundamentals — The Linux Foundation',
        'Introduction to Quantum Technologies — QSECDEF',
      ],
      footerNote: 'Lima Bahasa · Sijil & Lencana Disahkan',
      ctaLabel: 'Kenali Pengasas',
      ctaHref: '#founder',
      icon: 'founder',
      accentClass: 'border-t-amber-700',
    },
    {
      step: '06',
      journeyStage: 'LANGKAH 06 · TINDAKAN LANGSUNG',
      title: 'Penyelesaian & Konsultasi Eksekutif',
      subtitle: 'Gerbang DuitNow Dinamik & Hubungan Terus',
      description:
        'Beralih terus daripada penerokaan kepada tindakan dengan QR DuitNow MYR dinamik, WeChat, WhatsApp, 5 e-mel rasmi dan borang temujanji ringkas.',
      highlights: [
        'QR DuitNow EMVCo dinamik dengan jumlah MYR & rujukan',
        'Saluran terus WeChat, WhatsApp, LinkedIn & 5 e-mel rasmi',
        'Dasar Privasi & Dasar Keselamatan RFC 9116 yang telus',
      ],
      footerNote: 'Gerbang MYR Dinamik · Akses Eksekutif',
      ctaLabel: 'Buka Gerbang Bayaran',
      ctaHref: '#payment',
      secondaryLink: { label: 'Tempah Temujanji', href: '#contact', external: false },
      icon: 'payment',
      accentClass: 'border-t-[#E6005C]',
    },
  ],
  JP: [
    {
      step: '01',
      journeyStage: 'STEP 01 · 理念との出会い',
      title: '複雑さの先にある明晰さ',
      subtitle: '知識が理解を生み、理解がより良い決断を導く。',
      description:
        'クアラルンプールのムルデカ118を拠点に、知的枠組み・実用ソフトウェア・クロスボーダーガバナンスを一貫したグローバル構造へと統合します。',
      highlights: [
        'マレーシアと米国デラウェア州を結ぶ3法人グローバル体制',
        '英語・中国語・マレー語・日本語の多言語対応',
        'ムルデカ118（21・22階）をグローバル本社に設定',
      ],
      footerNote: 'クアラルンプール · デラウェア · グローバル基盤',
      ctaLabel: '構造を見る',
      ctaHref: '#engine',
      icon: 'compass',
      accentClass: 'border-t-amber-600/80',
    },
    {
      step: '02',
      journeyStage: 'STEP 02 · 知的中枢',
      title: 'Keystone Intelligence Global',
      subtitle: 'フレームワーク・知的財産・AI大使 Kaito',
      description:
        '独自の手法とガバナンス設計を生み出すエコシステムの頭脳として機能し、AIアンバサダー「Kaito」を通じてコミュニティへ分かりやすく届けます。',
      highlights: [
        'LEI Worldwide 公式照会対応の有効なグローバルLEI',
        'マレーシアSSM BizTrust 公式認証QRコード',
        'Intelligence · Insights · Impact の三本柱',
      ],
      footerNote: 'アイデア＆知的財産 · マレーシア本社',
      ctaLabel: 'LEIレコードを展開',
      ctaHref: '#engine',
      icon: 'brain',
      accentClass: 'border-t-slate-800',
    },
    {
      step: '03',
      journeyStage: 'STEP 03 · デジタル実装',
      title: 'Keystone Digital Sdn Bhd',
      subtitle: '研究成果を現場で動くソフトウェアへ',
      description:
        'キーストーンの知見を実用的なデジタル製品、業務自動化、拡張可能な商業プラットフォームへと実装します。',
      highlights: [
        'RapidLEI / Nasdaq LEI 照会対応のグローバルLEI',
        'Microsoft Partner Marketplace 公式掲載パートナー',
        'PayNet DuitNow EMVCo ダイナミック決済レール対応',
      ],
      footerNote: 'ソフトウェア開発拠点 · マレーシア',
      ctaLabel: '事業内容を見る',
      ctaHref: '#landscape',
      icon: 'cpu',
      accentClass: 'border-t-emerald-700',
    },
    {
      step: '04',
      journeyStage: 'STEP 04 · 国際展開と認証',
      title: '米国拠点とグローバルパートナー網',
      subtitle: 'Keystone Insights Corp (Delaware) · 国際標準準拠',
      description:
        '北米向けソフトウェア開発・クロスボーダー助言を展開し、国際企業調達ネットワークおよび暗号・デジタルID標準団体に参画しています。',
      highlights: [
        'SAP Ariba Business Network・Microsoft Partner 認定',
        'Bloomberg LEI・GS1 US 公式法人認証',
        'PKI Consortium · Cloud Signature · OpenID · Unicode',
      ],
      footerNote: '米国デラウェア州法人',
      ctaLabel: 'SAP Ariba プロフィール',
      ctaHref:
        'https://portal.us.bn.cloud.ariba.com/dashboard/public/appext/company-profile#/?bnoId=BNO-100000187850630',
      secondaryLink: {
        label: 'Microsoft Partner',
        href: 'https://marketplace.microsoft.com/en-us/partners/467acc8f-1561-4618-b4c1-42687f023793/overview',
        external: true,
      },
      icon: 'globe',
      accentClass: 'border-t-blue-700',
    },
    {
      step: '05',
      journeyStage: 'STEP 05 · 信頼とリーダーシップ',
      title: '創業者の経歴と認定資格',
      subtitle: 'Owen Lim — チャータード銀行・OpenAPI・量子セキュリティ',
      description:
        'プライベートバンキングの規律と5カ国語の国際感覚に、オープンAPI設計および量子セキュリティの知見を融合しています。',
      highlights: [
        'Associate Chartered Banker (ACB) — AICB Credly認定',
        'OpenAPI Fundamentals — The Linux Foundation',
        'Introduction to Quantum Technologies — QSECDEF',
      ],
      footerNote: '5言語対応 · 公式証明書プレビュー対応',
      ctaLabel: '創業者を見る',
      ctaHref: '#founder',
      icon: 'founder',
      accentClass: 'border-t-amber-700',
    },
    {
      step: '06',
      journeyStage: 'STEP 06 · アクション',
      title: 'ダイナミック決済とご相談',
      subtitle: 'DuitNow動的QRゲートウェイ＆ダイレクト窓口',
      description:
        'MYR金額と請求IDを組み込めるEMVCo準拠DuitNow動的QR決済に加え、WeChat・WhatsApp・5つの公式メールとコンパクトな予約窓口を備えています。',
      highlights: [
        '金額指定・参照ID対応のライブDuitNow動的QR',
        'WeChat・WhatsApp・LinkedIn・5つの公式メール窓口',
        'プライバシーポリシーおよびRFC 9116セキュリティポリシー',
      ],
      footerNote: '動的MYR決済 · 直接相談窓口',
      ctaLabel: '決済ゲートウェイ',
      ctaHref: '#payment',
      secondaryLink: { label: '面談を予約', href: '#contact', external: false },
      icon: 'payment',
      accentClass: 'border-t-[#E6005C]',
    },
  ],
};

function CardIcon({ name }: { name: JourneySwipeCard['icon'] }) {
  switch (name) {
    case 'compass':
      return <Compass size={17} />;
    case 'brain':
      return <ShieldCheck size={17} />;
    case 'cpu':
      return <Cpu size={17} />;
    case 'globe':
      return <Globe2 size={17} />;
    case 'founder':
      return <UserCheck size={17} />;
    case 'payment':
      return <QrCode size={17} />;
    default:
      return <Building2 size={17} />;
  }
}

export const RotatingDiscoveryDeck: React.FC<RotatingDiscoveryDeckProps> = ({ lang }) => {
  const header = DECK_HEADER[lang] || DECK_HEADER.EN;
  const cards = CARDS_BY_LANG[lang] || CARDS_BY_LANG.EN;
  const shouldReduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const total = cards.length;

  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-220, 0, 220], [-8, 0, 8]);
  const nextCueOpacity = useTransform(dragX, [-110, -25, 0], [1, 0.3, 0]);
  const prevCueOpacity = useTransform(dragX, [0, 25, 110], [0, 0.3, 1]);

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const jumpTo = (idx: number) => {
    setDirection(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  const activeCard = cards[activeIndex];
  const nextCard1 = cards[(activeIndex + 1) % total];
  const nextCard2 = cards[(activeIndex + 2) % total];

  return (
    <section
      id="discovery"
      aria-label={header.title}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="border-b border-[var(--border-muted)] bg-[var(--bg-surface)] py-14 sm:py-20 px-4 sm:px-6 lg:px-12 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 sm:mb-9">
          <div className="max-w-2xl">
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[var(--accent-taupe)] font-semibold block mb-2">
              {header.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-normal text-[var(--ink-primary)] tracking-tight">
              {header.title}
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
              {header.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start lg:self-end">
            <span className="text-xs font-mono tabular-nums text-[var(--ink-secondary)] mr-2">
              {activeCard.step} / 0{total}
            </span>
            <button
              type="button"
              onClick={goPrev}
              className="p-2.5 rounded-md border border-[var(--border-muted)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)] transition-colors cursor-pointer"
              aria-label={header.prev}
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="p-2.5 rounded-md border border-[var(--border-muted)] bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:opacity-90 transition-opacity cursor-pointer"
              aria-label={header.next}
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Customer Journey Step Selector Strip */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-7">
          {cards.map((card, idx) => {
            const isActive = idx === activeIndex;
            const isPassed = idx < activeIndex;
            return (
              <button
                key={card.step}
                type="button"
                onClick={() => jumpTo(idx)}
                className={`text-left px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] border-[var(--ink-primary)] shadow-xs'
                    : isPassed
                    ? 'bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--accent-taupe)]/40 hover:border-[var(--ink-primary)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--ink-secondary)] border-[var(--border-muted)] hover:border-[var(--accent-taupe)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <div className="text-[9.5px] font-mono tabular-nums opacity-75">
                  STEP {card.step}
                </div>
                <div className="text-[11px] font-semibold truncate mt-0.5">{card.title}</div>
              </button>
            );
          })}
        </div>

        {/* SWIPEABLE CUSTOMER JOURNEY CARD STACK */}
        <div className="relative mx-auto max-w-[680px] min-h-[430px] sm:min-h-[395px] flex items-center justify-center py-3">
          {/* Depth Card 2 (furthest back in deck) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 sm:inset-x-8 top-8 bottom-0 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-muted)] opacity-45 scale-[0.94] translate-y-4 transition-transform"
          />

          {/* Depth Card 1 (next up in deck) */}
          <div
            aria-hidden="true"
            onClick={goNext}
            className="hidden sm:flex flex-col justify-end absolute inset-x-3 top-5 bottom-1 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-muted)] opacity-75 scale-[0.97] translate-y-2 p-5 cursor-pointer hover:opacity-90 transition-opacity"
          >
            <div className="flex items-center justify-between text-[10px] font-mono text-[var(--ink-secondary)]">
              <span>Up Next · {nextCard1.journeyStage}</span>
              <span className="truncate max-w-[240px]">{nextCard1.title}</span>
            </div>
          </div>

          {/* Active Interactive Swipe Card */}
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.article
              key={`${lang}-${activeCard.step}`}
              custom={direction}
              style={{
                x: dragX,
                rotate: shouldReduceMotion ? 0 : dragRotate,
              }}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction > 0 ? 120 : -120, scale: 0.96 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction > 0 ? -180 : 180, scale: 0.94 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.15 }
                  : { type: 'spring', stiffness: 300, damping: 28, mass: 0.85 }
              }
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.45}
              onDragEnd={(_, info) => {
                if (info.offset.x < -55 || info.velocity.x < -300) {
                  goNext();
                } else if (info.offset.x > 55 || info.velocity.x > 300) {
                  goPrev();
                }
                dragX.set(0);
              }}
              className={`relative z-20 w-full bg-[var(--bg-canvas)] border border-[var(--border-muted)] border-t-4 ${activeCard.accentClass} rounded-2xl p-6 sm:p-8 shadow-lg select-none cursor-grab active:cursor-grabbing touch-pan-y`}
            >
              {/* Live Drag Direction Cues */}
              <motion.div
                style={{ opacity: nextCueOpacity }}
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-5 px-2.5 py-1 rounded bg-[var(--ink-primary)] text-[var(--bg-canvas)] text-[10px] font-mono uppercase tracking-wider"
              >
                {header.swipeLeftCue}
              </motion.div>
              <motion.div
                style={{ opacity: prevCueOpacity }}
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-5 px-2.5 py-1 rounded bg-[var(--accent-taupe)] text-white text-[10px] font-mono uppercase tracking-wider"
              >
                {header.swipeRightCue}
              </motion.div>

              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--accent-taupe)] font-semibold">
                  <span className="w-7 h-7 rounded-md bg-[var(--bg-surface)] border border-[var(--border-muted)] flex items-center justify-center text-[var(--ink-primary)]">
                    <CardIcon name={activeCard.icon} />
                  </span>
                  <span>{activeCard.journeyStage}</span>
                </div>

                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[var(--ink-secondary)]">
                  <Hand size={11} className="opacity-70" />
                  <span>Swipe</span>
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl lg:text-[26px] font-serif font-normal text-[var(--ink-primary)] leading-snug tracking-tight">
                {activeCard.title}
              </h3>
              <p className="text-xs sm:text-sm italic text-[var(--accent-taupe)] mt-1 mb-4">
                {activeCard.subtitle}
              </p>

              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed mb-5">
                {activeCard.description}
              </p>

              <ul className="space-y-2 mb-6 border-t border-[var(--border-muted)]/70 pt-4">
                {activeCard.highlights.map((item, hIdx) => (
                  <li
                    key={hIdx}
                    className="flex items-start gap-2.5 text-xs text-[var(--ink-primary)] leading-snug"
                  >
                    <span className="text-[10px] font-mono tabular-nums text-[var(--accent-taupe)] mt-0.5 shrink-0">
                      0{hIdx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-muted)]/70">
                <span className="text-[10.5px] font-mono text-[var(--ink-secondary)]">
                  {activeCard.footerNote}
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  {activeCard.secondaryLink && (
                    <a
                      href={activeCard.secondaryLink.href}
                      target={activeCard.secondaryLink.external ? '_blank' : undefined}
                      rel={activeCard.secondaryLink.external ? 'noopener noreferrer' : undefined}
                      onPointerDown={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-mono font-medium rounded-md border border-[var(--border-muted)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)] transition-colors"
                    >
                      <span>{activeCard.secondaryLink.label}</span>
                      {activeCard.secondaryLink.external && <ExternalLink size={11} />}
                    </a>
                  )}

                  <a
                    href={activeCard.ctaHref}
                    target={activeCard.ctaHref.startsWith('http') ? '_blank' : undefined}
                    rel={activeCard.ctaHref.startsWith('http') ? 'noopener noreferrer' : undefined}
                    onPointerDown={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-[11px] font-mono font-medium rounded-md bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:opacity-90 transition-opacity"
                  >
                    <span>{activeCard.ctaLabel}</span>
                    {activeCard.ctaHref.startsWith('http') ? (
                      <ExternalLink size={12} />
                    ) : (
                      <ArrowRight size={12} />
                    )}
                  </a>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>

          {/* Subtle invisible prefetch reference for smooth deck perception */}
          <span className="sr-only">{nextCard2.title}</span>
        </div>

        {/* Bottom Progress Bar & Swipe Hint */}
        <div className="mt-6 max-w-[680px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-[var(--ink-secondary)]">
          <span>{header.swipeHint}</span>
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Journey steps">
            {cards.map((c, idx) => (
              <button
                key={c.step}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Step ${c.step}: ${c.title}`}
                onClick={() => jumpTo(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-7 bg-[var(--ink-primary)]'
                    : 'w-2 bg-[var(--border-muted)] hover:bg-[var(--accent-taupe)]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
