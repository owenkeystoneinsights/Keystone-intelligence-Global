import React, { useState, useEffect } from 'react';
import { Shield, ArrowRight, Mail, Phone, MapPin, Globe, BarChart3, Leaf, Menu, X, Sparkles, ExternalLink, Building2, Linkedin, FileText, Copy, Check, MessageCircle, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import ContactForm from './components/ContactForm';
import { KeystoneLogo } from './components/KeystoneLogo';
import { KaitoIllustration } from './components/KaitoIllustration';
import { KlLandmarks } from './components/KlLandmarks';
import { PnbMapWidget } from './components/PnbMapWidget';
import { TallestBuildingsWidget } from './components/TallestBuildingsWidget';
import { FounderConstellationSky } from './components/FounderConstellationSky';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { Merdeka118Hologram } from './components/Merdeka118Hologram';
import { FounderCredentials } from './components/FounderCredentials';
import { RotatingDiscoveryDeck } from './components/RotatingDiscoveryDeck';
import { DynamicPaymentGateway } from './components/DynamicPaymentGateway';
import { EmbeddedLeiRecord, type LeiHtmlRecordData } from './components/EmbeddedLeiRecord';

const translations = {
  EN: {
    tagline: 'Built in Malaysia, powered by Kaito, Headquarter in 118',
    photoCredit: 'Visual / Photography: Merdeka 118 • PNB Merdeka Ventures / Fender Katsalidis',
    mandate: 'The Keystone ecosystem exists to turn knowledge, technology, capital and human potential into sustainable impact.',
    nav: { overview: 'Home', discovery: 'Journey', engine: 'Companies', landscape: 'What We Do', founder: 'Founder', payment: 'Pay', contact: 'Contact' },
    hero: {
      badge: 'Keystone Intelligence Global',
      title: 'Navigating a complex world with clarity',
      philosophyHeader: 'Our Philosophy',
      philosophySteps: [
        'Knowledge creates understanding.',
        'Understanding leads to better decisions.',
        'Better decisions create lasting impact.'
      ],
      mission: 'Keystone brings together ideas, technology, capital, and people to create lasting, sustainable impact.',
      explore: 'Meet Our Companies',
      contact: 'Book a Meeting'
    },
    landscape: {
      eyebrow: 'HERITAGE & ARCHITECTURE',
      title: "Malaysia's Iconic Landscape",
      subtitle: 'Landmarks defining the heritage, skyline, and cultural foundations of Malaysia.',
      klIcons: 'KL Icons',
      beyondKl: 'Beyond KL',
      tableHeaders: { num: '#', landmark: 'Landmark', state: 'State / Location' },
      klList: [
        { name: 'Merdeka 118 (PNB 118)', desc: "At 678.9m, the second-tallest building in the world. A glass-and-steel spire overlooking Stadium Merdeka — the very spot where Malaya's independence was declared." },
        { name: 'Carcosa Seri Negara', desc: "Two colonial-era mansions (1897 & 1913) set within Lake Gardens. Birthplace of the Merdeka negotiations, former residence of the first King, and a living heritage site." },
        { name: 'Petronas Twin Towers (KLCC)', desc: "Once the world's tallest buildings (1998–2004), these 88-storey Islamic-geometry-inspired towers remain the most recognisable symbol of modern Malaysia." }
      ],
      beyondList: [
        { name: 'George Town UNESCO Heritage Zone', state: 'Penang' },
        { name: 'Sarawak State Legislative Assembly Building', state: 'Kuching, Sarawak' },
        { name: 'Gunung Mulu National Park (UNESCO)', state: 'Sarawak' },
        { name: 'Mount Kinabalu (UNESCO)', state: 'Sabah' },
        { name: 'Batu Caves', state: 'Selangor' },
        { name: 'Sultan Ibrahim Building', state: 'Johor Bahru, Johor' },
        { name: "The Founder's Home & Restaurants — Contact for more details", state: 'Johor Bahru, Johor' }
      ]
    },
    engineSection: {
      eyebrow: 'Our Companies',
      title: 'The Keystone Group',
      subtitle: 'Three connected companies spanning strategy and intellectual property in Malaysia, software development, and US commercial operations.',
      visionLabel: 'Vision',
      missionLabel: 'Mission',
      upcomingPlaceholder: '[Keystone Insights Corp]',
      upcomingSub: 'US Commercial Extension'
    },
    status: {
      active: 'Active Entity',
      upcomingCSR: 'Active US Entity'
    },
    entities: [
      {
        domain: 'IDEAS & INTELLECTUAL PROPERTY',
        roleBadge: 'The Creator • The Brain',
        name: 'Keystone Intelligence Global',
        reg: 'Malaysia Registered Entity · SSM Verified',
        statusKey: 'active',
        summary: 'Keystone Intelligence Global is the intellectual foundation of the Keystone ecosystem — developing ideas, knowledge, frameworks and solutions designed to create meaningful and sustainable impact. It is where the thinking happens.',
        pillars: 'Intelligence · Insights · Impact',
        vision: 'To make useful knowledge accessible, actionable and impactful for a better world.',
        mission: 'To develop, preserve and share knowledge, ideas and innovative solutions that help individuals, organisations and communities make better decisions and create lasting positive impact.'
      },
      {
        domain: 'TECHNOLOGY & SOFTWARE',
        roleBadge: 'The Builder • The Tech Factory',
        name: 'Keystone Digital Sdn Bhd',
        reg: 'Malaysia Private Limited · SSM Verified',
        statusKey: 'active',
        description: "Keystone Digital is where Keystone's ideas become working tools. It takes the intellectual property, methodologies, and frameworks developed by Keystone Intelligence Global and turns them into practical digital products — built to solve real problems for real businesses and everyday users alike.\n\nKeystone Digital operates on a simple principle: technology should make intelligence useful, scalable, and accessible — not locked behind complexity or cost that only the largest players can afford.",
        vision: 'To build technology that makes intelligence useful, scalable and accessible.',
        mission: 'To transform ideas, knowledge and intellectual property into practical digital solutions that solve real-world problems and create sustainable commercial value.'
      },
      {
        domain: 'UNITED STATES COMMERCIAL EXTENSION',
        roleBadge: 'The US Arm • Commercial Extension',
        name: 'Keystone Insights Corp',
        reg: 'Delaware Corporation · Est. Sept 22, 2026',
        statusKey: 'active',
        summary: 'Keystone Insights Corp is a Delaware corporation incorporated on September 22, 2026 (16192 Coastal Highway, Lewes, DE 19958, Sussex County), serving as the commercial extension of Keystone in the United States.',
        description: "Keystone Insights Corp represents the official extension of Keystone's commercial activities in the United States. Incorporated under the laws of Delaware, the company delivers enterprise software engineering, digital technology consulting, and cross-border tech advisory.\n\nIt connects Keystone's proprietary intellectual frameworks and digital engineering factory with North American commercial enterprises seeking resilient software architecture and strategic tech advisory.",
        pillars: 'Software Engineering · Digital Consulting · Cross-Border Tech',
        vision: 'To bridge APAC and North American enterprise digital technology and commercial ecosystems.',
        mission: 'To extend Keystone\'s commercial capabilities into the United States, delivering practical, scalable digital software solutions and strategic enterprise technology consulting.'
      }
    ],
    kaito: {
      sectionEyebrow: 'AI Ambassador & Influencer Profile',
      badge: 'Malaysia AI Influencer & Knowledge Ambassador',
      title: 'Meet Kaito (カイトー / 凯托)',
      quote: '"Hi, I\'m Kaito. Together, we build a sustainable future."',
      desc: 'Kaito serves as the friendly AI persona and knowledge ambassador of the Keystone ecosystem bridging technical architectures and compliance blueprints with everyday community understanding.',
      handlesHeader: 'Kaito Official Social Handles',
      lineTitle: 'Kaito Official LINE',
      lineHandle: 'Official',
      lineDesc: 'Scan with LINE to connect with Kaito directly for inquiries, announcements, and direct bilingual updates.',
      lineAction: 'Add Kaito on LINE'
    },
    founder: {
      eyebrow: 'FOUNDER PROFILE',
      name: 'OWEN LIM',
      title: 'Founder, Keystone',
      p1: "Owen Lim's path started further from finance than most would guess — an early chapter in luxury retail, where he learned how much craft, patience, and reading people go into building trust with a single customer. That instinct carried into private wealth management, where he built his career as a Chartered Banker — a world of numbers, risk, and other people's futures.",
      p2: "That grounding eventually led him to build Keystone: an ecosystem spanning intellectual property, technology, and forthcoming philanthropic initiatives, each entity designed to do one thing well and do it honestly.",
      p3: "Fluent in English, Bahasa Malaysia, Mandarin, Japanese, and French, Owen brings a genuinely global lens to everything he builds — but the philosophy underneath it is simple, and borrowed from a game he's played most of his life: badminton.",
      p4: "If you notice my logo, the 'O' as my initial incorporates a badminton shuttlecock. That is my personal identity because I believe that the court is a place where memories are preserved and power distance dissolves — on court, everyone is simply chasing the shuttle. Let me end this with what Siri reminded me of today as below:",
      quote: '"May you always carry the courage to explore, the kindness to uplift others, and the curiosity to find wonder in everyday life."',
      quoteAuthor: '— Owen, Founder, Keystone & Creator of Kaito',
      motto: 'INTELLIGENCE • INSIGHTS • IMPACT'
    },
    contactSection: {
      eyebrow: 'INQUIRY & CONSULTATION',
      title: 'Global Headquarters & Direct Inquiries',
      subtitle: 'Reach out to our executive team directly or submit a project consultation request.',
      labels: {
        primaryEmail: 'Primary Email',
        secondaryEmail: 'Secondary Email',
        openMailbox: 'Open Mailbox',
        openGmail: 'Open Gmail',
        telephone: 'Direct Telephone Line',
        callDirect: 'Call Directly',
        openWhatsApp: 'WhatsApp Line',
        linkedin: 'Founder LinkedIn Profile',
        hqAddress: 'Global Headquarters',
        addressText: 'Level 21 & 22, Presint Merdeka 118, Kuala Lumpur City Centre, 50000 Kuala Lumpur, Malaysia',
        hqFb: 'Keystone Insights Facebook (Global HQ)'
      }
    },
    footer: {
      rights: 'All Rights Reserved.'
    }
  },
  CN: {
    tagline: '马来西亚制造 • Kaito赋能 • 118总部',
    photoCredit: '视觉呈现 / 摄影：默迪卡 118 • PNB Merdeka Ventures / Fender Katsalidis',
    mandate: '基石生态系统 (Keystone Ecosystem) 的存在，旨在将知识、科技、资本与人类潜能转化为可持续的深远影响力。',
    nav: { overview: '概览', discovery: '探索卡片', engine: '架构与实体', landscape: '核心业务与景观', founder: '创始人', payment: '动态支付', contact: '联系我们' },
    hero: {
      badge: '基石智慧 (Keystone Intelligence) 生态',
      title: '在复杂世界中破局前行',
      philosophyHeader: '基石 (Keystone) — 核心哲学',
      philosophySteps: [
        '知识孕育理解。',
        '理解驱动更优决策。',
        '更优决策创造深远影响。'
      ],
      mission: '基石生态系统 (Keystone Ecosystem) 的存在，旨在将知识、科技、资本与人类潜能转化为可持续的深远影响力。',
      explore: '探索生态架构',
      contact: '预约咨询'
    },
    landscape: {
      eyebrow: '历史遗产与建筑',
      title: "马来西亚标志性景观",
      subtitle: '定义马来西亚历史遗产、天际线与文化基石的地标建筑。',
      klIcons: '吉隆坡地标',
      beyondKl: '吉隆坡以外',
      tableHeaders: { num: '#', landmark: '地标建筑', state: '州属 / 地点' },
      klList: [
        { name: '默迪卡 118 (PNB 118)', desc: "高 678.9 米，全球第二高楼。玻璃钢尖顶俯瞰默迪卡体育场——马来亚宣告独立的历史圣地。" },
        { name: 'Carcosa Seri Negara', desc: "位于湖滨公园的两栋殖民时期官邸（1897及1913年）。默迪卡独立谈判诞生地、历代最高元首宅邸与活态文化遗产。" },
        { name: '双子塔 (KLCC)', desc: "曾为世界最高建筑（1998–2004年），融入伊斯兰几何美学的 88 层双子塔，依然是现代马来西亚最具辨识度的象征。" }
      ],
      beyondList: [
        { name: '乔治城联合国教科文组织遗产区', state: '槟城' },
        { name: '砂拉越州议会大厦', state: '砂拉越古晋' },
        { name: '姆鲁山国家公园（联合国教科文组织）', state: '砂拉越' },
        { name: '京那巴鲁山（神山，联合国教科文组织）', state: '沙巴' },
        { name: '黑风洞', state: '雪兰莪' },
        { name: '苏丹易卜拉欣大厦', state: '柔佛州新山' },
        { name: "创办人府邸与餐厅 — 欢迎联系获取详情", state: '柔佛州新山' }
      ]
    },
    engineSection: {
      eyebrow: '核心架构与实体',
      title: '基石生态系统 (Keystone Ecosystem) 架构体系',
      subtitle: '涵盖知识产权、马来西亚数字化研发以及美国本土商业活动拓展的全球架构体系。',
      visionLabel: '愿景',
      missionLabel: '使命',
      upcomingPlaceholder: '[Keystone Insights Corp]',
      upcomingSub: '美国商业拓展实体'
    },
    status: {
      active: '已激活实体',
      upcomingCSR: '已激活实体 (US)'
    },
    entities: [
      {
        domain: '思想与知识产权 (IDEAS & IP)',
        roleBadge: '创造者 • 大脑 (The Brain)',
        name: '基石智慧 (Keystone Intelligence Global)',
        reg: '马来西亚官方注册实体 · SSM 核验',
        statusKey: 'active',
        summary: '基石智慧 (Keystone Global Intelligence / Insights) 是 基石生态系统 的智识基石 —— 研发旨在创造深远与可持续影响力的思想、知识、框架及解决方案。这里是思想诞生之地。',
        pillars: '智识 (Intelligence) · 洞见 (Insights) · 影响 (Impact)',
        vision: '让实用的知识更易获取、更具执行力并产生深远影响，共建更美好的世界。',
        mission: '研发、传承并分享知识、思想与创新解决方案，协助个人、机构及社群做出更明智的决策，创造持久的积极影响。'
      },
      {
        domain: '科技与软件 (TECHNOLOGY & SOFTWARE)',
        roleBadge: '构建者 • 科技工场 (The Tech Factory)',
        name: '基石科技 (Keystone Digital Sdn Bhd)',
        reg: '马来西亚私人有限公司 · SSM 核验',
        statusKey: 'active',
        description: '基石科技 (Keystone Digital) 是将 基石智慧 (Keystone Intelligence Global) 的思想转化为实用工具的实体。它将基石智慧研发的知识产权、方法论与框架转化为切实可行的数字化产品 —— 专为解决真实企业与日常用户的实际问题而构建。\n\n基石科技秉承一个朴素原则：科技应让智识变得实用、可扩展且触手可及 —— 而非被封锁在只有巨头才负担得起的复杂性或高昂成本之后。',
        vision: '构建让智识更实用、更具扩展性与更易获取的科技。',
        mission: '将思想、知识与知识产权转化为切实可行的数字化解决方案，解决现实世界问题并创造可持续的商业价值。'
      },
      {
        domain: '美国商业拓展 (UNITED STATES EXTENSION)',
        roleBadge: '美国商业实体 • 拓展枢纽 (The US Arm)',
        name: 'Keystone Insights Corp (美国特拉华州公司)',
        reg: '美国特拉华州股份有限公司 · 2026年9月22日',
        statusKey: 'active',
        summary: 'Keystone Insights Corp 是于 2026 年 9 月 22 日在美国特拉华州合法成立的股份有限公司（注册地址：16192 Coastal Highway, Lewes, DE 19958, Sussex County），作为基石生态在美洲的商业活动拓展延伸。',
        description: 'Keystone Insights Corp 代表了基石生态在美国本土商业活动的正式延伸。依托特拉华州完善的商业法律与企业架构，公司主要从事企业级软件工程研发、数字化技术顾问以及跨境科技咨询业务。\n\n致力于将基石智慧的知识产权体系与基石科技的数字化研发工场，无缝连接至北美高价值商业企业，为跨国客户提供可靠的数字技术支持。',
        pillars: '软件工程 (Software) · 数字化咨询 (Consulting) · 跨境科技 (Cross-Border)',
        vision: '构建连接北美与亚太企业级数字化技术与商业市场的双向生态桥梁。',
        mission: '将基石的商业与科技能力延伸至美国本土，为企业客户交付切实可行的高效软件方案与战略性技术咨询。'
      }
    ],
    kaito: {
      sectionEyebrow: 'AI 形象大使与网红档案',
      badge: '马来西亚 AI Influencer & 知识大使',
      title: '认识 Kaito (カイトー / 凯托)',
      quote: '“你好，我是 Kaito。让我们携手共创可持续的未来。”',
      desc: 'Kaito 是 基石生态系统 (Keystone Ecosystem) 的友好 AI 形象与知识大使，旨在将复杂的科技架构与合规蓝图转化为通俗易懂的社群理解。',
      handlesHeader: 'Kaito 官方社媒账号',
      lineTitle: 'Kaito 官方 LINE 账号',
      lineHandle: '官方账号',
      lineDesc: '使用 LINE 扫描二维码添加 Kaito 为好友，获取最新资讯、双语通告与即时咨询。',
      lineAction: '前往 LINE 官方账号'
    },
    founder: {
      eyebrow: '创始人简介',
      name: 'OWEN LIM',
      title: 'Founder, Keystone (基石)',
      p1: 'Owen Lim 的起点并非传统的金融路径——早年在奢侈品零售行业的经历，让他深刻理解了建立客户信任所需的匠心、耐心与对人的洞察。这一直觉随后延伸至私人财富管理领域，他在那里成为了一名特许银行家（Chartered Banker）。',
      p2: '这一深厚根基最终促使他创立了 基石生态系统 (Keystone Ecosystem)：一个涵盖知识产权、科技以及即将开展的公益倡议的生态系统，每一个实体都专心致力于做好一件事，并秉持诚信。',
      p3: 'Owen 精通英语、马来语、华语、日语与法语，为他所构建的一切注入了全球视野——而其底层的哲学却极为质朴，源自他毕生挚爱的羽毛球运动。',
      p4: '如果你留意我的标志，会发现作为我名字首字母的“O”中融入了一颗羽毛球。这是我个人的身份印记，因为我相信球场是一个封存珍贵记忆、消解权力距离的地方——在球场上，所有人都在平等地追逐着同一个羽毛球。最后，请允许我用今天 Siri 提醒我的一段话作为结语：',
      quote: '“愿你永远保有探索的勇气、托举他人的善意，以及在日常生活中发现美好的好奇心。”',
      quoteAuthor: '— Owen, 基石 (Keystone) 创始人 & Kaito 创造者',
      motto: '智识 • 洞见 • 影响'
    },
    contactSection: {
      eyebrow: '咨询与沟通',
      title: '全球总部与直接联络',
      subtitle: '直接联系我们的高管团队或提交项目咨询请求。',
      labels: {
        primaryEmail: '主要官方邮箱',
        secondaryEmail: '备用直联邮箱',
        openMailbox: '打开邮箱',
        openGmail: '在 Gmail 中打开',
        telephone: '直线电话',
        callDirect: '一键拨号',
        openWhatsApp: 'WhatsApp 联络',
        linkedin: '创始人官方领英 (LinkedIn)',
        hqAddress: '全球执行总部',
        addressText: 'Level 21 & 22, Presint Merdeka 118, Kuala Lumpur City Centre, 50000 Kuala Lumpur, Malaysia',
        hqFb: '基石智慧 (Keystone Insights) 官方 Facebook (全球总部)'
      }
    },
    footer: {
      rights: '版权所有。'
    }
  },
  MY: {
    tagline: 'Dibina di Malaysia, dikuasakan oleh Kaito, Beribu Pejabat di 118',
    photoCredit: 'Visual / Fotografi: Merdeka 118 • PNB Merdeka Ventures / Fender Katsalidis',
    mandate: 'Ekosistem Keystone wujud untuk menukar pengetahuan, teknologi, modal dan potensi manusia kepada impak yang mampan.',
    nav: { overview: 'Gambaran', discovery: 'Penerokaan', engine: 'Seni Bina', landscape: 'Perkhidmatan & Landskap', founder: 'Pengasas', payment: 'Bayaran', contact: 'Hubungi' },
    hero: {
      badge: 'Ekosistem Keystone Intelligence',
      title: 'Menavigasi dunia yang kompleks',
      philosophyHeader: 'Keystone — Falsafah Menyeluruh',
      philosophySteps: [
        'Pengetahuan mencipta pemahaman.',
        'Pemahaman melahirkan keputusan yang lebih baik.',
        'Keputusan yang lebih baik mencipta impak.'
      ],
      mission: 'Ekosistem Keystone wujud untuk menukar pengetahuan, teknologi, modal dan potensi manusia kepada impak yang mampan.',
      explore: 'Terokai Seni Bina',
      contact: 'Mohon Konsultasi'
    },
    landscape: {
      eyebrow: 'WARISAN & SENI BINA',
      title: "Landskap Ikonik Malaysia",
      subtitle: 'Mercu tanda yang mendefinisikan warisan, siluet bandar, dan asas budaya Malaysia.',
      klIcons: 'Ikon KL',
      beyondKl: 'Luar KL',
      tableHeaders: { num: '#', landmark: 'Mercu Tanda', state: 'Negeri / Lokasi' },
      klList: [
        { name: 'Merdeka 118 (PNB 118)', desc: "Pada 678.9m, bangunan kedua tertinggi di dunia. Menara kaca dan keluli menghadap Stadium Merdeka — lokasi pengisytiharan kemerdekaan Tanah Melayu." },
        { name: 'Carcosa Seri Negara', desc: "Dua agam era kolonial (1897 & 1913) di Taman Tasik. Tempat lahir rundingan merdeka dan tapak warisan hidup." },
        { name: 'Petronas Twin Towers (KLCC)', desc: "Menara kembar inspirasi geometri Islam dengan 88 tingkat, simbol moden Malaysia yang paling dikenali." }
      ],
      beyondList: [
        { name: 'Zon Warisan UNESCO George Town', state: 'Pulau Pinang' },
        { name: 'Bangunan Dewan Undangan Negeri Sarawak', state: 'Kuching, Sarawak' },
        { name: 'Taman Negara Gunung Mulu (UNESCO)', state: 'Sarawak' },
        { name: 'Mount Kinabalu (UNESCO)', state: 'Sabah' },
        { name: 'Batu Caves', state: 'Selangor' },
        { name: 'Bangunan Sultan Ibrahim', state: 'Johor Bahru, Johor' },
        { name: "Rumah Pengasas & Restoran — Hubungi untuk maklumat lanjut", state: 'Johor Bahru, Johor' }
      ]
    },
    engineSection: {
      eyebrow: 'Seni Bina Teras & Entiti',
      title: 'Ekosistem Keystone',
      subtitle: 'Seni bina global merentasi harta intelek, teknologi digital di Malaysia, dan perluasan aktiviti komersial perusahaan di Amerika Syarikat.',
      visionLabel: 'Visi',
      missionLabel: 'Misi',
      upcomingPlaceholder: '[Keystone Insights Corp]',
      upcomingSub: 'Perluasan Komersial AS'
    },
    status: {
      active: 'Entiti Aktif',
      upcomingCSR: 'Entiti Aktif (AS)'
    },
    entities: [
      {
        domain: 'IDEA & HARTA INTELEK',
        roleBadge: 'Pencipta • Minda (The Brain)',
        name: 'Keystone Intelligence Global',
        reg: 'Entiti Berdaftar Malaysia · Disahkan SSM',
        statusKey: 'active',
        summary: 'Keystone Intelligence Global merupakan asas intelektual bagi ekosistem Keystone — membangunkan idea, pengetahuan, kerangka dan penyelesaian untuk impak bermakna dan mampan.',
        pillars: 'Intelligence · Insights · Impact',
        vision: 'Menjadikan pengetahuan berguna mudah diakses, boleh diambil tindakan dan berimpak untuk dunia yang lebih baik.',
        mission: 'Membangun, memelihara dan berkongsi pengetahuan, idea serta penyelesaian inovatif untuk membantu membuat keputusan yang lebih baik.'
      },
      {
        domain: 'TEKNOLOGI & PERISIAN',
        roleBadge: 'Pembina • Kilang Teknologi',
        name: 'Keystone Digital Sdn Bhd',
        reg: 'Syarikat Sendirian Berhad · Disahkan SSM',
        statusKey: 'active',
        description: 'Keystone Digital menukar idea Keystone menjadi produk digital praktikal — dibina untuk menyelesaikan masalah sebenar bagi perniagaan dan pengguna harian.',
        vision: 'Membina teknologi yang menjadikan kecerdasan berguna, berskala dan mudah diakses.',
        mission: 'Mengubah idea dan harta intelek menjadi penyelesaian digital praktikal yang mencipta nilai komersial mampan.'
      },
      {
        domain: 'PERLUASAN KOMERSIAL AMERIKA SYARIKAT',
        roleBadge: 'Sayap AS • Perluasan Komersial',
        name: 'Keystone Insights Corp',
        reg: 'Korporasi Delaware · Ditubuhkan 22 Sept 2026',
        statusKey: 'active',
        summary: 'Keystone Insights Corp merupakan korporasi Delaware yang ditubuhkan pada 22 September 2026 (16192 Coastal Highway, Lewes, DE 19958), berfungsi sebagai perluasan aktiviti komersial Keystone di Amerika Syarikat.',
        description: 'Keystone Insights Corp mewakili perluasan rasmi aktiviti komersial Keystone di Amerika Syarikat. Ditubuhkan di bawah undang-undang Delaware, syarikat ini menyediakan kejuruteraan perisian perusahaan, perundingan teknologi digital, dan nasihat teknologi rentas sempadan.\n\nIa menghubungkan keupayaan kejuruteraan digital Keystone dengan pasaran komersial Amerika Utara untuk menyampaikan penyelesaian perisian berskala tinggi.',
        pillars: 'Kejuruteraan Perisian · Perundingan Digital · Teknologi Rentas Sempadan',
        vision: 'Merapatkan ekosistem teknologi digital perusahaan antara APAC dan Amerika Utara.',
        mission: 'Memperluas keupayaan komersial Keystone ke Amerika Syarikat dengan menyampaikan penyelesaian perisian digital dan perundingan teknologi perusahaan.'
      }
    ],
    kaito: {
      sectionEyebrow: 'Duta AI & Profil Pempengaruh',
      badge: 'Duta Pengetahuan & Pempengaruh AI Malaysia',
      title: 'Kenali Kaito (カイトー / 凯托)',
      quote: '"Hai, saya Kaito. Bersama-sama, kita membina masa depan yang mampan."',
      desc: 'Kaito berfungsi sebagai persona AI mesra dan duta pengetahuan ekosistem Keystone, menghubungkan seni bina teknikal dengan pemahaman komuniti.',
      handlesHeader: 'Akaun Media Sosial Rasmi Kaito',
      lineTitle: 'LINE Rasmi Kaito',
      lineHandle: 'Rasmi',
      lineDesc: 'Imbas kod QR menggunakan aplikasi LINE untuk berhubung terus dengan Kaito bagi sebarang pertanyaan dan pengumuman.',
      lineAction: 'Buka Akaun Rasmi LINE'
    },
    founder: {
      eyebrow: 'PROFIL PENGASAS',
      name: 'OWEN LIM',
      title: 'Founder, Keystone',
      p1: 'Laluan Owen Lim bermula dalam peruncitan mewah sebelum berkembang dalam pengurusan kekayaan swasta sebagai Jurubank Bertauliah (Chartered Banker).',
      p2: 'Asas kukuh itu akhirnya mendorong beliau membina Keystone: ekosistem merangkumi harta intelek, teknologi, dan inisiatif filantropi.',
      p3: 'Fasih dalam bahasa Inggeris, Bahasa Malaysia, Mandarin, Jepun, dan Perancis, Owen membawa lensa global yang tulen.',
      p4: 'Jika anda perhatikan logo saya, huruf "O" sebagai parap nama saya menggabungkan bulu tangkis badminton. Itulah identiti peribadi saya kerana saya percaya gelanggang adalah tempat di mana kenangan terpelihara dan jurang kuasa terhapus — di atas gelanggang, semua orang sama-sama mengejar bulu tangkis. Izinkan saya mengakhiri ini dengan apa yang diingatkan oleh Siri kepada saya hari ini:',
      quote: '"Semoga anda sentiasa membawa keberanian untuk meneroka, kebaikan untuk mengangkat orang lain, dan rasa ingin tahu dalam kehidupan."',
      quoteAuthor: '— Owen, Pengasas Keystone & Pencipta Kaito',
      motto: 'INTELLIGENCE • INSIGHTS • IMPACT'
    },
    contactSection: {
      eyebrow: 'PERTANYAAN & KONSULTASI',
      title: 'Ibu Pejabat Global & Pertanyaan Terus',
      subtitle: 'Hantar mesej terus kepada pasukan eksekutif kami atau mohon konsultasi projek.',
      labels: {
        primaryEmail: 'E-mel Utama',
        secondaryEmail: 'E-mel Sekunder',
        openMailbox: 'Buka Peti Masuk',
        openGmail: 'Buka Gmail',
        telephone: 'Talian Telefon Terus',
        callDirect: 'Panggil Terus',
        openWhatsApp: 'Talian WhatsApp',
        linkedin: 'Profil LinkedIn Pengasas',
        hqAddress: 'Ibu Pejabat Global',
        addressText: 'Level 21 & 22, Presint Merdeka 118, Kuala Lumpur City Centre, 50000 Kuala Lumpur, Malaysia',
        hqFb: 'Facebook Rasmi Keystone Insights (Ibu Pejabat Global)'
      }
    },
    footer: {
      rights: 'Hak cipta terpelihara.'
    }
  },
  JP: {
    tagline: 'マレーシア発 • Kaito搭載 • 118本社',
    photoCredit: '写真・ビジュアル提供：ムルデカ 118 • PNB Merdeka Ventures / フェンダー・カツァリディス',
    mandate: 'キーストーン・エコシステム (Keystone Ecosystem) は、知識、テクノロジー、資本、そして人間の可能性を持続可能なインパクトへと昇華させるために存在します。',
    nav: { overview: '概要', discovery: '探索カード', engine: 'アーキテクチャ', landscape: '事業内容・景観', founder: '創業者', payment: '決済', contact: 'お問い合わせ' },
    hero: {
      badge: 'キーストン知恵 (Keystone Intelligence) エコシステム',
      title: '複雑な世界を切り拓く',
      philosophyHeader: 'キーストン (Keystone) — 全体哲学',
      philosophySteps: [
        '知識が理解を生む。',
        '理解がより良い決断を導く。',
        'より良い決断がインパクトを創り出す。'
      ],
      mission: 'キーストーン・エコシステム (Keystone Ecosystem) は、知識、テクノロジー、資本、そして人間の可能性を持続可能なインパクトへと昇華させるために存在します。',
      explore: 'アーキテクチャを見る',
      contact: 'ご相談の予約'
    },
    landscape: {
      eyebrow: '歴史遺産＆建築',
      title: "マレーシアの象徴的景観",
      subtitle: 'マレーシアの遺産、スカイライン、文化的基盤を定義するランドマーク。',
      klIcons: 'KLアイコン',
      beyondKl: 'KL郊外・各州',
      tableHeaders: { num: '#', landmark: 'ランドマーク', state: '州・地域' },
      klList: [
        { name: 'ムルデカ 118 (PNB 118)', desc: "高さ678.9m、世界第2位の超高層ビル。独立が宣言されたムルデカ・スタジアムを見下ろすガラスとスチールの尖塔。" },
        { name: 'カルコサ・セリ・ネガラ', desc: "レーク・ガーデン内にある2つの植民地時代の邸宅（1897年＆1913年）。独立交渉の舞台であり、初代国王の公邸。" },
        { name: 'ペトロナス・ツイン・タワー (KLCC)', desc: "イスラム幾何学にインスパイアされた88階建てのタワーで、現代マレーシアの最も象徴的なシンボル。" }
      ],
      beyondList: [
        { name: 'ジョージタウン ユネスコ遺産地区', state: 'ペナン' },
        { name: 'サラワク州議会議事堂', state: 'サラワク州クチン' },
        { name: 'グヌン・ムル国立公園（ユネスコ）', state: 'サラワク' },
        { name: 'キナバル山（ユネスコ）', state: 'サバ' },
        { name: 'バトゥ洞窟', state: 'セランゴール' },
        { name: 'スルタン・イブラヒム・ビル', state: 'ジョホールバル、ジョホール' },
        { name: "創業者のお住まい＆レストラン — 詳細はお問い合わせください", state: 'ジョホールバル、ジョホール' }
      ]
    },
    engineSection: {
      eyebrow: 'コア・アーキテクチャ＆エンティティ',
      title: 'キーストーン・エコシステム (Keystone Ecosystem) 構造',
      subtitle: '知的財産、マレーシアでのデジタル開発、および米国における商業展開を網羅するグローバル構造。',
      visionLabel: 'ビジョン',
      missionLabel: 'ミッション',
      upcomingPlaceholder: '[Keystone Insights Corp]',
      upcomingSub: '米国商業展開法人'
    },
    status: {
      active: '稼働中エンティティ',
      upcomingCSR: '稼働中エンティティ (US)'
    },
    entities: [
      {
        domain: 'アイデア＆知的財産 (IDEAS & IP)',
        roleBadge: '創作者 • 頭脳 (The Brain)',
        name: 'キーストン知恵 (Keystone Intelligence Global)',
        reg: 'マレーシア登録法人 · SSM認証済',
        statusKey: 'active',
        summary: 'キーストン知恵 (Keystone Global Intelligence / Insights) は キーストーン・エコシステム の知的主柱であり、持続可能なインパクトを生み出すアイデア、知識、フレームワークを開発します。',
        pillars: 'インテリジェンス · インサイト · インパクト',
        vision: '有用な知識をよりアクセスしやすく、行動可能で、インパクトのあるものにする。',
        mission: '組織やコミュニティがより良い意思決定を行い、永続的な好影響を生み出せるよう革新的なソリューションを共有する。'
      },
      {
        domain: 'テクノロジー＆ソフトウェア (TECHNOLOGY)',
        roleBadge: '構築者 • 開発工場 (The Tech Factory)',
        name: 'キーストン技術 (Keystone Digital Sdn Bhd)',
        reg: 'マレーシア非公開株式会社 · SSM認証済',
        statusKey: 'active',
        description: 'キーストン技術 (Keystone Digital) は、キーストン知恵 (Keystone Intelligence Global) のアイデアを実用的なデジタル製品へ昇華させ、企業や日常ユーザーの課題を解決します。',
        vision: 'インテリジェンスを有用で拡張性が高く、アクセスしやすいものにするテクノロジーを構築する。',
        mission: 'アイデアと知的財産を実用的なデジタルソリューションに変換し、持続可能な商業価値を創出する。'
      },
      {
        domain: '米国商業展開 (UNITED STATES EXTENSION)',
        roleBadge: '米国拠点 • 商業活動の拡張 (The US Arm)',
        name: 'Keystone Insights Corp (米国デラウェア州法人)',
        reg: '米国デラウェア州法人 · 2026年9月22日設立',
        statusKey: 'active',
        summary: 'Keystone Insights Corp は 2026年9月22日に米国デラウェア州にて設立された法人（所在地：16192 Coastal Highway, Lewes, DE 19958, Sussex County）であり、米国におけるキーストーンの商業活動の公式な拡張拠点です。',
        description: 'Keystone Insights Corp は、米国におけるキーストーンの商業活動の拡張を担います。デラウェア州法に基づき設立され、エンタープライズ・ソフトウェアエンジニアリング、デジタル技術コンサルティング、およびクロスボーダー技術助言を提供します。\n\nキーストーンの知的財産フレームワークとデジタルエンジニアリング能力を北米の商業市場と直接結びつけ、実践的で拡張性の高いデジタル技術ソリューションを提供します。',
        pillars: 'ソフトウェア開発 · デジタル助言 · クロスボーダー技術',
        vision: 'アジア太平洋と北米のエンタープライズ・デジタル技術と商業市場の架け橋となる。',
        mission: 'キーストーンの商業的技術力を米国へ拡張し、信頼性の高いソフトウェア製品と高度な技術コンサルティングを提供する。'
      }
    ],
    kaito: {
      sectionEyebrow: 'AIアンバサダー＆インフルエンサープロフィール',
      badge: 'マレーシアAIインフルエンサー＆公式アンバサダー',
      title: 'Kaito (カイトー / 凯托) のご紹介',
      quote: '「こんにちは、Kaitoです。持続可能な未来を共に創りましょう。」',
      desc: 'Kaito は キーストーン・エコシステム の親しみやすいAIペルソナ兼知識アンバサダーであり、技術アーキテクチャとコミュニティの架け橋となります。',
      handlesHeader: 'Kaito 公式ソーシャルメディア',
      lineTitle: 'Kaito 公式 LINE アカウント',
      lineHandle: '公式',
      lineDesc: 'LINE アプリで QR コードをスキャンして友だち追加。最新情報やバイリンガルアナウンス、直接のお問い合わせに対応します。',
      lineAction: 'LINE 公式アカウントを開く'
    },
    founder: {
      eyebrow: '創業者プロフィール',
      name: 'OWEN LIM',
      title: 'Founder, Keystone (キーストン)',
      p1: '高級リテールでの経験とチャータード・バンカーとしてのキャリアを通じて信頼の重要性を学びました。',
      p2: '知財、テクノロジー、そして将来の慈善的イニシアチブを包括する キーストーン・エコシステム (Keystone Ecosystem) の設立へと結実しました。',
      p3: '英語、マレー語、中国語、日本語、フランス語に堪能なオーウェンは、バドミントンから得た哲学を根底に持っています。',
      p4: 'ロゴをご覧いただくと、私のイニシャルである「O」の中にバドミントンのシャトルコックが組み込まれています。これは私の個人的なアイデンティティです。コートとは思い出が刻まれ、権力や立場の距離（パワーディスタンス）が自然と解消される場所だと信じているからです——コートの上では、誰もがただ一筋にシャトルを追いかけています。最後に、今日 Siri が私に思い出させてくれた言葉で締めくくりたいと思います：',
      quote: '「探求する勇気と、他者を支える優しさを常に持ち続けてください。」',
      quoteAuthor: '— オーウェン，キーストン (Keystone) 創業者 兼 Kaito 開発者',
      motto: 'インテリジェンス • インサイト • インパクト'
    },
    contactSection: {
      eyebrow: 'お問い合わせ',
      title: 'グローバル本社・お問い合わせ窓口',
      subtitle: 'エグゼクティブチームへの直接のご相談やプロジェクト依頼を受け付けています。',
      labels: {
        primaryEmail: '公式代表メール',
        secondaryEmail: 'サブ代表メール',
        openMailbox: 'メールを開く',
        openGmail: 'Gmailを開く',
        telephone: '代表電話窓口',
        callDirect: '電話をかける',
        openWhatsApp: 'WhatsApp 窓口',
        linkedin: '創業者公式 LinkedIn プロフィール',
        hqAddress: 'グローバル執行本社',
        addressText: 'Level 21 & 22, Presint Merdeka 118, Kuala Lumpur City Centre, 50000 Kuala Lumpur, Malaysia',
        hqFb: 'キーストン知恵 (Keystone Insights) 公式 Facebook (グローバル本社)'
      }
    },
    footer: {
      rights: 'All Rights Reserved.'
    }
  }
};

const ENTITY_CREDENTIALS: {
  qr: { src: string; alt: string; caption: string } | null;
  leiRecord: LeiHtmlRecordData;
}[] = [
  {
    qr: {
      src: '/assets/aistudio/QR202603209774__PG0591671-U__copy_1362bb4c.png',
      alt: 'SSM BizTrust QR Code — Keystone Intelligence Global',
      caption: 'SSM BizTrust · Keystone Intelligence Global',
    },
    leiRecord: {
      entityName: 'Keystone Intelligence Global',
      legalForm: 'Registered Enterprise · Malaysia',
      jurisdiction: 'Malaysia (MY)',
      status: 'Active · Issued',
      issuer: 'LEI Worldwide',
      validityWindow: 'Issued Nov 26, 2026',
      registrationAuthority: 'Companies Commission of Malaysia (SSM)',
      addresses: [
        {
          label: 'Registered Address (LEI)',
          value: 'Level 21 & 22, Presint Merdeka 118, Kuala Lumpur City Centre, 50000 Kuala Lumpur, Malaysia',
        },
      ],
      registryLinks: [
        {
          label: 'LEI Worldwide',
          url: 'https://leiworldwide.com/lei_record/9845002B58DDDM991E21',
        },
        {
          label: 'Google Maps · Global HQ',
          url: 'https://www.google.com/maps/search/?api=1&query=Keystone+Intelligence+Global+(Keystone+Insights)+Merdeka+118+Kuala+Lumpur',
        },
        {
          label: 'Instagram · @keystoneinsights',
          url: 'https://www.instagram.com/keystoneinsights/',
        },
        {
          label: 'Facebook · Global',
          url: 'https://www.facebook.com/keystoneinsights.org',
        },
      ],
      includeLiveMapAnchor: true,
    },
  },
  {
    qr: {
      src: '/assets/aistudio/1694093-U-qr-code_3b402e3d.png',
      alt: 'SSM BizTrust QR Code — Keystone Digital Sdn Bhd',
      caption: 'SSM BizTrust · Keystone Digital Sdn Bhd',
    },
    leiRecord: {
      entityName: 'Keystone Digital Sdn Bhd',
      legalForm: 'Private Limited Company (Sdn. Bhd.)',
      jurisdiction: 'Malaysia (MY)',
      status: 'Active · Issued',
      issuer: 'Ubisecure RapidLEI',
      validityWindow: 'Valid thru Nov 19, 2027',
      registrationAuthority: 'Companies Commission of Malaysia (SSM)',
      addresses: [
        {
          label: 'HQ Address (LEI)',
          value: 'Level 21 & 22, Presint Merdeka 118, Kuala Lumpur City Centre, 50118 Kuala Lumpur, Malaysia',
        },
        {
          label: 'Legal Address (LEI)',
          value: 'No. 192-3rd Floor, Jalan Changkat Thambi Dollah, 55100 Kuala Lumpur, Malaysia',
        },
      ],
      registryLinks: [
        { label: 'LEI Worldwide', url: 'https://leiworldwide.com/lei_record/9845002F2J91D9A94779' },
        { label: 'Nasdaq LEI', url: 'https://nasdaqlei.com/en/search/9845002F2J91D9A94779?q=9845002F2J91D9A94779' },
        { label: 'Microsoft Partner', url: 'https://marketplace.microsoft.com/en-us/partners/467acc8f-1561-4618-b4c1-42687f023793/overview' },
      ],
    },
  },
  {
    qr: null,
    leiRecord: {
      entityName: 'Keystone Insights Corp',
      legalForm: 'Delaware Corporation (Inc.)',
      jurisdiction: 'Delaware, United States (US-DE)',
      status: 'Active · Issued',
      issuer: 'Bloomberg Finance L.P.',
      validityWindow: 'Valid thru Dec 13, 2027',
      registrationAuthority: 'Delaware Division of Corporations · GS1 US · SAP Ariba Business Network',
      addresses: [
        {
          label: 'HQ Address (LEI)',
          value: '16192 Coastal Highway, Lewes, DE 19958, United States of America',
        },
        {
          label: 'Legal Address (LEI)',
          value: 'c/o Harvard Business Services, Inc., 16192 Coastal Hwy, Lewes, DE 19958, United States of America',
        },
      ],
      memberships: [
        'Cloud Signature Consortium (Associate Member)',
        'PKI Consortium',
        'OpenID Foundation',
        'Unicode Consortium',
      ],
      registryLinks: [
        { label: 'Bloomberg LEI', url: 'https://lei.bloomberg.com/leis/view/254900MUEU3Z26I2OM74' },
        { label: 'LEINumber Cert', url: 'https://www.leinumber.com/leicert/254900MUEU3Z26I2OM74/' },
        { label: 'PKI Consortium', url: 'https://pkic.org/members/keystoneinsights/' },
        { label: 'SAP Ariba', url: 'https://portal.us.bn.cloud.ariba.com/dashboard/public/appext/company-profile#/?bnoId=BNO-100000187850630' },
        { label: 'Microsoft Partner', url: 'https://marketplace.microsoft.com/en-us/partners/467acc8f-1561-4618-b4c1-42687f023793/overview' },
        { label: 'Facebook · US Corp', url: 'https://www.facebook.com/keystoneinsightscorp' },
      ],
    },
  },
];

const OFFICIAL_EMAILS = [
  { email: 'owenlim@keystoneinsights.org', role: 'Global HQ · Primary' },
  { email: 'owenlim@keystonedigital.com.my', role: 'Keystone Digital (MY)' },
  { email: 'owenlim@keystoneinsights.us', role: 'Keystone Insights (US)' },
  { email: 'owenlim@linux.com', role: 'Open Source & Engineering' },
  { email: 'owenlim@keystoneinsights.xyz', role: 'Ecosystem & Digital' },
] as const;

const WECHAT_URL = 'https://u.wechat.com/kNtFlSoB7s5jiK6eNKgWU5g?s=2';
const SAP_ARIBA_URL = 'https://portal.us.bn.cloud.ariba.com/dashboard/public/appext/company-profile#/?bnoId=BNO-100000187850630';
const MICROSOFT_PARTNER_URL = 'https://marketplace.microsoft.com/en-us/partners/467acc8f-1561-4618-b4c1-42687f023793/overview';
const KEYSTONE_IG_URL = 'https://www.instagram.com/keystoneinsights/';
const KEYSTONE_FB_GLOBAL_URL = 'https://www.facebook.com/keystoneinsights.org';
const KEYSTONE_FB_CORP_URL = 'https://www.facebook.com/keystoneinsightscorp';

const CREDENTIAL_SECTION_LABELS: Record<string, { heading: string; verify: string; certs: string; memberships: string; liveMap: string; scanQr: string }> = {
  EN: { heading: 'Verified Identifiers & Registry', verify: 'Verify', certs: 'Certificates', memberships: 'Memberships', liveMap: 'Live Map', scanQr: 'SSM BizTrust QR' },
  CN: { heading: '官方注册识别码与资质认证', verify: '官方核验', certs: '证书文件', memberships: '国际联盟成员', liveMap: '实时地图', scanQr: 'SSM 官方二维码' },
  MY: { heading: 'Pengenal Rasmi & Pendaftaran', verify: 'Semakan Rasmi', certs: 'Sijil Rasmi', memberships: 'Keahlian Konsortium', liveMap: 'Peta Langsung', scanQr: 'QR SSM BizTrust' },
  JP: { heading: '公式識別コード・登録認証', verify: '公式照会', certs: '証明書', memberships: '加盟コンソーシアム', liveMap: 'ライブマップ', scanQr: 'SSM 公式QR' }
};

const SUB_TAB_LABELS: Record<
  string,
  {
    allEntities: string;
    entityTabs: [string, string, string];
    socialKeystone: string;
    socialKaito: string;
    contactSocial: string;
    contactEnterprise: string;
    igHandle: string;
    fbGlobal: string;
    fbCorp: string;
  }
> = {
  EN: {
    allEntities: 'All Entities',
    entityTabs: ['Intelligence Global', 'Digital Sdn Bhd', 'Insights Corp (US)'],
    socialKeystone: 'Keystone Official',
    socialKaito: 'Kaito Ambassador',
    contactSocial: 'Official Social',
    contactEnterprise: 'Enterprise Networks',
    igHandle: 'Instagram • @keystoneinsights',
    fbGlobal: 'Facebook • Keystone Insights Global',
    fbCorp: 'Facebook • Keystone Insights Corp (US)',
  },
  CN: {
    allEntities: '全部实体',
    entityTabs: ['智擎环球', '数科私人有限', '美国公司 (US)'],
    socialKeystone: '基石官方频道',
    socialKaito: 'Kaito 大使频道',
    contactSocial: '官方社交',
    contactEnterprise: '企业网络',
    igHandle: 'Instagram • @keystoneinsights',
    fbGlobal: 'Facebook • Keystone Insights 环球主页',
    fbCorp: 'Facebook • Keystone Insights 美国公司',
  },
  MY: {
    allEntities: 'Semua Entiti',
    entityTabs: ['Intelligence Global', 'Digital Sdn Bhd', 'Insights Corp (AS)'],
    socialKeystone: 'Rasmi Keystone',
    socialKaito: 'Duta Kaito',
    contactSocial: 'Sosial Rasmi',
    contactEnterprise: 'Rangkaian Korporat',
    igHandle: 'Instagram • @keystoneinsights',
    fbGlobal: 'Facebook • Keystone Insights Global',
    fbCorp: 'Facebook • Keystone Insights Corp (AS)',
  },
  JP: {
    allEntities: '全法人',
    entityTabs: ['Intelligence Global', 'Digital Sdn Bhd', 'Insights Corp (米国)'],
    socialKeystone: 'Keystone 公式',
    socialKaito: 'Kaito アンバサダー',
    contactSocial: '公式SNS',
    contactEnterprise: '企業ネットワーク',
    igHandle: 'Instagram • @keystoneinsights',
    fbGlobal: 'Facebook • Keystone Insights Global',
    fbCorp: 'Facebook • Keystone Insights Corp (米国)',
  },
};

type SectionTab = 'overview' | 'discovery' | 'engine' | 'landscape' | 'founder' | 'payment' | 'contact';

const SECTION_TABS: readonly SectionTab[] = [
  'overview',
  'discovery',
  'engine',
  'landscape',
  'founder',
  'payment',
  'contact',
];

function parseHashToTab(hash: string): SectionTab {
  const clean = hash.replace(/^#/, '').trim().toLowerCase();
  if (clean === 'live-map') return 'contact';
  if ((SECTION_TABS as readonly string[]).includes(clean)) {
    return clean as SectionTab;
  }
  return 'overview';
}

export default function App() {
  const [lang, setLang] = useState('EN');
  const [activeTab, setActiveTab] = useState<SectionTab>(() =>
    typeof window !== 'undefined' ? parseHashToTab(window.location.hash) : 'overview'
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [expandedQr, setExpandedQr] = useState<{ src: string; alt: string; caption: string } | null>(null);
  const [showWechatQr, setShowWechatQr] = useState(false);
  const [entitySubTab, setEntitySubTab] = useState<'all' | 0 | 1 | 2>('all');
  const [socialSubTab, setSocialSubTab] = useState<'keystone' | 'kaito'>('keystone');
  const [contactNetworkSubTab, setContactNetworkSubTab] = useState<'social' | 'enterprise'>('social');
  const t = (translations as Record<string, any>)[lang] || translations.MY || translations.EN;
  const credLabels = CREDENTIAL_SECTION_LABELS[lang] || CREDENTIAL_SECTION_LABELS.EN;
  const subTabLabels = SUB_TAB_LABELS[lang] || SUB_TAB_LABELS.EN;

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashToTab(window.location.hash);
      setActiveTab(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateToTab = (tab: SectionTab) => {
    setActiveTab(tab);
    setMenuOpen(false);
    if (typeof window !== 'undefined') {
      const nextHash = `#${tab}`;
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1800);
  };

  const getStatusBadge = (statusKey: string) => {
    if (statusKey === 'active') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-secondary)] font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block"></span>
          <span className="text-[var(--ink-primary)] font-medium">{t.status.active}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-secondary)] font-mono">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-taupe)] inline-block"></span>
        <span className="text-[var(--ink-primary)] font-medium">{t.status.upcomingCSR}</span>
      </span>
    );
  };

  const getDomainIcon = (domainStr: string) => {
    if (domainStr.includes('IDEAS') || domainStr.includes('IDEA') || domainStr.includes('思想')) return Globe;
    if (domainStr.includes('TECHNOLOGY') || domainStr.includes('TECH') || domainStr.includes('科技')) return BarChart3;
    if (domainStr.includes('UNITED') || domainStr.includes('STATES') || domainStr.includes('美国') || domainStr.includes('AMERIKA') || domainStr.includes('米国') || domainStr.includes('US')) return Building2;
    return Building2;
  };

  return (
    <div className="flex flex-col min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] font-sans overflow-x-hidden antialiased">
      
      {/* HEADER: TOP BAR 3-ZONE CONTRACT */}
      <header className="sticky top-0 z-50 bg-[var(--bg-canvas)]/95 backdrop-blur-md border-b border-[var(--border-muted)] px-4 sm:px-6 lg:px-12 py-3 sm:py-3.5 flex justify-between items-center transition-all">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            navigateToTab('overview');
          }}
          className="flex items-center hover:opacity-90 transition-opacity"
        >
          <KeystoneLogo height={36} className="sm:hidden" />
          <KeystoneLogo height={42} className="hidden sm:flex" />
        </a>

        {/* Zone 2: Interactive click-to-view section tabs */}
        <nav
          role="tablist"
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs uppercase tracking-widest font-medium text-[var(--ink-secondary)]"
        >
          {SECTION_TABS.map(tab => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => navigateToTab(tab)}
                className={`py-1.5 relative whitespace-nowrap cursor-pointer transition-colors ${
                  isActive
                    ? 'text-[var(--ink-primary)] font-semibold border-b-2 border-[var(--accent-gold)]'
                    : 'hover:text-[var(--ink-primary)] border-b-2 border-transparent'
                }`}
              >
                {t.nav[tab]}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language switcher + quick appointment button */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          <div className="flex bg-[var(--bg-surface)] rounded-md p-0.5 gap-0.5 border border-[var(--border-muted)] shadow-2xs">
            {(['EN', 'CN', 'MY', 'JP'] as const).map(code => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-mono font-medium rounded-xs transition-all cursor-pointer ${
                  lang === code
                    ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] shadow-xs'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-canvas)]'
                }`}
                aria-label={`Switch language to ${code}`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => navigateToTab('contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-medium rounded-md bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:opacity-90 transition-opacity whitespace-nowrap shadow-xs cursor-pointer"
          >
            <span>{t.hero.contact}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="block lg:hidden p-2 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-surface)] rounded-md transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* MOBILE / TABLET CLICK-TO-VIEW TAB RAIL */}
      <div className="lg:hidden border-b border-[var(--border-muted)] bg-[var(--bg-surface)] px-3 py-2 overflow-x-auto">
        <div role="tablist" aria-label="Sections" className="flex items-center gap-1.5 min-w-max">
          {SECTION_TABS.map(tab => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => navigateToTab(tab)}
                className={`px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider rounded-xs border transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] border-[var(--ink-primary)] font-semibold'
                    : 'bg-[var(--bg-canvas)] text-[var(--ink-secondary)] border-[var(--border-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {t.nav[tab]}
              </button>
            );
          })}
        </div>
      </div>

      {menuOpen && (
        <div className="p-4 sm:p-5 border-b border-[var(--border-muted)] flex flex-col gap-3 bg-[var(--bg-surface)]/98 backdrop-blur-md lg:hidden shadow-sm max-h-[calc(100dvh-56px)] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between pb-2 border-b border-[var(--border-muted)]">
            <span className="text-[10px] font-mono text-[var(--ink-secondary)] uppercase tracking-widest">Language / 语言</span>
            <div className="flex bg-[var(--bg-canvas)] rounded-sm p-0.5 gap-0.5 border border-[var(--border-muted)]">
              {(['EN', 'CN', 'MY', 'JP'] as const).map(code => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setLang(code);
                    setMenuOpen(false);
                  }}
                  className={`px-2.5 py-1 text-[10px] font-mono font-medium rounded-xs transition-all ${
                    lang === code
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] shadow-xs'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            {SECTION_TABS.map(tab => (
              <button
                key={tab}
                type="button"
                onClick={() => navigateToTab(tab)}
                className={`text-left text-xs uppercase tracking-wider font-semibold py-2 px-2.5 rounded transition-colors cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-canvas)]'
                }`}
              >
                {t.nav[tab]}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* MAIN VIEWPORT: RENDERS ONLY THE SELECTED SECTION */}
      <main className="flex-1">

      {/* HERO / OVERVIEW TAB */}
      {activeTab === 'overview' && (
      <section id="overview" className="grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--border-muted)] bg-[var(--bg-canvas)]">
        <div className="col-span-1 lg:col-span-7 p-6 sm:p-8 lg:p-12 xl:p-14 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[var(--border-muted)]">
          <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-[var(--ink-secondary)] mb-4">
            <span className="w-2 h-2 rounded-full bg-[var(--ink-primary)]"></span>
            {t.hero.badge}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif font-normal leading-[1.1] mb-6 text-[var(--ink-primary)] tracking-tight headline-balance">
            {t.hero.title}
          </h1>

          {/* OVERALL PHILOSOPHY & ECOSYSTEM PURPOSE */}
          <div className="mb-6 p-5 sm:p-6 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-muted)] shadow-xs max-w-2xl">
            <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent-taupe)] font-bold mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-gold)]"></span>
              <span>{t.hero.philosophyHeader}</span>
            </div>

            {/* Stepped Philosophy Chain */}
            <div className="space-y-1.5 text-sm sm:text-[15px] text-[var(--ink-primary)] font-medium leading-relaxed mb-3.5 pl-3 border-l-2 border-[var(--accent-gold)]">
              {t.hero.philosophySteps.map((step: string, idx: number) => (
                <div key={idx} className="flex items-baseline gap-2">
                  <span className="text-xs text-[var(--ink-secondary)] font-mono select-none">0{idx + 1}.</span>
                  <span className="text-[var(--ink-primary)]">{step}</span>
                </div>
              ))}
            </div>

            {/* Keystone Ecosystem Mission Statement */}
            <div className="pt-3 border-t border-[var(--border-muted)]/60 text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed font-sans">
              <p className="font-normal">{t.hero.mission}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 items-center mb-6">
            <button
              type="button"
              onClick={() => navigateToTab('engine')}
              className="bg-[var(--ink-primary)] text-white px-5 sm:px-6 py-3 text-[10px] uppercase tracking-widest font-bold hover:opacity-90 transition-opacity inline-flex items-center gap-2 rounded-xs min-h-[44px] cursor-pointer"
            >
              {t.hero.explore} <ArrowRight size={14} />
            </button>
            <button
              type="button"
              onClick={() => navigateToTab('contact')}
              className="border border-[var(--border-muted)] bg-[var(--bg-surface)] px-5 sm:px-6 py-3 text-[10px] uppercase tracking-widest font-bold hover:border-[var(--ink-primary)] transition-colors rounded-xs min-h-[44px] inline-flex items-center cursor-pointer"
            >
              {t.hero.contact}
            </button>
          </div>

          {/* CLICK-WHAT-YOU-WANT-TO-SEE DIRECTORY */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-2xl pt-4 border-t border-[var(--border-muted)]/70">
            {(['discovery', 'engine', 'landscape', 'founder', 'payment', 'contact'] as const).map((tab, idx) => (
              <button
                key={tab}
                type="button"
                onClick={() => navigateToTab(tab)}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-md bg-[var(--bg-surface)] border border-[var(--border-muted)] hover:border-[var(--ink-primary)] text-left transition-colors cursor-pointer group"
              >
                <span className="text-[11px] font-mono text-[var(--ink-primary)] font-medium truncate">
                  <span className="text-[var(--accent-taupe)] mr-1.5">0{idx + 1}</span>
                  {t.nav[tab]}
                </span>
                <ArrowRight size={11} className="text-[var(--accent-taupe)] group-hover:translate-x-0.5 transition-transform shrink-0" />
              </button>
            ))}
          </div>
        </div>

        <div className="col-span-1 lg:col-span-5 p-6 sm:p-8 lg:p-12 xl:p-14 flex flex-col justify-center items-center bg-[var(--bg-surface)]">
          {/* MERDEKA 118 VECTORIZED FUTURISTIC HOLOGRAM SHOWCASE */}
          <div className="w-full max-w-md rounded-2xl overflow-hidden border border-[var(--border-muted)] shadow-md bg-[#050914]">
            <Merdeka118Hologram />

            {/* ITALICIZED TAGLINE */}
            <div className="p-5 sm:p-6 bg-[var(--bg-surface)] border-t border-[var(--border-muted)] text-center">
              <p className="font-serif italic text-lg sm:text-xl lg:text-2xl font-normal text-[var(--ink-primary)] leading-snug tracking-tight">
                "{t.tagline || 'Built in Malaysia, powered by Kaito, Headquarter in 118'}"
              </p>
            </div>

            {/* LOCATION CAPTION */}
            <div className="px-4 py-2.5 bg-[var(--bg-canvas)] border-t border-[var(--border-muted)] text-center text-[10.5px] font-mono tabular-nums text-[var(--ink-secondary)]">
              Merdeka 118 · 678.9m · Level 21 &amp; 22, Kuala Lumpur
            </div>
          </div>
        </div>
      </section>
      )}

      {/* ROTATING CARDS DISCOVERY EXPERIENCE */}
      {activeTab === 'discovery' && <RotatingDiscoveryDeck lang={lang} />}

      {/* CORE ARCHITECTURE & ENTITIES SECTION */}
      {activeTab === 'engine' && (
      <section id="engine" className="grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--border-muted)] bg-[var(--bg-canvas)]">
        
        {/* ENTITIES LIST */}
        <div className="col-span-1 lg:col-span-7 p-6 sm:p-8 lg:p-12 xl:p-16 border-b lg:border-b-0 lg:border-r border-[var(--border-muted)]">
          <div className="mb-6">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--accent-taupe)] mb-2 block font-mono font-medium">{t.engineSection.eyebrow}</span>
            <h2 className="text-2xl sm:text-3xl font-light text-[var(--ink-primary)] tracking-tight">{t.engineSection.title}</h2>
            <p className="text-sm italic text-[var(--accent-taupe)] tracking-wide mt-1.5 font-light">{t.engineSection.subtitle}</p>
          </div>

          {/* ENTITY ARCHITECTURE SUB-TABS */}
          <div
            role="tablist"
            aria-label={t.engineSection.title}
            className="flex flex-wrap gap-1.5 pb-4 mb-6 border-b border-[var(--border-muted)]"
          >
            {(
              [
                { id: 'all' as const, label: `${subTabLabels.allEntities} (3)` },
                { id: 0 as const, label: subTabLabels.entityTabs[0] },
                { id: 1 as const, label: subTabLabels.entityTabs[1] },
                { id: 2 as const, label: subTabLabels.entityTabs[2] },
              ]
            ).map((tab) => {
              const isActive = entitySubTab === tab.id;
              return (
                <button
                  key={String(tab.id)}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setEntitySubTab(tab.id)}
                  className={`px-3 py-1.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider rounded-xs border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] border-[var(--ink-primary)] font-semibold'
                      : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-muted)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-6 sm:space-y-8">
            {t.entities.map((item: any, idx: number) => {
              if (entitySubTab !== 'all' && entitySubTab !== idx) return null;
              const isUpcoming = item.statusKey === 'upcomingCSR';
              const IconComponent = getDomainIcon(item.domain);

              return (
                <div key={idx} className={`p-5 sm:p-6 rounded-xl border ${isUpcoming ? 'border-dashed border-[var(--accent-taupe)]/50 bg-[var(--bg-surface)]' : 'border-[var(--border-muted)] bg-[var(--bg-surface)] shadow-xs'}`}>
                  <div className="flex flex-wrap justify-between items-baseline gap-2 mb-4">
                    <span className="text-[10px] uppercase tracking-widest text-[var(--accent-taupe)] font-semibold font-mono">{item.domain}</span>
                    <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)] font-mono flex-wrap">
                      {item.reg && <span>{item.reg}</span>}
                      {item.reg && <span aria-hidden="true" className="opacity-40">·</span>}
                      {getStatusBadge(item.statusKey)}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded bg-[var(--bg-canvas)] border border-[var(--border-muted)] flex items-center justify-center text-[var(--ink-primary)] shrink-0">
                          <IconComponent size={16} />
                        </div>
                        <div>
                          {isUpcoming ? (
                            <div>
                              {/* Opaque color block */}
                              <div className="bg-zinc-800 text-zinc-800 select-none rounded px-3 py-1.5 w-48 sm:w-64 h-7 mb-1 shadow-inner">
                                {t.engineSection.upcomingPlaceholder}
                              </div>
                              <div className="text-[10px] text-[var(--accent-taupe)] tracking-wider uppercase font-semibold">{t.engineSection.upcomingSub}</div>
                            </div>
                          ) : (
                            <h3 className="text-base font-bold text-[var(--ink-primary)]">{item.name}</h3>
                          )}
                        </div>
                      </div>

                      {item.summary && (
                        <p className="text-xs text-[var(--ink-secondary)] mb-3 leading-relaxed">{item.summary}</p>
                      )}

                      {item.pillars && (
                        <div className="text-[11px] font-medium text-[var(--accent-taupe)] mb-3 font-mono">
                          {item.pillars}
                        </div>
                      )}

                      {item.description && (
                        <div className="text-xs text-[var(--ink-secondary)] space-y-2 mb-4 leading-relaxed whitespace-pre-line">
                          {item.description}
                        </div>
                      )}
                    </div>

                    {/* OFFICIAL SSM BIZTRUST VERIFICATION QR CODE */}
                    {ENTITY_CREDENTIALS[idx]?.qr && (
                      <button
                        type="button"
                        onClick={() => setExpandedQr(ENTITY_CREDENTIALS[idx].qr)}
                        className="shrink-0 group flex flex-col items-center p-2 rounded-lg bg-white border border-[var(--border-muted)] hover:border-[var(--accent-taupe)] transition-colors cursor-pointer self-start"
                        title={ENTITY_CREDENTIALS[idx].qr!.caption}
                      >
                        <img
                          src={ENTITY_CREDENTIALS[idx].qr!.src}
                          alt={ENTITY_CREDENTIALS[idx].qr!.alt}
                          className="w-24 h-24 sm:w-28 sm:h-28 object-contain"
                          loading="lazy"
                        />
                        <span className="mt-1 text-[9px] font-mono text-[var(--ink-secondary)] group-hover:text-[var(--ink-primary)] tracking-tight text-center">
                          {credLabels.scanQr}
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="text-xs text-[var(--ink-secondary)] space-y-2 mt-4 pt-3 border-t border-[var(--border-muted)]/60">
                    <div>
                      <strong className="text-[var(--ink-primary)] uppercase text-[10px] tracking-wider block mb-0.5">{t.engineSection.visionLabel}:</strong>
                      <p className="leading-relaxed">{item.vision}</p>
                    </div>
                    <div>
                      <strong className="text-[var(--ink-primary)] uppercase text-[10px] tracking-wider block mb-0.5 mt-2">{t.engineSection.missionLabel}:</strong>
                      <p className="leading-relaxed">{item.mission}</p>
                    </div>
                  </div>

                  {/* LIGHTWEIGHT EMBEDDED HTML LEI EXPAND VIEW */}
                  {ENTITY_CREDENTIALS[idx] && (
                    <EmbeddedLeiRecord record={ENTITY_CREDENTIALS[idx].leiRecord} lang={lang} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* KAITO INFLUENCER PROFILE & SOCIAL CHANNELS */}
        <div className="col-span-1 lg:col-span-5 p-6 sm:p-8 lg:p-12 xl:p-16 flex flex-col justify-center bg-[var(--bg-surface)]">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="text-[10px] uppercase tracking-[0.22em] text-[var(--accent-taupe)] font-semibold font-mono">{t.kaito.sectionEyebrow}</h2>
            <span className="inline-flex items-center gap-1 text-[9px] font-mono bg-amber-500/15 border border-[var(--accent-gold)]/30 text-[var(--accent-taupe)] px-2 py-0.5 rounded font-bold">
              @keystonekaito
            </span>
          </div>
          
          {/* Visual Showcase of Kaito */}
          <KaitoIllustration lang={lang} className="mb-6" />

          {/* INFLUENCER PROFILE CARD WITH MERGED KAITO SOCIAL MEDIA */}
          <div className="bg-[var(--bg-canvas)] p-5 sm:p-6 rounded-xl border border-[var(--border-muted)] shadow-xs">
            <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[var(--accent-taupe)] font-bold mb-2">
              <Sparkles size={12} className="text-[var(--accent-gold)]" /> {t.kaito.badge}
            </div>
            <h3 className="text-sm font-bold text-[var(--ink-primary)] mb-1.5">{t.kaito.title}</h3>
            <p className="text-xs italic text-[var(--ink-secondary)] mb-3 bg-[var(--bg-surface)] p-2.5 rounded border border-[var(--border-muted)]">{t.kaito.quote}</p>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed mb-4">{t.kaito.desc}</p>
            
              {/* SUB-TABBED OFFICIAL KEYSTONE & KAITO SOCIAL CHANNELS */}
              <div className="pt-3 border-t border-[var(--border-muted)]">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="text-[10px] font-semibold text-[var(--ink-secondary)] uppercase tracking-wider font-mono">
                    {t.kaito.handlesHeader}
                  </div>
                </div>

                {/* SOCIAL CHANNELS SUB-TAB SWITCHER */}
                <div
                  role="tablist"
                  aria-label={t.kaito.handlesHeader}
                  className="grid grid-cols-2 gap-1 p-1 rounded-md bg-[var(--bg-surface)] border border-[var(--border-muted)] mb-3"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={socialSubTab === 'keystone'}
                    onClick={() => setSocialSubTab('keystone')}
                    className={`px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-wider rounded-xs transition-colors cursor-pointer text-center ${
                      socialSubTab === 'keystone'
                        ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] font-semibold'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {subTabLabels.socialKeystone} (3)
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={socialSubTab === 'kaito'}
                    onClick={() => setSocialSubTab('kaito')}
                    className={`px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-wider rounded-xs transition-colors cursor-pointer text-center ${
                      socialSubTab === 'kaito'
                        ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] font-semibold'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {subTabLabels.socialKaito} (4)
                  </button>
                </div>

                {socialSubTab === 'keystone' ? (
                  <div className="space-y-2">
                    <a
                      href={KEYSTONE_IG_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--bg-surface)] hover:bg-white border border-[var(--border-muted)] hover:border-pink-400 transition-colors text-xs font-semibold text-[var(--ink-primary)] group"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="w-5 h-5 rounded bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0">IG</span>
                        <span className="truncate">{subTabLabels.igHandle}</span>
                      </span>
                      <ExternalLink size={12} className="text-pink-600 group-hover:text-pink-800 transition-colors shrink-0" />
                    </a>

                    <a
                      href={KEYSTONE_FB_GLOBAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--bg-surface)] hover:bg-white border border-[var(--border-muted)] hover:border-blue-400 transition-colors text-xs font-semibold text-[var(--ink-primary)] group"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="w-5 h-5 rounded bg-[#1877F2] text-white flex items-center justify-center text-[10px] font-bold shrink-0">f</span>
                        <span className="truncate">{subTabLabels.fbGlobal}</span>
                      </span>
                      <ExternalLink size={12} className="text-blue-600 group-hover:text-blue-800 transition-colors shrink-0" />
                    </a>

                    <a
                      href={KEYSTONE_FB_CORP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--bg-surface)] hover:bg-white border border-[var(--border-muted)] hover:border-blue-400 transition-colors text-xs font-semibold text-[var(--ink-primary)] group"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="w-5 h-5 rounded bg-[#1877F2] text-white flex items-center justify-center text-[10px] font-bold shrink-0">f</span>
                        <span className="truncate">{subTabLabels.fbCorp}</span>
                      </span>
                      <ExternalLink size={12} className="text-blue-600 group-hover:text-blue-800 transition-colors shrink-0" />
                    </a>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <a
                      href="https://x.com/kaitokeystone"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--bg-surface)] hover:bg-white border border-[var(--border-muted)] hover:border-black transition-colors text-xs font-semibold text-[var(--ink-primary)] group"
                    >
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded bg-black text-white flex items-center justify-center text-[11px] font-black shrink-0 font-mono">𝕏</span>
                        <span>X (Twitter) • @kaitokeystone</span>
                      </span>
                      <ExternalLink size={12} className="text-[var(--ink-primary)] group-hover:text-black transition-colors" />
                    </a>

                    <a
                      href="https://www.instagram.com/keystonekaito?igsi=dHdwZHdoNDExY2x3"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--bg-surface)] hover:bg-white border border-[var(--border-muted)] hover:border-pink-400 transition-colors text-xs font-semibold text-[var(--ink-primary)] group"
                    >
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0">IG</span>
                        <span>Instagram • @keystonekaito</span>
                      </span>
                      <ExternalLink size={12} className="text-pink-600 group-hover:text-pink-800 transition-colors" />
                    </a>

                    <a
                      href="https://www.facebook.com/kaitokeystone"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--bg-surface)] hover:bg-white border border-[var(--border-muted)] hover:border-blue-400 transition-colors text-xs font-semibold text-[var(--ink-primary)] group"
                    >
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded bg-[#1877F2] text-white flex items-center justify-center text-[10px] font-bold shrink-0">f</span>
                        <span>Facebook • Kaito Keystone Community</span>
                      </span>
                      <ExternalLink size={12} className="text-blue-600 group-hover:text-blue-800 transition-colors" />
                    </a>

                    <a
                      href="https://www.tiktok.com/@kaito.keystone?_r=1&_t=ZS-9A8P8uWuPf0"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--bg-surface)] hover:bg-white border border-[var(--border-muted)] hover:border-black transition-colors text-xs font-semibold text-[var(--ink-primary)] group"
                    >
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded bg-black text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                          <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/>
                          </svg>
                        </span>
                        <span>TikTok • @kaito.keystone</span>
                      </span>
                      <ExternalLink size={12} className="text-[var(--ink-primary)] group-hover:text-black transition-colors" />
                    </a>
                  </div>
                )}
              </div>


          </div>
        </div>

      </section>
      )}

      {/* WHAT WE DO & MALAYSIA ICONIC LANDSCAPE (TABBED SECTION) */}
      {activeTab === 'landscape' && <WhatWeDoSection lang={lang} />}

      {/* FOUNDER'S PROFILE SECTION */}
      {activeTab === 'founder' && (
      <section id="founder" className="border-b border-[var(--border-muted)] bg-[var(--bg-canvas)] py-12 sm:py-16 px-4 sm:px-8 lg:px-12">
        <div className="canvas-wrapper">
          {/* 540-580px TEXT CONTAINER */}
          <div className="max-w-[580px]">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--accent-taupe)] mb-3 block font-mono font-medium">
              {t.founder.eyebrow}
            </span>
            
            {/* 1. Name Anchor (Main Header) */}
            <h2 className="name-anchor">
              {t.founder.name}
            </h2>

            {/* 2. Sub-Header (The Title) */}
            <div className="sub-title">
              {t.founder.title}
            </div>

            {/* 3. Narrative (Body Blocks) */}
            <div className="narrative-blocks">
              <p className="narrative-p">{t.founder.p1}</p>
              <p className="narrative-p">{t.founder.p2}</p>
              <p className="narrative-p">{t.founder.p3}</p>
              {t.founder.p4 && <p className="narrative-p">{t.founder.p4}</p>}
            </div>

            {/* 4. Sign-Off Philosophy (Closing Quote) */}
            <div className="quote-block">
              <blockquote className="quote-text">
                {t.founder.quote}
              </blockquote>
              <div className="text-[11px] font-mono tracking-[0.14em] uppercase text-[var(--accent-taupe)] font-medium">
                {t.founder.quoteAuthor}
              </div>
            </div>

            {/* 5. Founder Verified Credentials (AICB, Linux Foundation, QSECDEF) */}
            <FounderCredentials lang={lang} />

            {/* A MINI SURPRISE FOR YOU: FOUNDER'S NATAL CONSTELLATION SKY EXPERIENCE */}
            <FounderConstellationSky lang={lang} />
          </div>

          {/* 50%+ EMPTY SPACE "MA" WITH MINIMAL ARCHITECTURAL LOGO ANCHOR */}
          <div className="hidden lg:flex flex-col justify-between items-end pl-8 sticky top-24 self-start h-[calc(100dvh-120px)] min-h-[380px]">
            <div className="p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-muted)] shadow-xs w-full max-w-[280px] flex flex-col items-center justify-center text-center">
              <KeystoneLogo variant="full" className="max-w-[220px]" />
              <div className="mt-4 pt-3 border-t border-[var(--border-muted)]/60 text-[9.5px] font-mono tracking-[0.2em] uppercase text-[var(--accent-taupe)]">
                {t.founder.motto}
              </div>
            </div>

            <div className="text-right text-[10px] font-mono text-[var(--ink-secondary)] tracking-widest uppercase opacity-60">
              MA • 空白の美 • ASYMMETRICAL STILLNESS
            </div>
          </div>
        </div>
      </section>
      )}

      {/* DYNAMIC DUITNOW EMVCO PAYMENT GATEWAY */}
      {activeTab === 'payment' && <DynamicPaymentGateway lang={lang} />}

      {/* COMPACT PROPORTIONAL CONTACT & APPOINTMENT SECTION */}
      {activeTab === 'contact' && (
      <section id="contact" className="border-b border-[var(--border-muted)] bg-[var(--bg-canvas)] py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[var(--border-muted)]">
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--accent-taupe)] block font-mono font-medium">
                {t.contactSection.eyebrow}
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[var(--ink-primary)] tracking-tight mt-0.5">
                {t.contactSection.title}
              </h2>
            </div>
            <p className="text-xs italic text-[var(--accent-taupe)] max-w-sm">
              {t.contactSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* COMPACT DIRECT CHANNELS & EMAILS */}
            <div className="lg:col-span-5 bg-[var(--bg-surface)] border border-[var(--border-muted)] rounded-xl p-4 sm:p-5 space-y-4">
              {/* ALL 5 OFFICIAL EMAIL DIRECTORY */}
              <div>
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[var(--ink-secondary)] font-mono mb-2">
                  <Mail size={13} className="text-[var(--accent-taupe)] shrink-0" />
                  <span>{t.contactSection.labels.primaryEmail} · Official Directory</span>
                </div>
                <div className="divide-y divide-[var(--border-muted)]/50">
                  {OFFICIAL_EMAILS.map((item, idx) => (
                    <div
                      key={item.email}
                      className="flex items-center justify-between gap-2 py-1.5"
                    >
                      <div className="min-w-0">
                        <a
                          href={`mailto:${item.email}`}
                          className={`block text-xs break-all hover:underline ${
                            idx === 0
                              ? 'font-semibold text-[var(--ink-primary)]'
                              : 'font-medium text-[var(--ink-primary)]'
                          }`}
                        >
                          {item.email}
                        </a>
                        <span className="text-[9.5px] font-mono text-[var(--ink-secondary)]">
                          {item.role}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(item.email)}
                        className="shrink-0 p-1 rounded border border-[var(--border-muted)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--ink-primary)] transition-colors cursor-pointer"
                        title={`Copy ${item.email}`}
                        aria-label={`Copy ${item.email}`}
                      >
                        {copiedCode === item.email ? (
                          <Check size={11} className="text-emerald-600" />
                        ) : (
                          <Copy size={11} />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* DIRECT CALL, WHATSAPP & WECHAT */}
              <div className="pt-3 border-t border-[var(--border-muted)]/60">
                <div className="text-[10px] uppercase tracking-widest text-[var(--ink-secondary)] font-mono mb-2">
                  {t.contactSection.labels.telephone} &amp; Messaging
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <a
                    href="tel:+60166412585"
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono font-medium rounded-xs bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:opacity-90 transition-opacity"
                  >
                    <Phone size={10} />
                    <span>{t.contactSection.labels.callDirect || 'Call Directly'}</span>
                  </a>
                  <a
                    href="https://wa.me/60166412585"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono font-medium rounded-xs bg-[#25D366] text-white hover:bg-[#20bd5a] transition-colors"
                  >
                    <ExternalLink size={10} />
                    <span>{t.contactSection.labels.openWhatsApp || 'WhatsApp'}</span>
                  </a>
                  <a
                    href={WECHAT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono font-medium rounded-xs bg-[#07C160] text-white hover:bg-[#06ad56] transition-colors"
                  >
                    <MessageCircle size={10} />
                    <span>WeChat</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowWechatQr((v) => !v)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono font-medium rounded-xs border border-[var(--border-muted)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[#07C160] transition-colors cursor-pointer"
                  >
                    <QrCode size={10} className="text-[#07C160]" />
                    <span>{showWechatQr ? 'Hide QR' : 'WeChat QR'}</span>
                  </button>
                </div>

                {showWechatQr && (
                  <div className="mt-2.5 p-3 rounded-lg bg-white border border-[var(--border-muted)] inline-flex flex-col items-center text-center">
                    <QRCodeSVG
                      value={WECHAT_URL}
                      size={124}
                      level="M"
                      bgColor="#FFFFFF"
                      fgColor="#07C160"
                      marginSize={2}
                    />
                    <span className="mt-1.5 text-[9.5px] font-mono text-[var(--ink-secondary)]">
                      Scan with WeChat
                    </span>
                  </div>
                )}
              </div>

              {/* SUB-TABBED OFFICIAL SOCIAL & ENTERPRISE NETWORKS + HQ ADDRESS */}
              <div className="pt-3 border-t border-[var(--border-muted)]/60 space-y-2.5 text-[11px]">
                <div
                  role="tablist"
                  aria-label="Official channels"
                  className="inline-flex gap-1 p-0.5 rounded-xs bg-[var(--bg-canvas)] border border-[var(--border-muted)]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={contactNetworkSubTab === 'social'}
                    onClick={() => setContactNetworkSubTab('social')}
                    className={`px-2 py-0.5 text-[9.5px] font-mono uppercase tracking-wider rounded-xs transition-colors cursor-pointer ${
                      contactNetworkSubTab === 'social'
                        ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] font-semibold'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {subTabLabels.contactSocial}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={contactNetworkSubTab === 'enterprise'}
                    onClick={() => setContactNetworkSubTab('enterprise')}
                    className={`px-2 py-0.5 text-[9.5px] font-mono uppercase tracking-wider rounded-xs transition-colors cursor-pointer ${
                      contactNetworkSubTab === 'enterprise'
                        ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] font-semibold'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {subTabLabels.contactEnterprise}
                  </button>
                </div>

                {contactNetworkSubTab === 'social' ? (
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono">
                    <a
                      href={KEYSTONE_IG_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--ink-primary)] hover:text-[var(--accent-taupe)] hover:underline"
                    >
                      <span>Instagram (@keystoneinsights)</span>
                      <ExternalLink size={9} className="opacity-65" />
                    </a>
                    <span aria-hidden="true" className="text-[var(--border-muted)]">/</span>
                    <a
                      href={KEYSTONE_FB_GLOBAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--ink-primary)] hover:text-[var(--accent-taupe)] hover:underline"
                    >
                      <span>Facebook Global</span>
                      <ExternalLink size={9} className="opacity-65" />
                    </a>
                    <span aria-hidden="true" className="text-[var(--border-muted)]">/</span>
                    <a
                      href={KEYSTONE_FB_CORP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--ink-primary)] hover:text-[var(--accent-taupe)] hover:underline"
                    >
                      <span>Facebook US Corp</span>
                      <ExternalLink size={9} className="opacity-65" />
                    </a>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono">
                    <a
                      href="https://www.linkedin.com/in/owenlimchiloon?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#0A66C2] font-semibold hover:underline"
                    >
                      <Linkedin size={11} />
                      <span>LinkedIn</span>
                    </a>
                    <span aria-hidden="true" className="text-[var(--border-muted)]">/</span>
                    <a
                      href={SAP_ARIBA_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--ink-primary)] hover:text-[var(--accent-taupe)] hover:underline"
                    >
                      <span>SAP Ariba</span>
                      <ExternalLink size={9} className="opacity-65" />
                    </a>
                    <span aria-hidden="true" className="text-[var(--border-muted)]">/</span>
                    <a
                      href={MICROSOFT_PARTNER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--ink-primary)] hover:text-[var(--accent-taupe)] hover:underline"
                    >
                      <span>Microsoft Partner</span>
                      <ExternalLink size={9} className="opacity-65" />
                    </a>
                  </div>
                )}

                <div className="flex items-start gap-1.5 text-[var(--ink-secondary)] leading-snug pt-1">
                  <MapPin size={12} className="text-[var(--accent-taupe)] mt-0.5 shrink-0" />
                  <span>{t.contactSection.labels.addressText}</span>
                </div>
              </div>
            </div>

            {/* COMPACT APPOINTMENT CARD + COMPACT MAP */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-[var(--bg-surface)] border border-[var(--border-muted)] rounded-xl p-4 sm:p-5 shadow-2xs">
                <ContactForm lang={lang} />
              </div>

              <PnbMapWidget lang={lang} />
            </div>
          </div>
        </div>
      </section>
      )}

      </main>

      {/* FOOTER WITH SITELINKS, PARTNER NETWORKS, PRIVACY & SECURITY POLICIES */}
      <footer className="px-4 sm:px-6 lg:px-12 py-7 border-t border-[var(--border-muted)] bg-[var(--bg-surface)]">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-6 border-b border-[var(--border-muted)]">
            {/* Brand & Entities */}
            <div className="space-y-2.5">
              <div className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[var(--ink-primary)]">
                Keystone Intelligence Global
              </div>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                Level 21 &amp; 22, Presint Merdeka 118, Kuala Lumpur City Centre, 50000 Kuala Lumpur, Malaysia · 16192 Coastal Highway, Lewes, DE 19958, USA.
              </p>
            </div>

            {/* Sitelinks */}
            <nav aria-label="Site navigation">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--accent-taupe)] font-semibold mb-3">
                Sitelinks
              </div>
              <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-[var(--ink-secondary)]">
                {SECTION_TABS.map(tab => (
                  <li key={tab}>
                    <a
                      href={`#${tab}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToTab(tab);
                      }}
                      className={`hover:text-[var(--ink-primary)] hover:underline underline-offset-4 ${
                        activeTab === tab ? 'text-[var(--ink-primary)] font-semibold' : ''
                      }`}
                    >
                      {t.nav[tab]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Verified Enterprise Networks */}
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--accent-taupe)] font-semibold mb-3">
                Partners &amp; Networks
              </div>
              <ul className="space-y-2 text-xs text-[var(--ink-secondary)]">
                <li>
                  <a href={SAP_ARIBA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[var(--ink-primary)] hover:underline underline-offset-4">
                    <span>SAP Ariba Business Network</span>
                    <ExternalLink size={10} className="opacity-65" />
                  </a>
                </li>
                <li>
                  <a href={MICROSOFT_PARTNER_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[var(--ink-primary)] hover:underline underline-offset-4">
                    <span>Microsoft Partner Marketplace</span>
                    <ExternalLink size={10} className="opacity-65" />
                  </a>
                </li>
                <li>
                  <a href="https://pkic.org/members/keystoneinsights/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[var(--ink-primary)] hover:underline underline-offset-4">
                    <span>PKI Consortium Member</span>
                    <ExternalLink size={10} className="opacity-65" />
                  </a>
                </li>
                <li>
                  <a href={WECHAT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#07C160] font-medium hover:underline underline-offset-4">
                    <span>WeChat Official Direct</span>
                    <ExternalLink size={10} className="opacity-80" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Governance, Privacy & Security Policies */}
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--accent-taupe)] font-semibold mb-3">
                Governance &amp; Policies
              </div>
              <ul className="space-y-2 text-xs text-[var(--ink-secondary)]">
                <li>
                  <a href="/privacy-policy.html" className="inline-flex items-center gap-1.5 hover:text-[var(--ink-primary)] hover:underline underline-offset-4">
                    <FileText size={12} className="text-[var(--accent-taupe)]" />
                    <span>Privacy Policy</span>
                  </a>
                </li>
                <li>
                  <a href="/security-policy.html" className="inline-flex items-center gap-1.5 hover:text-[var(--ink-primary)] hover:underline underline-offset-4">
                    <Shield size={12} className="text-[var(--accent-taupe)]" />
                    <span>Security &amp; Trust Policy</span>
                  </a>
                </li>
                <li>
                  <a href="/.well-known/security.txt" className="font-mono text-[11px] hover:text-[var(--ink-primary)] hover:underline underline-offset-4">
                    /.well-known/security.txt
                  </a>
                </li>
                <li className="flex items-center gap-2 font-mono text-[11px]">
                  <a href="/sitemap.xml" className="hover:text-[var(--ink-primary)] hover:underline underline-offset-4">sitemap.xml</a>
                  <span aria-hidden="true" className="opacity-40">·</span>
                  <a href="/robots.txt" className="hover:text-[var(--ink-primary)] hover:underline underline-offset-4">robots.txt</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center text-center sm:text-left">
            <div className="text-[10px] text-[var(--ink-secondary)] uppercase tracking-widest font-mono">
              &copy; {new Date().getFullYear()} Keystone Intelligence Global. {t.footer.rights}
            </div>
            <div className="flex flex-wrap gap-3.5 sm:gap-4 items-center justify-center">
              <a href="https://www.linkedin.com/in/owenlimchiloon?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="text-[10px] text-[#0A66C2] font-bold hover:underline uppercase tracking-wider">LinkedIn</a>
              <a href={WECHAT_URL} target="_blank" rel="noopener noreferrer" className="text-[10px] text-[#07C160] font-bold hover:underline uppercase tracking-wider">WeChat</a>
              <a href={KEYSTONE_IG_URL} target="_blank" rel="noopener noreferrer" className="text-[10px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] uppercase tracking-wider">Keystone IG</a>
              <a href={KEYSTONE_FB_GLOBAL_URL} target="_blank" rel="noopener noreferrer" className="text-[10px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] uppercase tracking-wider">Global FB</a>
              <a href={KEYSTONE_FB_CORP_URL} target="_blank" rel="noopener noreferrer" className="text-[10px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] uppercase tracking-wider">US Corp FB</a>
              <a href="https://www.facebook.com/kaitokeystone" target="_blank" rel="noopener noreferrer" className="text-[10px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] uppercase tracking-wider">Kaito FB</a>
              <a href="https://www.instagram.com/keystonekaito?igsi=dHdwZHdoNDExY2x3" target="_blank" rel="noopener noreferrer" className="text-[10px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] uppercase tracking-wider">Kaito IG</a>
              <a href="https://x.com/kaitokeystone" target="_blank" rel="noopener noreferrer" className="text-[10px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] uppercase tracking-wider">Kaito 𝕏</a>
              <a href="https://www.tiktok.com/@kaito.keystone?_r=1&_t=ZS-9A8P8uWuPf0" target="_blank" rel="noopener noreferrer" className="text-[10px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] uppercase tracking-wider">TikTok</a>
              <span className="text-[10px] text-[var(--border-muted)] hidden sm:inline">|</span>
              <span className="text-[10px] text-[var(--ink-secondary)] font-mono">Kuala Lumpur · Lewes DE</span>
            </div>
          </div>
        </div>
      </footer>

      {/* SSM BIZTRUST QR ENLARGE MODAL */}
      {expandedQr && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setExpandedQr(null)}
          role="dialog"
          aria-modal="true"
          aria-label={expandedQr.caption}
        >
          <div
            className="bg-white border border-[var(--border-muted)] rounded-xl max-w-sm w-full p-5 shadow-xl flex flex-col items-center text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--border-muted)]">
              <span className="text-xs font-mono font-semibold text-[var(--ink-primary)] truncate">
                {expandedQr.caption}
              </span>
              <button
                type="button"
                onClick={() => setExpandedQr(null)}
                className="p-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] rounded-md transition-colors cursor-pointer"
                aria-label="Close QR preview"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={expandedQr.src}
              alt={expandedQr.alt}
              className="w-full max-w-[280px] h-auto object-contain"
            />
          </div>
        </div>
      )}

    </div>
  );
}
