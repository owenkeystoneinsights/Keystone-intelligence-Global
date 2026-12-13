import React, { useState } from 'react';
import {
  Compass,
  Layout,
  Sparkles,
  Building2,
  Leaf,
  Layers,
  Landmark,
  ArrowRight,
  CheckCircle2,
  Code,
  Globe,
  Users,
  Zap,
  ExternalLink,
  MapPin,
  TrendingUp
} from 'lucide-react';
import { KlLandmarks } from './KlLandmarks';
import { TallestBuildingsWidget } from './TallestBuildingsWidget';

interface WhatWeDoSectionProps {
  lang: 'EN' | 'CN' | 'MY' | 'JP';
}

export const WhatWeDoSection: React.FC<WhatWeDoSectionProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<'whatWeDo' | 'landscape' | 'privacy'>('whatWeDo');

  const content = {
    EN: {
      tabs: {
        whatWeDo: 'What We Do',
        landscape: "Malaysia's Iconic Landscape & Tallest Buildings",
        privacy: 'Data Privacy Policy'
      },
      whatWeDo: {
        eyebrow: 'OPERATIONS & CAPABILITIES',
        title: 'What We Do',
        subtitle: 'Transforming knowledge, digital engineering, and social influence into tangible enterprise value and sustainable impact.',
        badges: [
          { label: 'Strategic Intelligence', desc: 'Boardroom-grade advisory & frameworks' },
          { label: 'Digital Craftsmanship', desc: 'Modern apps, websites & software tools' },
          { label: 'Social Reach with Kaito', desc: 'AI influencer marketing & storytelling' },
          { label: 'Merdeka 118 Presence', desc: 'Global HQ executive consultations' }
        ],
        services: [
          {
            id: 'strategy',
            domain: 'KEYSTONE INTELLIGENCE GLOBAL',
            title: 'Strategic Advisory & Decision Frameworks',
            icon: Compass,
            desc: 'Developing bespoke macroeconomic intelligence, executive decision models, and corporate strategy roadmaps for leaders and visionary enterprises.',
            deliverables: [
              'Boardroom strategic briefings & risk-opportunity assessments',
              'Sovereign, regional & multi-market knowledge frameworks',
              'Corporate governance & long-term sustainable growth models'
            ],
            tags: ['Executive Advisory', 'Macro Intelligence', 'Governance']
          },
          {
            id: 'apps',
            domain: 'KEYSTONE DIGITAL SDN BHD',
            title: 'Web & Mobile Application Design & Development',
            icon: Layout,
            desc: 'Designing and engineering high-performance web platforms, custom mobile applications, enterprise portals, and intuitive UI/UX architectures.',
            deliverables: [
              'Bespoke web applications with modern responsive architectures',
              'iOS & Android mobile experiences with pixel-perfect design',
              'Enterprise cloud deployment, API integrations & performance optimization'
            ],
            tags: ['UI/UX Design', 'Full-Stack Dev', 'Cloud Engineering']
          },
          {
            id: 'kaito',
            domain: 'KAITO KNOWLEDGE AMBASSADOR (@KEYSTONEKAITO)',
            title: 'Social Media Marketing & Brand Ambassadorship',
            icon: Sparkles,
            desc: 'Leveraging Kaito, our AI persona and knowledge influencer, to amplify brand narratives, create viral educational campaigns, and engage modern audiences.',
            deliverables: [
              'Multi-channel digital marketing campaigns across TikTok, IG, X & Facebook',
              'AI ambassador brand partnerships and creative digital storytelling',
              'Community growth, audience engagement & interactive content pipelines'
            ],
            tags: ['AI Influencer', 'Brand Storytelling', 'Viral Reach']
          },
          {
            id: 'merdeka118',
            domain: 'GLOBAL HEADQUARTERS • LEVEL 21 & 22',
            title: 'Merdeka 118 F2F Consultations & Executive Briefings',
            icon: Building2,
            desc: 'Hosting private in-person consultations, executive roundtables, and confidential partnership dialogues at our Global Headquarters in Merdeka 118.',
            deliverables: [
              'One-on-one advisory sessions with founder Owen Lim and leadership',
              'Private boardroom meetings overlooking historic Stadium Merdeka',
              'Cross-border bilateral dialogues and stakeholder alignment workshops'
            ],
            tags: ['F2F Meetup', 'Merdeka 118', 'Private Advisory']
          },
          {
            id: 'us-corp',
            domain: 'UNITED STATES EXPANSION • DELAWARE CORPORATION',
            title: 'US Commercial Extension & Cross-Border Tech (Keystone Insights Corp)',
            icon: Building2,
            desc: "Extension of commercial activities in the United States through Keystone Insights Corp (incorporated in Delaware on September 22, 2026, 16192 Coastal Highway, Lewes, DE 19958). Delivering enterprise software engineering, digital technology consulting, and bilateral cross-border advisory.",
            deliverables: [
              'Enterprise software engineering & digital technology consulting',
              'US market commercial expansion & cross-border tech advisory',
              'Bespoke tech architecture bridging North American and APAC business ecosystems'
            ],
            tags: ['Keystone Insights Corp', 'Delaware Corp', 'US Commercial Extension']
          },
          {
            id: 'banking',
            domain: 'BANKING & FINANCIAL MATTERS',
            title: 'Banking Matters & Financial Architecture',
            icon: Landmark,
            desc: 'Leveraging chartered banking expertise, private wealth risk management, and rigorous financial architecture to advise on complex banking and liquidity matters.',
            deliverables: [
              'Private banking advisory & wealth management consultation',
              'Liquidity risk assessment & financial architecture structuring',
              'Cross-border banking compliance & institutional financial strategy'
            ],
            tags: ['Banking Matters', 'Wealth Architecture', 'Chartered Banking']
          }
        ],
        cta: {
          title: 'Ready to build something impactful together?',
          subtitle: 'Schedule an executive consultation at Merdeka 118 or send us a project inquiry.',
          btnBook: 'Schedule an Appointment',
          btnExplore: 'Explore Ecosystem Architecture'
        }
      },
      landscape: {
        eyebrow: 'HERITAGE & ARCHITECTURE',
        title: "Malaysia's Iconic Landscape & Tallest Buildings",
        subtitle: 'Landmarks defining the heritage, skyline, and cultural foundations of Malaysia.',
        klIcons: 'KL Icons',
        beyondKl: 'Beyond KL',
        tableHeaders: { num: '#', landmark: 'Landmark', state: 'State / Location' },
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
      privacy: {
        eyebrow: 'LEGAL & GOVERNANCE',
        title: 'Data Privacy Policy',
        effectiveDate: 'EFFECTIVE DATE: August 31, 2026',
        docTitle: 'KEYSTONE INTELLIGENCE GLOBAL — PRIVACY POLICY (DASAR PRIVASI)',
        regInfo: 'Registration No.: 202603209774 / PG0591671-U • operating as keystoneinsights.org',
        introText: 'Keystone Intelligence Global, as the intellectual property holding vehicle within the Keystone ecosystem, adheres strictly to Malaysia’s Personal Data Protection Act 2010 (as amended by the PDPA Amendment Act 2024), the Malaysian Anti-Corruption Commission Act 2009 (Section 17A), and international data governance standards.',
        ackTitle: 'Acknowledgment of Terms',
        ackText: 'By visiting this site, downloading our published materials, or continuing to interact with our platform, you acknowledge that you have read, understood, and consent to the data practices outlined in this Privacy Policy.',
        sec1Title: '1. Collection & Lawful Basis of Processing',
        sec1Text: 'We collect personal and organizational information directly through voluntary submissions (such as contact forms, email correspondence, licensing inquiries, and direct communications). Automatically collected telemetry includes IP addresses, browser types, device information, and essential operational cookies.',
        sec1Sub: 'Data is processed strictly to:',
        sec1List: [
          'Manage and provide access to published frameworks, intellectual property, and research resources.',
          'Respond directly to strategic, licensing, and stakeholder inquiries.',
          'Ensure platform security, integrity, and regulatory compliance.'
        ],
        sec1End: 'We do not sell, rent, or trade your personal data to any third party under any circumstances.',
        sec2Title: '2. Statutory PDPA 2024 Compliance & Data Governance',
        sec2Items: [
          { label: 'Designated Data Protection Officer (DPO):', text: 'Owen Lim (owenlim@keystoneinsights.org | +60166412585).' },
          { label: 'Statutory 72-Hour Data Breach Notification:', text: 'Pursuant to the PDPA 2024 statutory requirements, any security incident or unauthorized data exposure meeting the statutory threshold will be reported to the Personal Data Protection Commissioner within 72 hours and communicated to affected data subjects without undue delay.' },
          { label: 'Security & Multi-Tenant Isolation:', text: 'All technical infrastructure, research databases, and communication channels implement strict technical safeguards, cryptographic standards, and access control protocols to prevent unauthorized processing, alteration, or loss.' }
        ],
        sec3Title: '3. Individual Rights & Data Portability',
        sec3Intro: 'Under the PDPA 2024 framework, you hold explicit statutory rights regarding your personal data:',
        sec3List: [
          { title: 'Right of Access & Correction:', desc: 'Request confirmation, access, and rectification of any personal records held by Keystone.' },
          { title: 'Right to Data Portability:', desc: 'Obtain and transfer your personal data in a structured, commonly used, and machine-readable format to another data controller where technically feasible.' },
          { title: 'Right to Erasure & Restriction:', desc: 'Request the deletion or limitation of processing of your data, subject to overarching statutory retention obligations.' },
          { title: 'Right to Withdraw Consent:', desc: 'Revoke processing consent at any time through written notice to our DPO.' }
        ],
        sec4Title: '4. Anti-Bribery, Anti-Corruption & Whistleblowing (MACC Section 17A)',
        sec4Text: 'Keystone maintains absolute zero tolerance for bribery, corruption, kickbacks, or improper inducements across all research, licensing, and ecosystem operations.',
        sec4BoxTitle: 'Confidential Whistleblowing Channel:',
        sec4BoxText: 'Any breach of governance, data ethics, or anti-bribery standards should be reported directly and confidentially to owenlim@keystoneinsights.org. All reports are handled with immediate executive priority and guarantee absolute whistleblower protection against retaliation.',
        sec5Title: '5. Official Data Controller & Contact Details',
        sec5Intro: 'For all privacy inquiries, statutory access requests, or official governance matters, please contact us via the following official channels:',
        sec5List: {
          entity: 'Entity: Keystone Intelligence Global (Ideas Domain / The Brain)',
          dpo: 'Designated DPO & Whistleblowing: owenlim@keystoneinsights.org',
          alt: 'Alternate Inquiries: ussagge@gmail.com',
          ai: 'AI Ambassador Channel: kaito@keystoneinsights.org',
          tel: 'Direct Telephone: +60166412585',
          hq: 'Headquarters: Level 21 & 22, Presint Merdeka 118, Kuala Lumpur City Centre, 50000 Kuala Lumpur, Malaysia'
        }
      }
    },
    CN: {
      tabs: {
        whatWeDo: '核心业务与赋能',
        landscape: '马来西亚标志性景观与摩天大楼',
        privacy: '数据隐私政策'
      },
      whatWeDo: {
        eyebrow: '业务范围与专业能力',
        title: '我们所从事的业务',
        subtitle: '将深厚知识、数字化科技与社交影响力转化为切实的商业价值与可持续的深远影响。',
        badges: [
          { label: '战略智库咨询', desc: '董事会级决策模型与宏观洞见' },
          { label: '数字科技工场', desc: '现代化应用、网站与实用工具' },
          { label: 'Kaito 社媒营销', desc: 'AI 网红品牌故事与社群传播' },
          { label: '默迪卡118 总部', desc: '全球总部高层面对面交流' }
        ],
        services: [
          {
            id: 'strategy',
            domain: '基石智慧 (KEYSTONE INTELLIGENCE GLOBAL)',
            title: '战略智库顾问与决策框架',
            icon: Compass,
            desc: '为领袖与远见卓识的企业量身定制宏观经济洞察、高管决策模型与企业长远战略蓝图。',
            deliverables: [
              '董事会战略闭门简报与风险机遇评估',
              '国家级、区域级与跨市场知识方法论框架',
              '企业治理与可持续长期增长模型'
            ],
            tags: ['高管咨询', '宏观智库', '企业治理']
          },
          {
            id: 'apps',
            domain: '基石科技 (KEYSTONE DIGITAL SDN BHD)',
            title: '应用与网站定制设计开发',
            icon: Layout,
            desc: '设计并构建高性能 Web 平台、定制移动端应用程序、企业级管理门户与前沿 UI/UX 体验架构。',
            deliverables: [
              '具备现代响应式架构的定制化 Web 应用程序',
              '极致美感、顺畅交互的 iOS / Android 移动端产品',
              '企业级云端部署、API 系统集成与全方位性能优化'
            ],
            tags: ['UI/UX 设计', '全栈开发', '云端工程']
          },
          {
            id: 'kaito',
            domain: 'KAITO 知识大使 (@KEYSTONEKAITO)',
            title: '社交媒体营销与品牌赋能',
            icon: Sparkles,
            desc: '依托基石生态友好的 AI 形象与知识大使 Kaito，放大品牌叙事，打造互动传播与新时代受众连接。',
            deliverables: [
              '覆盖 TikTok、Instagram、X (Twitter) 与 Facebook 的多渠道营销',
              'AI 虚拟形象品牌代言与深度数字化内容共创',
              '社群用户增长、高互动话题策划与数字媒体分发'
            ],
            tags: ['AI 网红营销', '品牌叙事', '全网破圈']
          },
          {
            id: 'merdeka118',
            domain: '全球执行总部 • LEVEL 21 & 22',
            title: '默迪卡 118 面对面交流与高层闭门简报',
            icon: Building2,
            desc: '在吉隆坡默迪卡 118 全球总部第 21 及 22 层，为高管与合作伙伴提供私密、面对面的深度战略咨询。',
            deliverables: [
              '与创始人 Owen Lim 及核心团队的一对一战略咨询',
              '俯瞰历史圣地默迪卡体育场的专属高空董事会议室交流',
              '跨境商业合作对话与利益相关方共识工坊'
            ],
            tags: ['面对面交流', '默迪卡118', '高层闭门']
          },
          {
            id: 'us-corp',
            domain: '美国商业拓展 • 特拉华州公司',
            title: '美国商业拓展与跨境科技咨询 (Keystone Insights Corp)',
            icon: Building2,
            desc: '通过于 2026 年 9 月 22 日在美国特拉华州合法成立的 Keystone Insights Corp（注册地址：16192 Coastal Highway, Lewes, DE 19958），作为基石在美洲拓展商业活动的正式延伸。提供企业级软件工程、数字化洞察及跨境科技顾问服务。',
            deliverables: [
              '企业级软件工程与数字化技术咨询服务',
              '美国本土商业活动拓展与跨境科技战略顾问',
              '连接北美与亚太商业生态的双向技术架构'
            ],
            tags: ['Keystone Insights Corp', '特拉华州企业', '美国商业延伸']
          },
          {
            id: 'banking',
            domain: '银行与金融事务',
            title: '银行事务与金融架构',
            icon: Landmark,
            desc: '凭借特许银行家专业素养、私人财富风险管理与严谨的金融架构，为复杂的银行与流动性事务提供专业咨询。',
            deliverables: [
              '私人银行咨询与财富管理顾问服务',
              '流动性风险评估与金融架构设计',
              '跨境银行业务合规与机构金融战略'
            ],
            tags: ['银行事务', '金融架构', '特许银行家']
          }
        ],
        cta: {
          title: '准备好与我们携手打造卓越影响力了吗？',
          subtitle: '预约默迪卡 118 现场深度交流，或直接向我们提交项目咨询。',
          btnBook: '立即预约咨询',
          btnExplore: '探索生态架构'
        }
      },
      landscape: {
        eyebrow: '历史遗产与建筑',
        title: "马来西亚标志性景观与全球摩天大楼",
        subtitle: '定义马来西亚历史遗产、天际线与文化基石的地标建筑。',
        klIcons: '吉隆坡地标',
        beyondKl: '吉隆坡以外',
        tableHeaders: { num: '#', landmark: '地标建筑', state: '州属 / 地点' },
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
      privacy: {
        eyebrow: '法律与治理合规',
        title: '数据隐私政策',
        effectiveDate: '生效日期：2026年8月31日',
        docTitle: '基石智慧全球 — 隐私政策 (PRIVACY POLICY)',
        regInfo: '注册号：202603209774 / PG0591671-U • 运营主体：keystoneinsights.org',
        introText: '作为基石生态系统中的知识产权持有实体，基石智慧全球 (Keystone Intelligence Global) 严格遵守马来西亚《2010年个人数据保护法》（经2024年个人数据保护修正案修订）、《2009年马来西亚反贪污委员会法》（第17A条）以及国际数据治理标准。',
        ackTitle: '条款确认',
        ackText: '通过访问本网站、下载我们的已发布资料或继续与我们的平台互动，即表示您承认您已阅读、理解并同意本隐私政策中所述的数据处理实践。',
        sec1Title: '1. 个人信息的收集与处理的合法基础',
        sec1Text: '我们直接通过您自愿提交的信息（如联系表单、电子邮件往来、授权咨询以及直接沟通）收集个人及组织信息。自动收集的技术遥测数据包括 IP 地址、浏览器类型、设备信息及必要的运营 Cookie。',
        sec1Sub: '我们收集和处理数据旨在严格用于：',
        sec1List: [
          '管理并提供对已发布框架、知识产权及研究资源的访问权限。',
          '直接回应战略、授权及利益相关者的咨询。',
          '确保平台安全性、完整性以及监管合规性。'
        ],
        sec1End: '在任何情况下，我们都不会向任何第三方出售、出租或交易您的个人数据。',
        sec2Title: '2. 法定 PDPA 2024 合规与数据治理',
        sec2Items: [
          { label: '指定数据保护官 (DPO)：', text: '欧文·林 (Owen Lim) (owenlim@keystoneinsights.org | +60166412585)。' },
          { label: '72小时法定数据泄露通知：', text: '根据 PDPA 2024 法定要求，任何达到法定阈值的安全事件或未经授权的数据暴露，将在72小时内向个人数据保护专员报告，并不迟延地通知受影响的数据主体。' },
          { label: '安全与多租户隔离：', text: '所有技术基础设施、研究数据库与通信渠道均实施严格的技术保障、密码学标准及访问控制协议，以防止未经授权的处理、篡改或丢失。' }
        ],
        sec3Title: '3. 个人权利与数据可携权',
        sec3Intro: '在 PDPA 2024 框架下，您对您的个人数据享有明确的法定权利：',
        sec3List: [
          { title: '访问与更正权：', desc: '请求确认、访问并更正基石持有的任何个人记录。' },
          { title: '数据可携权：', desc: '在技术可行的情况下，以结构化、常用且机器可读的格式获取并传输您的个人数据至另一数据控制者。' },
          { title: '删除与限制处理权：', desc: '请求删除或限制处理您的数据，但须遵守凌驾性的法定保留义务。' },
          { title: '撤回同意权：', desc: '随时通过书面通知我们的 DPO 撤回处理同意。' }
        ],
        sec4Title: '4. 反贿赂、反腐败与内部举报 (MACC 第17A条)',
        sec4Text: '基石对所有研究、授权及生态系统运营中的贿赂、腐败、回扣或不正当诱导保持绝对零容忍态度。',
        sec4BoxTitle: '保密举报渠道：',
        sec4BoxText: '任何违反治理、数据伦理或反贿赂标准的行为，均可直接且保密地向 owenlim@keystoneinsights.org 报告。所有报告均以最高行政优先级处理，并确保绝对的举报人保护，免受报复。',
        sec5Title: '5. 官方数据控制者与联系方式',
        sec5Intro: '如需进行隐私咨询、法定访问请求或官方治理事宜，请通过以下官方渠道与我们联系：',
        sec5List: {
          entity: '实体：基石智慧全球 (Ideas Domain / The Brain)',
          dpo: '指定 DPO 与举报信箱：owenlim@keystoneinsights.org',
          alt: '其他业务咨询：ussagge@gmail.com',
          ai: 'AI 大使频道：kaito@keystoneinsights.org',
          tel: '直线电话：+60166412585',
          hq: '总部地址：Level 21 & 22, Presint Merdeka 118, Kuala Lumpur City Centre, 50000 Kuala Lumpur, Malaysia'
        }
      }
    },
    MY: {
      tabs: {
        whatWeDo: 'Perkhidmatan & Keupayaan Kami',
        landscape: 'Landskap Ikonik & Bangunan Tertinggi Malaysia',
        privacy: 'Dasar Privasi'
      },
      whatWeDo: {
        eyebrow: 'OPERASI & KEUPAYAAN',
        title: 'Apa Yang Kami Lakukan',
        subtitle: 'Menukar pengetahuan, kejuruteraan digital, dan pengaruh sosial kepada nilai perusahaan yang nyata dan impak mampan.',
        badges: [
          { label: 'Kecerdasan Strategik', desc: 'Nasihat & kerangka bertaraf lembaga' },
          { label: 'Ketukangan Digital', desc: 'Aplikasi moden, laman web & perisian' },
          { label: 'Jangkauan Bersama Kaito', desc: 'Pemasaran pempengaruh AI & naratif' },
          { label: 'Kehadiran Merdeka 118', desc: 'Konsultasi eksekutif di Ibu Pejabat' }
        ],
        services: [
          {
            id: 'strategy',
            domain: 'KEYSTONE INTELLIGENCE GLOBAL',
            title: 'Penasihat Strategik & Kerangka Keputusan',
            icon: Compass,
            desc: 'Membangunkan kecerdasan makroekonomi khusus, model keputusan eksekutif, dan pelan hala tuju strategi korporat.',
            deliverables: [
              'Taklimat strategik lembaga & penilaian risiko-peluang',
              'Kerangka pengetahuan berdaulat, serantau & pelbagai pasaran',
              'Tadbir urus korporat & model pertumbuhan mampan'
            ],
            tags: ['Penasihat Eksekutif', 'Kecerdasan Makro', 'Tadbir Urus']
          },
          {
            id: 'apps',
            domain: 'KEYSTONE DIGITAL SDN BHD',
            title: 'Reka Bentuk & Pembangunan Aplikasi Web dan Mudah Alih',
            icon: Layout,
            desc: 'Mereka bentuk dan membina platform web berprestasi tinggi, aplikasi mudah alih tersuai, dan seni bina UI/UX yang intuitif.',
            deliverables: [
              'Aplikasi web tersuai dengan seni bina responsif moden',
              'Pengalaman mudah alih iOS & Android berkualiti tinggi',
              'Penyebaran awan perusahaan, integrasi API & pengoptimuman'
            ],
            tags: ['Reka Bentuk UI/UX', 'Pembangunan Penuh', 'Awan']
          },
          {
            id: 'kaito',
            domain: 'DUTA PENGETAHUAN KAITO (@KEYSTONEKAITO)',
            title: 'Pemasaran Media Sosial & Duta Jenama',
            icon: Sparkles,
            desc: 'Memanfaatkan Kaito, persona AI dan pempengaruh kami, untuk memperkukuh naratif jenama dan membina hubungan komuniti.',
            deliverables: [
              'Kempen pemasaran digital pelbagai saluran di TikTok, IG, X & FB',
              'Perkongsian jenama duta AI & penceritaan digital kreatif',
              'Pertumbuhan komuniti & penglibatan audiens'
            ],
            tags: ['Pempengaruh AI', 'Penceritaan Jenama', 'Jangkauan']
          },
          {
            id: 'merdeka118',
            domain: 'IBU PEJABAT GLOBAL • TINGKAT 21 & 22',
            title: 'Pertemuan Bersemuka & Taklimat Eksekutif Merdeka 118',
            icon: Building2,
            desc: 'Menganjurkan sesi konsultasi bersemuka secara peribadi dan dialog perkongsian strategik di Ibu Pejabat Global Merdeka 118.',
            deliverables: [
              'Sesi penasihat satu-sama-satu bersama pengasas Owen Lim',
              'Mesyuarat bilik lembaga peribadi berlatarkan Stadium Merdeka',
              'Dialog dua hala merentas sempadan & bengkel pemegang taruh'
            ],
            tags: ['Pertemuan Bersemuka', 'Merdeka 118', 'Penasihat Khas']
          },
          {
            id: 'us-corp',
            domain: 'PERLUASAN AMERIKA SYARIKAT • KORPORASI DELAWARE',
            title: 'Aktiviti Komersial AS & Teknologi Merentas Sempadan (Keystone Insights Corp)',
            icon: Building2,
            desc: 'Perluasan aktiviti komersial di Amerika Syarikat melalui Keystone Insights Corp (ditubuhkan di Delaware pada 22 September 2026, 16192 Coastal Highway, Lewes, DE 19958). Menyediakan kejuruteraan perisian perusahaan, perundingan teknologi digital, dan nasihat rentas sempadan.',
            deliverables: [
              'Kejuruteraan perisian perusahaan & perundingan teknologi digital',
              'Perluasan aktiviti komersial dan penasihat teknologi di Amerika Syarikat',
              'Seni bina teknologi dwi-hala merapatkan pasaran Amerika Utara dan Asia Pasifik'
            ],
            tags: ['Keystone Insights Corp', 'Korporasi Delaware', 'Perluasan Komersial AS']
          },
          {
            id: 'banking',
            domain: 'HAL EHWAL PERBANKAN & KEWANGAN',
            title: 'Hal Ehwal Perbankan & Seni Bina Kewangan',
            icon: Landmark,
            desc: 'Memanfaatkan kepakaran perbankan bertauliah, pengurusan risiko kekayaan peribadi, dan seni bina kewangan yang teliti untuk urusan perbankan dan pencairan.',
            deliverables: [
              'Perundingan perbankan swasta & pengurusan kekayaan',
              'Penilaian risiko mudah tunai & penstrukturan kewangan',
              'Pematuhan perbankan merentas sempadan & strategi kewangan institusi'
            ],
            tags: ['Hal Ehwal Perbankan', 'Seni Bina Kewangan', 'Perbankan Bertauliah']
          }
        ],
        cta: {
          title: 'Bersedia untuk membina impak bersama kami?',
          subtitle: 'Jadualkan konsultasi di Merdeka 118 atau hantar pertanyaan projek hari ini.',
          btnBook: 'Jadualkan Temujanji',
          btnExplore: 'Terokai Seni Bina Ekosistem'
        }
      },
      landscape: {
        eyebrow: 'WARISAN & SENI BINA',
        title: "Landskap Ikonik & Bangunan Tertinggi Malaysia",
        subtitle: 'Mercu tanda yang mendefinisikan warisan, siluet bandar, dan asas budaya Malaysia.',
        klIcons: 'Ikon KL',
        beyondKl: 'Luar KL',
        tableHeaders: { num: '#', landmark: 'Mercu Tanda', state: 'Negeri / Lokasi' },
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
      privacy: {
        eyebrow: 'UNDANG-UNDANG & TADBIR URUS',
        title: 'Dasar Privasi',
        effectiveDate: 'TARIKH KUAT KUASA: 31 Ogos 2026',
        docTitle: 'KEYSTONE INTELLIGENCE GLOBAL — DASAR PRIVASI (PRIVACY POLICY)',
        regInfo: 'No. Pendaftaran: 202603209774 / PG0591671-U • beroperasi sebagai keystoneinsights.org',
        introText: 'Keystone Intelligence Global, sebagai kenderaan pegangan harta intelek dalam ekosistem Keystone, mematuhi dengan ketat Akta Perlindungan Peribadi 2010 Malaysia (seperti yang pindaan oleh Akta Pindaan PDPA 2024), Akta Suruhanjaya Pencegahan Rasuah Malaysia 2009 (Seksyen 17A), dan piawaian tadbir urus data antarabangsa.',
        ackTitle: 'Pengakuan Terma',
        ackText: 'Dengan melawati laman web ini, memuat turun bahan terbitan kami, atau terus berinteraksi dengan platform kami, anda mengakui bahawa anda telah membaca, memahami, and bersetuju dengan amalan data yang digariskan dalam Dasar Privasi ini.',
        sec1Title: '1. Pengumpulan & Asas Sah Pemprosesan',
        sec1Text: 'Kami mengumpul maklumat peribadi dan organisasi secara langsung melalui serahan sukarela (seperti borang hubungan, e-mel, pertanyaan lesen, dan komunikasi langsung). Telemetri yang dikumpul secara automatik merangkumi alamat IP, jenis pelayar, maklumat peranti, dan kuki operasi.',
        sec1Sub: 'Data diproses semata-mata untuk:',
        sec1List: [
          'Mengurus dan menyediakan akses kepada kerangka terbitan, harta intelek, dan sumber penyelidikan.',
          'Membalas terus kepada pertanyaan strategik, lesen, dan pihak berkepentingan.',
          'Memastikan keselamatan platform, integriti, dan pematuhan peraturan.'
        ],
        sec1End: 'Kami tidak menjual, menyewa, atau memperdagangkan data peribadi anda kepada mana-mana pihak ketiga dalam apa jua keadaan.',
        sec2Title: '2. Pematuhan Statutori PDPA 2024 & Tadbir Urus Data',
        sec2Items: [
          { label: 'Pegawai Perlindungan Data (DPO) Dilantik:', text: 'Owen Lim (owenlim@keystoneinsights.org | +60166412585).' },
          { label: 'Notifikasi Pelanggaran Data Berkanun 72 Jam:', text: 'Menuruti keperluan statutori PDPA 2024, sebarang insiden keselamatan atau pendedahan data yang memenuhi ambang statutori akan dilaporkan kepada Pesuruhjaya Perlindungan Data Peribadi dalam masa 72 jam.' },
          { label: 'Keselamatan & Pengasingan Pelbagai Penyewa:', text: 'Semua infrastruktur teknikal, pangkalan data penyelidikan, dan saluran komunikasi melaksanakan kawalan keselamatan dan protokol kriptografi yang ketat.' }
        ],
        sec3Title: '3. Hak Individu & Kebolehudayaan Data',
        sec3Intro: 'Di bawah kerangka PDPA 2024, anda memegang hak berkanun yang jelas mengenai data peribadi anda:',
        sec3List: [
          { title: 'Hak Akses & Pembetulan:', desc: 'Meminta pengesahan, akses, dan pembetulan sebarang rekod peribadi yang dipegang oleh Keystone.' },
          { title: 'Hak Kebolehudayaan Data:', desc: 'Memperoleh dan memindahkan data peribadi anda dalam format berstruktur, biasa digunakan dan boleh dibaca mesin kepada pengawal data lain.' },
          { title: 'Hak Penghapusan & Sekatan:', desc: 'Meminta pemadaman atau pengehadan pemprosesan data anda, tertakluk kepada kewajipan penyimpanan statutori.' },
          { title: 'Hak Menarik Balik Persetujuan:', desc: 'Menarik balik persetujuan pemprosesan pada bila-bila masa melalui notis bertulis kepada DPO kami.' }
        ],
        sec4Title: '4. Anti-Rasuah, Integriti & Pemberi Maklumat (Seksyen 17A MACC)',
        sec4Text: 'Keystone mengekalkan toleransi sifar mutlak terhadap rasuah, sogokan, atau dorongan tidak wajar merentas semua operasi penyelidikan dan pelesenan.',
        sec4BoxTitle: 'Saluran Pemberi Maklumat Sulit:',
        sec4BoxText: 'Sebarang pelanggaran tadbir urus, etika data, atau standard anti-rasuah harus dilaporkan terus dan sulit kepada owenlim@keystoneinsights.org. Semua laporan dikendalikan dengan keutamaan eksekutif segera.',
        sec5Title: '5. Pengawal Data Rasmi & Butiran Hubungan',
        sec5Intro: 'Untuk semua pertanyaan privasi, permintaan akses statutori, atau urusan tadbir urus rasmi, sila hubungi kami:',
        sec5List: {
          entity: 'Entiti: Keystone Intelligence Global (Ideas Domain / The Brain)',
          dpo: 'DPO & Pemberi Maklumat: owenlim@keystoneinsights.org',
          alt: 'Pertanyaan Alternatif: ussagge@gmail.com',
          ai: 'Saluran Duta AI: kaito@keystoneinsights.org',
          tel: 'Telefon Langsung: +60166412585',
          hq: 'Ibu Pejabat: Level 21 & 22, Presint Merdeka 118, Kuala Lumpur City Centre, 50000 Kuala Lumpur, Malaysia'
        }
      }
    },
    JP: {
      tabs: {
        whatWeDo: '事業内容・提供価値',
        landscape: 'マレーシアの象徴的景観と超高層ビル',
        privacy: 'プライバシーポリシー'
      },
      whatWeDo: {
        eyebrow: '事業概要と専門性',
        title: '私たちが提供すること',
        subtitle: '深い知識、デジタルエンジニアリング、そしてソーシャルの影響力を、具体的な企業価値と持続可能なインパクトへ昇華させます。',
        badges: [
          { label: '戦略的インテリジェンス', desc: '経営層向けアドバイザリーと意思決定モデル' },
          { label: 'デジタルクラフトマンシップ', desc: 'モダンアプリ・Webサイト・業務ツール' },
          { label: 'Kaito と創るソーシャル影響力', desc: 'AIインフルエンサーマーケティング' },
          { label: 'ムルデカ118 本社', desc: 'グローバル本社での対面相談' }
        ],
        services: [
          {
            id: 'strategy',
            domain: 'キーストン知恵 (KEYSTONE INTELLIGENCE GLOBAL)',
            title: '戦略アドバイザリー＆意思決定フレームワーク',
            icon: Compass,
            desc: 'リーダーや先進企業のために、マクロ経済インテリジェンス、経営判断モデル、持続的成長ロードマップを策定します。',
            deliverables: [
              '役員会向け戦略ブリーフィング＆リスク機会評価',
              '国家・地域・多国間市場の知見フレームワーク',
              'コーポレートガバナンスと長期的成長モデル'
            ],
            tags: ['エグゼクティブ助言', 'マクロ知性', 'ガバナンス']
          },
          {
            id: 'apps',
            domain: 'キーストン技術 (KEYSTONE DIGITAL SDN BHD)',
            title: 'Web・モバイルアプリケーション設計開発',
            icon: Layout,
            desc: '高性能なWebプラットフォーム、高品質なモバイルアプリ、直感的なUI/UXアーキテクチャを設計・開発します。',
            deliverables: [
              'モダンなレスポンシブアーキテクチャを備えた特注Webアプリ',
              '洗練されたデザインと操作性を誇るiOS/Androidアプリ',
              'クラウド環境構築、APIシステム連携、パフォーマンス最適化'
            ],
            tags: ['UI/UX デザイン', 'フルスタック開発', 'クラウド']
          },
          {
            id: 'kaito',
            domain: 'KAITO 公式知識アンバサダー (@KEYSTONEKAITO)',
            title: 'ソーシャルメディアマーケティング＆ブランド発信',
            icon: Sparkles,
            desc: '親しみやすいAIペルソナ「Kaito」を活用し、ブランドストーリーの拡散、教育的キャンペーン、ファン層とのエンゲージメントを創出します。',
            deliverables: [
              'TikTok、Instagram、X (Twitter)、Facebook を網羅したマーケティング',
              'AIアンバサダーを活用したブランド共創とデジタルストーリーテリング',
              'コミュニティ成長支援とインタラクティブコンテンツ配信'
            ],
            tags: ['AIインフルエンサー', 'ブランド発信', '拡散力']
          },
          {
            id: 'merdeka118',
            domain: 'グローバル執行本社 • 21・22階',
            title: 'ムルデカ 118 対面ミーティング＆エグゼクティブ相談',
            icon: Building2,
            desc: 'ムルデカ118のグローバル本社（21・22階）にて、個別の対面相談やプライベートブリーフィングを実施します。',
            deliverables: [
              '創業者オーウェン・リムおよび経営陣との1対1相談',
              '歴史あるムルデカ・スタジアムを見下ろす専用役員室での会談',
              'クロスボーダー対話とステークホルダー合意形成ワークショップ'
            ],
            tags: ['対面ミーティング', 'ムルデカ118', '特別相談']
          },
          {
            id: 'us-corp',
            domain: '米国事業展開 • デラウェア州法人',
            title: '米国商業展開＆クロスボーダー・テック (Keystone Insights Corp)',
            icon: Building2,
            desc: '2026年9月22日に米国デラウェア州にて設立された Keystone Insights Corp（所在地：16192 Coastal Highway, Lewes, DE 19958）を通じた米国における商業活動の公式な拡張。エンタープライズ・ソフトウェアエンジニアリング、デジタル技術コンサルティング、クロスボーダー技術助言を提供します。',
            deliverables: [
              'エンタープライズ・ソフトウェアエンジニアリングおよびデジタル技術コンサルティング',
              '米国市場における商業活動の展開とクロスボーダー技術アドバイザリー',
              '北米とアジア太平洋のビジネスエコシステムを結ぶ双方向テクノロジーアーキテクチャ'
            ],
            tags: ['Keystone Insights Corp', 'デラウェア州法人', '米国商業展開']
          },
          {
            id: 'banking',
            domain: 'バンキング＆金融実務',
            title: '銀行実務・金融アーキテクチャ',
            icon: Landmark,
            desc: 'チャータード・バンカー（公認銀行家）の専門知識、プライベート・ウェルス・リスク管理、厳格な金融アーキテクチャを活用し、複雑な銀行および流動性に関する実務をアドバイスします。',
            deliverables: [
              'プライベートバンキングおよび資産運用コンサルティング',
              '流動性リスク評価と金融アーキテクチャの構築',
              'クロスボーダー銀行コンプライアンスと機関投資家向け財務戦略'
            ],
            tags: ['銀行実務', '金融アーキテクチャ', '公認銀行家']
          }
        ],
        cta: {
          title: '共にインパクトのある未来を創りませんか？',
          subtitle: 'ムルデカ118での対面ミーティング予約、またはプロジェクトのご相談を承ります。',
          btnBook: 'ご相談を予約する',
          btnExplore: 'エコシステム構造を見る'
        }
      },
      landscape: {
        eyebrow: '歴史遺産＆建築',
        title: "マレーシアの象徴的景観と超高層ビル",
        subtitle: 'マレーシアの遺産、スカイライン、文化的基盤を定義するランドマーク。',
        klIcons: 'KLアイコン',
        beyondKl: 'KL郊外・各州',
        tableHeaders: { num: '#', landmark: 'ランドマーク', state: '州・地域' },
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
      privacy: {
        eyebrow: '法務・ガバナンス',
        title: 'プライバシーポリシー',
        effectiveDate: '発効日：2026年8月31日',
        docTitle: 'キーストーン・インテリジェンス・グローバル — プライバシーポリシー',
        regInfo: '登録番号: 202603209774 / PG0591671-U • 運営: keystoneinsights.org',
        introText: 'キーストーン・インテリジェンス・グローバルは、キーストーン・エコシステム内の知的所有権保有主体として、マレーシアの「2010年個人データ保護法」（2024年個人データ保護改正法による改正を含む）、「2009年マレーシア反汚職委員会法（第17A条）」、および国際的なデータガバナンス基準を厳格に遵守します。',
        ackTitle: '利用規約の承認',
        ackText: '当サイトへのアクセス、公開資料のダウンロード、またはプラットフォームとの対話を継続することにより、お客様は本プライバシーポリシーに記載されているデータ慣例を読み、理解し、同意したものとみなされます。',
        sec1Title: '1. 収集および処理の法的根拠',
        sec1Text: '当社は、お問い合わせフォーム、電子メールのやり取り、ライセンスに関するお問い合わせ、直接のコミュニケーションなど、お客様からの自発的な提出を通じて、個人および組織の情報を直接収集します。自動的に収集されるテレメトリーには、IPアドレス、ブラウザの種類、デバイス情報、必須のオペクショナルクッキーが含まれます。',
        sec1Sub: 'データは厳密に以下の目的でのみ処理されます：',
        sec1List: [
          '公開されたフレームワーク、知的財産、および研究リソースへのアクセスの管理と提供。',
          '戦略的、ライセンス的、およびステークホルダーからの問い合わせへの直接的な対応。',
          'プラットフォームのセキュリティ、完全性、および規制遵守の確保。'
        ],
        sec1End: 'いかなる状況においても、お客様の個人データを第三者に販売、レンタル、または取引することはありません。',
        sec2Title: '2. 法定 PDPA 2024 コンプライアンスとデータガバナンス',
        sec2Items: [
          { label: '指名されたデータ保護責任者 (DPO):', text: 'オーウェン・リム (Owen Lim) (owenlim@keystoneinsights.org | +60166412585)。' },
          { label: '法定72時間データ侵害通知:', text: 'PDPA 2024 の法定要件に従い、法定基準を満たすセキュリティインシデントや不正なデータ露呈は、72時間以内に個人データ保護コミッショナーに報告され、影響を受けるデータ主体に遅滞なく通知されます。' },
          { label: 'セキュリティとマルチテナント分離:', text: 'すべての技術インフラ、研究データベース、およびコミュニケーションチャネルは、不正な処理、改ざん、または損失を防ぐための厳格な技術的保護措置、暗号化基準、およびアクセス制御プロトコルを実装しています。' }
        ],
        sec3Title: '3. 個人の権利とデータのポータビリティ',
        sec3Intro: 'PDPA 2024 フレームワークに基づき、お客様の個人データに関して以下の明確な法定権利を有します：',
        sec3List: [
          { title: 'アクセスと訂正の権利:', desc: 'キーストーンが保有する個人記録の確認、アクセス、および訂正の要求。' },
          { title: 'データのポータビリティの権利:', desc: '技術的に可能な場合、構造化され、一般的に使用され、機械可読な形式で個人データを取得し、別のデータ管理者へ移転すること。' },
          { title: '消去と処理制限の権利:', desc: '優越的な法定保持義務に従い、データの削除または処理の制限を要求すること。' },
          { title: '同意撤回の権利:', desc: 'DPOへの書面による通知により、いつでも処理に対する同意を撤回すること。' }
        ],
        sec4Title: '4. 贈収賄防止・汚職防止および内部告発 (MACC 第17A条)',
        sec4Text: 'キーストーンは、すべての研究、ライセンス、およびエコシステムの運営において、贈収賄、汚職、キックバック、または不当な誘引に対して絶対的なゼロ・トレランスを維持します。',
        sec4BoxTitle: '機密内部告発窓口:',
        sec4BoxText: 'ガバナンス、データ倫理、または贈収賄防止基準の違反は、owenlim@keystoneinsights.org まで直接かつ機密裏にご報告ください。すべての報告は即座の経営優先度で処理され、報復に対する絶対的な内部告発者保護が保証されます。',
        sec5Title: '5. 公式データ管理者および連絡先詳細',
        sec5Intro: 'プライバシーに関するお問い合わせ、法定アクセス要求、または公式ガバナンス事項については、以下の公式チャネルよりお問い合わせください：',
        sec5List: {
          entity: '法人: キーストーン・インテリジェンス・グローバル (Ideas Domain / The Brain)',
          dpo: '指定 DPO & 内部告発: owenlim@keystoneinsights.org',
          alt: 'その他のお問い合わせ: ussagge@gmail.com',
          ai: 'AI アンバサダーチャンネル: kaito@keystoneinsights.org',
          tel: '直通電話: +60166412585',
          hq: '本社所在地: Level 21 & 22, Presint Merdeka 118, Kuala Lumpur City Centre, 50000 Kuala Lumpur, Malaysia'
        }
      }
    }
  };

  const t = content[lang];

  return (
    <section id="landscape" className="border-b border-[var(--border-muted)] bg-[var(--bg-canvas)] py-10 sm:py-14 lg:py-18 px-4 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">
        
        {/* TOP SEGMENTED TAB SELECTOR */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-[var(--border-muted)]">
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--accent-taupe)] font-mono font-medium block">
              {activeTab === 'whatWeDo' ? t.whatWeDo.eyebrow : activeTab === 'landscape' ? t.landscape.eyebrow : t.privacy.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-[var(--ink-primary)] mt-1">
              {activeTab === 'whatWeDo' ? t.whatWeDo.title : activeTab === 'landscape' ? t.landscape.title : t.privacy.title}
            </h2>
          </div>

          {/* TAB BUTTONS */}
          <div className="flex bg-[var(--bg-surface)] p-1 rounded-lg border border-[var(--border-muted)] shadow-2xs w-full sm:w-auto self-stretch sm:self-auto flex-wrap">
            <button
              type="button"
              onClick={() => setActiveTab('whatWeDo')}
              className={`flex-1 sm:flex-none px-4 py-2 text-xs font-mono font-semibold rounded-md transition-all cursor-pointer flex items-center justify-center gap-2 ${
                activeTab === 'whatWeDo'
                  ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] shadow-xs'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-canvas)]'
              }`}
            >
              <Zap size={13} className={activeTab === 'whatWeDo' ? 'text-[var(--accent-gold)]' : ''} />
              <span>{t.tabs.whatWeDo}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('landscape')}
              className={`flex-1 sm:flex-none px-4 py-2 text-xs font-mono font-semibold rounded-md transition-all cursor-pointer flex items-center justify-center gap-2 ${
                activeTab === 'landscape'
                  ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] shadow-xs'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-canvas)]'
              }`}
            >
              <Building2 size={13} />
              <span>{t.tabs.landscape}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('privacy')}
              className={`flex-1 sm:flex-none px-4 py-2 text-xs font-mono font-semibold rounded-md transition-all cursor-pointer flex items-center justify-center gap-2 ${
                activeTab === 'privacy'
                  ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] shadow-xs'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-canvas)]'
              }`}
            >
              <Globe size={13} />
              <span>{t.tabs.privacy}</span>
            </button>
          </div>
        </div>

        {/* TAB 1: WHAT WE DO */}
        {activeTab === 'whatWeDo' && (
          <div className="space-y-10 animate-in fade-in duration-300">
            {/* SUBTITLE & VALUE PILLARS */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <p className="text-base sm:text-lg text-[var(--ink-primary)] font-light leading-relaxed">
                  {t.whatWeDo.subtitle}
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {t.whatWeDo.badges.map((b, idx) => (
                  <div key={idx} className="p-3.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-muted)] flex items-start gap-2.5 shadow-2xs">
                    <span className="w-2 h-2 rounded-full bg-[var(--accent-gold)] mt-1.5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-[var(--ink-primary)]">{b.label}</div>
                      <div className="text-[11px] text-[var(--ink-secondary)] leading-snug">{b.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 6 COMPREHENSIVE SERVICE & CAPABILITY CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {t.whatWeDo.services.map((svc) => {
                const Icon = svc.icon;
                return (
                  <div
                    key={svc.id}
                    className="p-6 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-muted)] hover:border-[var(--accent-taupe)]/60 transition-all duration-200 shadow-xs flex flex-col justify-between group"
                  >
                    <div>
                      {/* HEADER */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-muted)] flex items-center justify-center text-[var(--ink-primary)] group-hover:bg-[var(--ink-primary)] group-hover:text-[var(--bg-canvas)] transition-colors shrink-0 shadow-2xs">
                          <Icon size={20} />
                        </div>
                        <span className="text-[9.5px] uppercase tracking-wider text-[var(--accent-taupe)] font-mono font-medium text-right line-clamp-1">
                          {svc.domain}
                        </span>
                      </div>

                      {/* TITLE & DESCRIPTION */}
                      <h3 className="text-base font-semibold text-[var(--ink-primary)] mb-2.5 leading-snug">
                        {svc.title}
                      </h3>
                      <p className="text-xs text-[var(--ink-secondary)] leading-relaxed mb-5">
                        {svc.desc}
                      </p>

                      {/* DELIVERABLES LIST */}
                      <div className="space-y-2 mb-6 pt-4 border-t border-[var(--border-muted)]/60">
                        {svc.deliverables.map((item, dIdx) => (
                          <div key={dIdx} className="flex items-start gap-2 text-[11.5px] text-[var(--ink-primary)]/90 leading-tight">
                            <CheckCircle2 size={12} className="text-[var(--accent-gold)] mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* TAGS (CLEAN UNBOXED METADATA) */}
                    <div className="flex items-center flex-wrap gap-x-2 gap-y-1 pt-3 border-t border-[var(--border-muted)]/40 text-[11px] font-mono text-[var(--ink-secondary)]">
                      {svc.tags.map((tag, tIdx) => (
                        <React.Fragment key={tIdx}>
                          {tIdx > 0 && <span aria-hidden="true" className="opacity-40">·</span>}
                          <span>{tag}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ACTION CTA BANNER */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[var(--bg-surface)] via-[var(--bg-canvas)] to-[var(--bg-surface)] border border-[var(--border-muted)] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="text-base sm:text-lg font-medium text-[var(--ink-primary)]">
                  {t.whatWeDo.cta.title}
                </h4>
                <p className="text-xs text-[var(--ink-secondary)]">
                  {t.whatWeDo.cta.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="#contact"
                  className="px-5 py-2.5 rounded-xs bg-[var(--ink-primary)] text-[var(--bg-canvas)] text-xs font-mono font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center gap-2 shadow-xs"
                >
                  <span>{t.whatWeDo.cta.btnBook}</span>
                  <ArrowRight size={13} />
                </a>
                <a
                  href="#engine"
                  className="px-4 py-2.5 rounded-xs bg-[var(--bg-canvas)] text-[var(--ink-primary)] border border-[var(--border-muted)] hover:border-[var(--ink-primary)] text-xs font-mono font-medium uppercase tracking-wider transition-colors"
                >
                  {t.whatWeDo.cta.btnExplore}
                </a>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MALAYSIA'S ICONIC LANDSCAPE & TALLEST BUILDINGS */}
        {activeTab === 'landscape' && (
          <div className="space-y-8 sm:space-y-12 animate-in fade-in duration-300">
            {/* SUBTITLE */}
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm italic text-[var(--accent-taupe)] tracking-wide font-light">
                {t.landscape.subtitle}
              </p>
            </div>

            {/* 3 KL ICONS PHOTOGRAPHY & IMAGE CREDITS */}
            <KlLandmarks lang={lang} />

            {/* WORLD'S TALLEST BUILDINGS INTERACTIVE RANKING WIDGET (CTBUH DATA) */}
            <TallestBuildingsWidget lang={lang} />

            {/* BEYOND KL REGIONAL LANDMARKS */}
            <div className="bg-[var(--bg-surface)] p-5 sm:p-6 lg:p-8 rounded-xl border border-[var(--border-muted)] shadow-xs">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--ink-primary)] mb-4 pb-2 border-b border-[var(--border-muted)]">
                {t.landscape.beyondKl}
              </h3>
              <div className="overflow-x-auto -mx-2 sm:mx-0">
                <table className="w-full text-left border-collapse text-xs min-w-[500px]">
                  <thead>
                    <tr className="border-b border-[var(--border-muted)] text-[var(--ink-secondary)] uppercase tracking-wider text-[10px] font-mono">
                      <th className="py-3 px-3 sm:px-4 w-12 font-mono">#</th>
                      <th className="py-3 px-3 sm:px-4 font-semibold">{t.landscape.tableHeaders?.landmark || 'Landmark'}</th>
                      <th className="py-3 px-3 sm:px-4 w-44 sm:w-64 font-semibold">{t.landscape.tableHeaders?.state || 'State'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-muted)]/60 text-[var(--ink-secondary)]">
                    {t.landscape.beyondList.map((item, idx) => (
                      <tr key={idx} className="hover:bg-[var(--bg-canvas)]/80 transition-colors">
                        <td className="py-3.5 sm:py-4 px-3 sm:px-4 font-mono text-[var(--ink-secondary)]/70">{idx + 4}</td>
                        <td className="py-3.5 sm:py-4 px-3 sm:px-4 font-bold text-[var(--ink-primary)]">{item.name}</td>
                        <td className="py-3.5 sm:py-4 px-3 sm:px-4">{item.state}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DATA PRIVACY POLICY */}
        {activeTab === 'privacy' && t.privacy && (
          <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto bg-[var(--bg-surface)] p-6 sm:p-10 rounded-2xl border border-[var(--border-muted)] shadow-sm text-[var(--ink-primary)]">
            <div className="border-b border-[var(--border-muted)] pb-6">
              <div className="text-[10px] uppercase tracking-[0.22em] text-[var(--accent-taupe)] font-mono font-medium mb-2">
                {t.privacy.effectiveDate}
              </div>
              <h3 className="text-xl sm:text-2xl font-light tracking-tight text-[var(--ink-primary)]">
                {t.privacy.docTitle}
              </h3>
              <p className="text-xs text-[var(--ink-secondary)] mt-2 font-mono">
                {t.privacy.regInfo}
              </p>
            </div>

            <div className="space-y-6 text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
              <p className="text-[var(--ink-primary)] font-light">
                {t.privacy.introText}
              </p>

              <div className="p-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-muted)] text-[var(--ink-primary)] text-xs font-light">
                <strong className="font-semibold block mb-1 font-mono uppercase tracking-wider text-[10px] text-[var(--accent-taupe)]">{t.privacy.ackTitle}</strong>
                {t.privacy.ackText}
              </div>

              <div className="space-y-4 pt-2">
                <h4 className="text-sm font-bold text-[var(--ink-primary)] uppercase tracking-wider font-mono">
                  {t.privacy.sec1Title}
                </h4>
                <p>
                  {t.privacy.sec1Text}
                </p>
                <p className="font-semibold text-[var(--ink-primary)]">{t.privacy.sec1Sub}</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  {t.privacy.sec1List.map((item: string, idx: number) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
                <p className="italic font-medium text-[var(--ink-primary)]">
                  {t.privacy.sec1End}
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[var(--border-muted)]">
                <h4 className="text-sm font-bold text-[var(--ink-primary)] uppercase tracking-wider font-mono">
                  {t.privacy.sec2Title}
                </h4>
                <ul className="space-y-3">
                  {t.privacy.sec2Items.map((item: { label: string; text: string }, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono font-bold text-[var(--ink-primary)] shrink-0">• {item.label}</span>
                      <span>
                        {item.text.includes('owenlim@keystoneinsights.org') ? (
                          <>
                            {item.text.split('owenlim@keystoneinsights.org')[0]}
                            <a href="mailto:owenlim@keystoneinsights.org" className="underline hover:text-[var(--ink-primary)] font-mono">owenlim@keystoneinsights.org</a>
                            {item.text.split('owenlim@keystoneinsights.org')[1]}
                          </>
                        ) : item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 pt-2 border-t border-[var(--border-muted)]">
                <h4 className="text-sm font-bold text-[var(--ink-primary)] uppercase tracking-wider font-mono">
                  {t.privacy.sec3Title}
                </h4>
                <p>{t.privacy.sec3Intro}</p>
                <ul className="list-disc pl-5 space-y-2">
                  {t.privacy.sec3List.map((item: { title: string; desc: string }, idx: number) => (
                    <li key={idx}><strong>{item.title}</strong> {item.desc}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 pt-2 border-t border-[var(--border-muted)]">
                <h4 className="text-sm font-bold text-[var(--ink-primary)] uppercase tracking-wider font-mono">
                  {t.privacy.sec4Title}
                </h4>
                <p>
                  {t.privacy.sec4Text}
                </p>
                <div className="p-3.5 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-muted)] text-[var(--ink-primary)]">
                  <strong>{t.privacy.sec4BoxTitle}</strong>{' '}
                  {t.privacy.sec4BoxText.includes('owenlim@keystoneinsights.org') ? (
                    <>
                      {t.privacy.sec4BoxText.split('owenlim@keystoneinsights.org')[0]}
                      <a href="mailto:owenlim@keystoneinsights.org" className="underline font-mono">owenlim@keystoneinsights.org</a>
                      {t.privacy.sec4BoxText.split('owenlim@keystoneinsights.org')[1]}
                    </>
                  ) : t.privacy.sec4BoxText}
                </div>
              </div>

              <div className="space-y-4 pt-2 border-t border-[var(--border-muted)]">
                <h4 className="text-sm font-bold text-[var(--ink-primary)] uppercase tracking-wider font-mono">
                  {t.privacy.sec5Title}
                </h4>
                <p>{t.privacy.sec5Intro}</p>
                <ul className="space-y-1.5 font-mono text-xs bg-[var(--bg-canvas)] p-4 rounded-xl border border-[var(--border-muted)]">
                  <li><strong>Entity:</strong> {t.privacy.sec5List.entity}</li>
                  <li><strong>DPO & Whistleblowing:</strong> <a href="mailto:owenlim@keystoneinsights.org" className="underline">owenlim@keystoneinsights.org</a></li>
                  <li><strong>Alternate:</strong> <a href="mailto:ussagge@gmail.com" className="underline">ussagge@gmail.com</a></li>
                  <li><strong>AI Ambassador:</strong> <a href="mailto:kaito@keystoneinsights.org" className="underline">kaito@keystoneinsights.org</a></li>
                  <li><strong>Telephone:</strong> <a href="tel:+60166412585" className="underline">+60166412585</a></li>
                  <li><strong>Headquarters:</strong> {t.privacy.sec5List.hq}</li>
                </ul>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
