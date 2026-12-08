import React, { useState, useEffect } from 'react';
import {
  Play,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Users,
  DollarSign,
  Film,
  Crown,
  ShoppingBag,
  Copy,
  Check,
  Layers,
  Loader2,
  AlertCircle,
  Globe,
  Send,
  Heart,
  MessageCircle,
  Bookmark,
  Home,
  Clapperboard,
  User,
  ArrowLeft,
  X,
  Music2,
  CheckCheck,
  Volume2,
  VolumeX,
  PlusSquare,
  ShieldCheck,
  FileText,
  BadgeCheck,
  Search,
  Bell,
  SlidersHorizontal,
  ExternalLink,
  Clock,
  Youtube
} from 'lucide-react';

const LANGUAGES = [
  { code: 'pt-BR', label: 'Português (BR)', flag: '🇧🇷', dir: 'ltr' },
  { code: 'en', label: 'English', flag: '🇺🇸', dir: 'ltr' },
  { code: 'es', label: 'Español', flag: '🇪🇸', dir: 'ltr' },
  { code: 'zh', label: '中文 (简体)', flag: '🇨🇳', dir: 'ltr' },
  { code: 'hi', label: 'हिन्दी', flag: '🇮🇳', dir: 'ltr' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  { code: 'fr', label: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  { code: 'ja', label: '日本語', flag: '🇯🇵', dir: 'ltr' },
  { code: 'ko', label: '한국어', flag: '🇰🇷', dir: 'ltr' }
];

const TRANSLATIONS = {
  'pt-BR': {
    beta: 'Acesso Antecipado 2026',
    navHow: 'Arquitetura',
    navMonetization: 'Monetização',
    navLiveApp: 'Explorar Plataforma',
    navCta: 'Reservar @arroba',
    badge: 'Plataforma Unificada • Vídeo Curto, Longo & Comunidade',
    heroTitle1: 'A agilidade do feed.',
    heroTitle2: 'A profundidade do cinema.',
    heroSub:
      'O Voxa elimina a fragmentação de audiência. Publique fotos, Status laterais e Reels que convertem com um toque em vídeos 4K completos, clube de assinantes e loja integrada.',
    ctaPrimary: 'Solicitar Convite Fundador',
    ctaOpenApp: 'Abrir Demonstração Interativa',
    creatorsJoined: '1.420 criadores e estúdios na lista de verificação',
    demoCinemaActive: 'PLAYER 4K HDR • MODO ESTÚDIO',
    demoFeedActive: 'FEED HÍBRIDO • DESCOBERTA',
    demoClipTag: 'CORTE • 00:45',
    demoClipTitle: 'O microfone de R$ 200 que superou o equipamento de estúdio no teste cego',
    demoWatchFull: 'Assistir completo (14:20)',
    demoHint: 'Alterne entre o corte curto e o player 4K completo sem perder o ponto de reprodução.',
    demoResumed: 'Sincronizado em 04:18',
    demoStat1Label: 'Capítulos',
    demoStat1Val: '5 seções',
    demoStat2Label: 'Catálogo',
    demoStat2Val: '3 itens',
    demoStat3Label: 'Retenção Média',
    demoStat3Val: '78,4%',
    pillarsTitle: 'Projetado para criadores que levam o ofício a sério.',
    pillarsSub: 'Uma infraestrutura única que respeita o tempo da audiência e maximiza o valor de cada produção.',
    p1Title: 'Transição Nativa Corte → Completo',
    p1Desc: 'Cada corte curto publicado no feed ou Reels carrega o marcador exato do vídeo longo, abrindo o player 4K sem links externos.',
    p2Title: 'Status Lateral & Direct Contextual',
    p2Desc: 'Atualizações em tempo real organizadas em uma barra lateral dedicada, preservando a limpeza visual do feed principal.',
    p3Title: 'Economia Tripla Transparente',
    p3Desc: 'Combine receita de mídia (AdSense), recorrência no Clube de Membros (90% para o criador) e vitrine de produtos.',
    calcBadge: 'Projeção Financeira',
    calcTitle: 'Simulador de Receita Unificada',
    calcViewsLabel: 'Alcance mensal consolidado (Vídeos + Reels)',
    calcMembersLabel: 'Membros recorrentes no Clube (R$ 19,90/mês)',
    calcEstTitle: 'Faturamento Mensal Projetado',
    calcPerMonth: '/mês',
    calcRow1: 'Receita de Mídia & Views',
    calcRow2: 'Clube de Membros (90% líquido)',
    calcRow3: 'Vitrine & Afiliados',
    currency: 'R$',
    viewRate: 14,
    memberPrice: 19.9,
    shopRate: 8.5,
    waitBadge: 'Programa Fundadores • Lote 01',
    waitTitle: 'Garanta a propriedade do seu @usuário',
    waitSub: 'Criadores selecionados no Lote 01 operam com 0% de taxa administrativa no Clube e na Loja durante os primeiros 6 meses.',
    roleCreator: 'Criador / Estúdio',
    roleViewer: 'Espectador / Membro',
    emailLabel: 'E-mail profissional ou pessoal',
    emailPlaceholder: 'nome@dominio.com',
    handleLabel: '@usuário desejado',
    handlePlaceholder: '@seuperfil',
    submitBtn: 'Confirmar Reserva Prioritária',
    submittingBtn: 'Processando registro...',
    successTitle: 'Reserva confirmada com sucesso',
    successDesc: 'Seu registro foi protocolado na fila de verificação. Posição atual: #1.421.',
    copyBtn: 'Compartilhar convite',
    copiedBtn: 'Link copiado',
    anotherBtn: 'Novo registro',
    errorMsg: 'Falha na comunicação com o servidor. Tente novamente em instantes.',
    terms: 'Termos de Serviço',
    privacy: 'Privacidade & LGPD',
    footer: '© 2026 Voxa Social Inc. Todos os direitos reservados.'
  },
  en: {
    beta: 'Early Access 2026',
    navHow: 'Architecture',
    navMonetization: 'Monetization',
    navLiveApp: 'Explore Platform',
    navCta: 'Reserve @handle',
    badge: 'Unified Platform • Short-Form, Cinema 4K & Community',
    heroTitle1: 'The speed of a feed.',
    heroTitle2: 'The depth of cinema.',
    heroSub:
      'Voxa eliminates audience fragmentation. Publish photos, side-docked Status, and Reels that transition seamlessly into full 4K videos, paid memberships, and built-in commerce.',
    ctaPrimary: 'Request Founder Invite',
    ctaOpenApp: 'Launch Interactive Demo',
    creatorsJoined: '1,420 creators and studios on the verification waitlist',
    demoCinemaActive: '4K HDR PLAYER • STUDIO MODE',
    demoFeedActive: 'HYBRID FEED • DISCOVERY',
    demoClipTag: 'CLIP • 00:45',
    demoClipTitle: 'The $40 microphone that outperformed a studio setup in a blind test',
    demoWatchFull: 'Watch full video (14:20)',
    demoHint: 'Switch between the short clip and the full 4K player without losing playback timestamp.',
    demoResumed: 'Synced at 04:18',
    demoStat1Label: 'Chapters',
    demoStat1Val: '5 sections',
    demoStat2Label: 'Catalog',
    demoStat2Val: '3 items',
    demoStat3Label: 'Avg. Retention',
    demoStat3Val: '78.4%',
    pillarsTitle: 'Engineered for creators who take their craft seriously.',
    pillarsSub: 'A single infrastructure that respects audience attention and maximizes the value of every production.',
    p1Title: 'Native Clip → Full Video Funnel',
    p1Desc: 'Every short clip carries the exact timestamp of the long-form video, expanding into 4K playback without external links.',
    p2Title: 'Side Status Dock & Contextual Direct',
    p2Desc: 'Real-time updates organized in a dedicated sidebar, keeping the primary feed clean and focused.',
    p3Title: 'Transparent Triple Economy',
    p3Desc: 'Combine ad revenue, recurring Club memberships (90% creator share), and integrated product showcases.',
    calcBadge: 'Financial Projection',
    calcTitle: 'Unified Revenue Simulator',
    calcViewsLabel: 'Consolidated monthly reach (Videos + Reels)',
    calcMembersLabel: 'Recurring Club members ($5/mo)',
    calcEstTitle: 'Projected Monthly Revenue',
    calcPerMonth: '/mo',
    calcRow1: 'Media & Ad Revenue',
    calcRow2: 'Member Club (90% net)',
    calcRow3: 'Storefront & Affiliates',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: 'Founders Program • Batch 01',
    waitTitle: 'Claim ownership of your @handle',
    waitSub: 'Selected Batch 01 creators operate with 0% platform fees on Club memberships and Storefront sales for the first 6 months.',
    roleCreator: 'Creator / Studio',
    roleViewer: 'Viewer / Member',
    emailLabel: 'Work or personal email',
    emailPlaceholder: 'name@domain.com',
    handleLabel: 'Desired @handle',
    handlePlaceholder: '@yourhandle',
    submitBtn: 'Confirm Priority Reservation',
    submittingBtn: 'Processing registration...',
    successTitle: 'Reservation confirmed',
    successDesc: 'Your request has been logged in our verification queue. Current position: #1,421.',
    copyBtn: 'Share invite link',
    copiedBtn: 'Link copied',
    anotherBtn: 'New registration',
    errorMsg: 'Server communication failed. Please try again shortly.',
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    footer: '© 2026 Voxa Social Inc. All rights reserved.'
  },
  es: {
    beta: 'Acceso Anticipado 2026',
    navHow: 'Arquitectura',
    navMonetization: 'Monetización',
    navLiveApp: 'Explorar Plataforma',
    navCta: 'Reservar @usuario',
    badge: 'Plataforma Unificada • Cortos, Cine 4K y Comunidad',
    heroTitle1: 'La agilidad del feed.',
    heroTitle2: 'La profundidad del cine.',
    heroSub: 'Voxa elimina la fragmentación de audiencia. Publica fotos, Estados laterales y Reels que se convierten con un toque en videos 4K completos.',
    ctaPrimary: 'Solicitar Invitación Fundador',
    ctaOpenApp: 'Abrir Demostración Interactiva',
    creatorsJoined: '1.420 creadores y estudios en lista de verificación',
    demoCinemaActive: 'REPRODUCTOR 4K HDR • MODO ESTUDIO',
    demoFeedActive: 'FEED HÍBRIDO • DESCUBRIMIENTO',
    demoClipTag: 'CLIP • 00:45',
    demoClipTitle: 'El micrófono de $40 que superó al equipo de estudio en prueba ciega',
    demoWatchFull: 'Ver completo (14:20)',
    demoHint: 'Alterna entre el clip corto y el reproductor 4K completo sin perder el minuto exacto.',
    demoResumed: 'Sincronizado en 04:18',
    demoStat1Label: 'Capítulos',
    demoStat1Val: '5 secciones',
    demoStat2Label: 'Catálogo',
    demoStat2Val: '3 artículos',
    demoStat3Label: 'Retención Media',
    demoStat3Val: '78,4%',
    pillarsTitle: 'Diseñado para creadores que toman su oficio en serio.',
    pillarsSub: 'Una infraestructura única que respeta el tiempo de la audiencia.',
    p1Title: 'Transición Nativa Clip → Completo',
    p1Desc: 'Cada clip corto abre el video largo en el segundo exacto sin enlaces externos.',
    p2Title: 'Estados Laterales y Direct Contextual',
    p2Desc: 'Actualizaciones en tiempo real en una barra lateral dedicada.',
    p3Title: 'Economía Triple Transparente',
    p3Desc: 'Combina ingresos publicitarios, membresías (90% creador) y tienda integrada.',
    calcBadge: 'Proyección Financiera',
    calcTitle: 'Simulador de Ingresos Unificados',
    calcViewsLabel: 'Alcance mensual consolidado',
    calcMembersLabel: 'Miembros recurrentes ($5/mes)',
    calcEstTitle: 'Facturación Mensual Proyectada',
    calcPerMonth: '/mes',
    calcRow1: 'Ingresos por Vistas',
    calcRow2: 'Club de Miembros (90% neto)',
    calcRow3: 'Tienda y Afiliados',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: 'Programa Fundadores • Lote 01',
    waitTitle: 'Asegura la propiedad de tu @usuario',
    waitSub: 'Los creadores del Lote 01 operan con 0% de comisión durante los primeros 6 meses.',
    roleCreator: 'Creador / Estudio',
    roleViewer: 'Espectador / Miembro',
    emailLabel: 'Correo electrónico',
    emailPlaceholder: 'nombre@dominio.com',
    handleLabel: '@usuario deseado',
    handlePlaceholder: '@tuperfil',
    submitBtn: 'Confirmar Reserva Prioritaria',
    submittingBtn: 'Procesando registro...',
    successTitle: 'Reserva confirmada',
    successDesc: 'Tu registro fue procesado. Posición actual: #1.421.',
    copyBtn: 'Compartir invitación',
    copiedBtn: 'Enlace copiado',
    anotherBtn: 'Nuevo registro',
    errorMsg: 'Error de comunicación. Inténtalo de nuevo.',
    terms: 'Términos de Servicio',
    privacy: 'Privacidad',
    footer: '© 2026 Voxa Social Inc. Todos los derechos reservados.'
  },
  zh: {
    beta: '2026 抢先体验版',
    navHow: '产品架构',
    navMonetization: '商业变现',
    navLiveApp: '体验交互平台',
    navCta: '预留 @用户名',
    badge: '一体化内容平台 • 短视频、4K 长片与创作者社区',
    heroTitle1: '信息流的敏捷体验，',
    heroTitle2: '电影级的深度沉浸。',
    heroSub: 'Voxa 彻底解决受众割裂问题。发布图文、侧边动态与短视频，一键无缝衔接 4K 完整正片、会员订阅与内置商店。',
    ctaPrimary: '申请创始创作者邀请',
    ctaOpenApp: '启动交互演示',
    creatorsJoined: '已有 1,420 位创作者与工作室加入认证名单',
    demoCinemaActive: '4K HDR 播放器 • 工作室模式',
    demoFeedActive: '混合信息流 • 发现模式',
    demoClipTag: '精选片段 • 00:45',
    demoClipTitle: '这款仅售 40 美元的麦克风在盲测中击败了专业录音棚设备',
    demoWatchFull: '观看完整版 (14:20)',
    demoHint: '在短视频片段与 4K 完整播放器之间自由切换，精准同步播放进度。',
    demoResumed: '已同步至 04:18',
    demoStat1Label: '内容章节',
    demoStat1Val: '5 个部分',
    demoStat2Label: '关联商品',
    demoStat2Val: '3 件商品',
    demoStat3Label: '平均留存率',
    demoStat3Val: '78.4%',
    pillarsTitle: '专为严谨对待创作的内容团队打造。',
    pillarsSub: '统一的技术架构，尊重观众时间并最大化每部作品的商业价值。',
    p1Title: '原生片段 → 完整正片漏斗',
    p1Desc: '每条短视频均内置时间轴锚点，无需外部跳转即可在当前秒数展开 4K 正片。',
    p2Title: '侧边动态栏与上下文私信',
    p2Desc: '实时动态集中展示于左侧边栏，保持主信息流清爽专注。',
    p3Title: '透明的三重创作者经济',
    p3Desc: '整合广告分成、会员俱乐部（创作者享有 90% 净收益）与商品橱窗。',
    calcBadge: '财务收益预测',
    calcTitle: '一体化收益模拟器',
    calcViewsLabel: '月度综合播放量',
    calcMembersLabel: '俱乐部付费会员数（$5/月）',
    calcEstTitle: '预计月度总收入',
    calcPerMonth: '/月',
    calcRow1: '媒体广告收益',
    calcRow2: '会员俱乐部（90% 净收益）',
    calcRow3: '商店与联盟分销',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: '创始计划 • 第一批',
    waitTitle: '锁定您的专属 @用户名所有权',
    waitSub: '首批入选创作者在前 6 个月享受会员订阅与商店 0% 平台手续费。',
    roleCreator: '创作者 / 工作室',
    roleViewer: '观众 / 会员',
    emailLabel: '电子邮箱地址',
    emailPlaceholder: 'name@domain.com',
    handleLabel: '期望的 @用户名',
    handlePlaceholder: '@yourhandle',
    submitBtn: '确认优先预留',
    submittingBtn: '正在提交申请...',
    successTitle: '预留已确认',
    successDesc: '您的申请已进入审核队列，当前排位：#1,421。',
    copyBtn: '分享邀请链接',
    copiedBtn: '链接已复制',
    anotherBtn: '继续注册',
    errorMsg: '服务器连接失败，请稍后重试。',
    terms: '服务条款',
    privacy: '隐私政策',
    footer: '© 2026 Voxa Social Inc. 保留所有权利。'
  },
  hi: {
    beta: 'अर्ली एक्सेस 2026',
    navHow: 'आर्किटेक्चर',
    navMonetization: 'मोनेटाइजेशन',
    navLiveApp: 'प्लेटफ़ॉर्म देखें',
    navCta: '@हैंडल बुक करें',
    badge: 'एकीकृत प्लेटफ़ॉर्म • शॉर्ट-फ़ॉर्म, सिनेमा 4K और कम्युनिटी',
    heroTitle1: 'फ़ीड की तेज़ी।',
    heroTitle2: 'सिनेमा की गहराई।',
    heroSub: 'Voxa दर्शकों के बिखराव को समाप्त करता है। फ़ोटो, साइड स्टेटस और रील्स प्रकाशित करें जो एक टैप में पूर्ण 4K वीडियो में बदल जाते हैं।',
    ctaPrimary: 'फ़ाउंडर आमंत्रण मांगें',
    ctaOpenApp: 'इंटरैक्टिव डेमो खोलें',
    creatorsJoined: '1,420 क्रिएटर्स और स्टूडियो सत्यापन सूची में हैं',
    demoCinemaActive: '4K HDR प्लेयर • स्टूडियो मोड',
    demoFeedActive: 'हाइब्रिड फ़ीड • डिस्कवरी',
    demoClipTag: 'क्लिप • 00:45',
    demoClipTitle: '$40 का माइक्रोफ़ोन जिसने ब्लाइंड टेस्ट में स्टूडियो सेटअप को पीछे छोड़ दिया',
    demoWatchFull: 'पूरा वीडियो देखें (14:20)',
    demoHint: 'बिना समय गंवाए शॉर्ट क्लिप और पूर्ण 4K प्लेयर के बीच स्विच करें।',
    demoResumed: '04:18 पर सिंक किया गया',
    demoStat1Label: 'अध्याय',
    demoStat1Val: '5 भाग',
    demoStat2Label: 'कैटलॉग',
    demoStat2Val: '3 आइटम',
    demoStat3Label: 'औसत रिटेंशन',
    demoStat3Val: '78.4%',
    pillarsTitle: 'उन क्रिएटर्स के लिए निर्मित जो अपनी कला को गंभीरता से लेते हैं।',
    pillarsSub: 'एक एकल बुनियादी ढांचा जो दर्शकों के समय का सम्मान करता है।',
    p1Title: 'नेटिव क्लिप → फुल वीडियो फ़नल',
    p1Desc: 'हर शॉर्ट क्लिप बिना बाहरी लिंक के सीधे 4K प्लेबैक में खुलती है।',
    p2Title: 'साइड स्टेटस डॉक और डायरेक्ट चैट',
    p2Desc: 'मुख्य फ़ीड को साफ रखते हुए समर्पित साइडबार में लाइव अपडेट देखें।',
    p3Title: 'पारदर्शी ट्रिपल इकोनॉमी',
    p3Desc: 'विज्ञापन आय, क्लब सदस्यता (90% क्रिएटर हिस्सा) और उत्पाद शोकेस।',
    calcBadge: 'वित्तीय अनुमान',
    calcTitle: 'एकीकृत राजस्व सिम्युलेटर',
    calcViewsLabel: 'मासिक पहुंच',
    calcMembersLabel: 'क्लब सदस्य ($5/माह)',
    calcEstTitle: 'अनुमानित मासिक राजस्व',
    calcPerMonth: '/माह',
    calcRow1: 'मीडिया और विज्ञापन आय',
    calcRow2: 'मेंबर क्लब (90% शुद्ध)',
    calcRow3: 'स्टोरफ्रंट और एफिलिएट्स',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: 'फ़ाउंडर्स प्रोग्राम • बैच 01',
    waitTitle: 'अपने @हैंडल का स्वामित्व सुरक्षित करें',
    waitSub: 'चयनित बैच 01 क्रिएटर्स पहले 6 महीनों तक 0% प्लेटफ़ॉर्म शुल्क पर काम करते हैं।',
    roleCreator: 'क्रिएटर / स्टूडियो',
    roleViewer: 'दर्शक / सदस्य',
    emailLabel: 'ईमेल पता',
    emailPlaceholder: 'name@domain.com',
    handleLabel: 'वांछित @हैंडल',
    handlePlaceholder: '@yourhandle',
    submitBtn: 'प्राथमिकता आरक्षण की पुष्टि करें',
    submittingBtn: 'पंजीकरण हो रहा है...',
    successTitle: 'आरक्षण की पुष्टि हो गई है',
    successDesc: 'आपका अनुरोध दर्ज कर लिया गया है। वर्तमान स्थिति: #1,421।',
    copyBtn: 'आमंत्रण लिंक साझा करें',
    copiedBtn: 'लिंक कॉपी हो गया',
    anotherBtn: 'नया पंजीकरण',
    errorMsg: 'सर्वर से संपर्क विफल रहा। पुनः प्रयास करें।',
    terms: 'सेवा की शर्तें',
    privacy: 'गोपनीयता नीति',
    footer: '© 2026 Voxa Social Inc. सर्वाधिकार सुरक्षित।'
  },
  ar: {
    beta: 'وصول مبكر 2026',
    navHow: 'البنية التقنية',
    navMonetization: 'تحقيق الدخل',
    navLiveApp: 'استكشف المنصة',
    navCta: 'احجز معرفك @',
    badge: 'منصة موحدة • مقاطع قصيرة، سينما 4K ومجتمع',
    heroTitle1: 'سرعة التصفح الاجتماعي،',
    heroTitle2: 'وعمق السينما.',
    heroSub: 'يقضي Voxa على تشتت الجمهور. انشر الصور والحالات الجانبية والريلز التي تتحول بلمسة واحدة إلى فيديوهات 4K كاملة.',
    ctaPrimary: 'اطلب دعوة المؤسسين',
    ctaOpenApp: 'افتح العرض التفاعلي',
    creatorsJoined: '1,420 صانع محتوى واستوديو في قائمة التحقق',
    demoCinemaActive: 'مشغل 4K HDR • وضع الاستوديو',
    demoFeedActive: 'خلاصة هجينة • وضع الاكتشاف',
    demoClipTag: 'مقطع • 00:45',
    demoClipTitle: 'ميكروفون بسعر 40 دولاراً تفوق على تجهيزات الاستوديو في اختبار أعمى',
    demoWatchFull: 'شاهد الفيديو كاملاً (14:20)',
    demoHint: 'انتقل بين المقطع القصير ومشغل 4K الكامل دون فقدان لحظة التشغيل.',
    demoResumed: 'متزامن عند 04:18',
    demoStat1Label: 'الفصول',
    demoStat1Val: '5 أقسام',
    demoStat2Label: 'الكتالوج',
    demoStat2Val: '3 منتجات',
    demoStat3Label: 'متوسط الاحتفاظ',
    demoStat3Val: '78.4%',
    pillarsTitle: 'مصمم لصناع المحتوى الذين يأخذون حرفتهم بجدية.',
    pillarsSub: 'بنية تحتية واحدة تحترم وقت الجمهور وتعظم قيمة كل إنتاج.',
    p1Title: 'مسار مباشر من المقطع إلى الفيديو الكامل',
    p1Desc: 'يحمل كل مقطع قصير التوقيت الدقيق للفيديو الطويل ويفتحه بجودة 4K دون روابط خارجية.',
    p2Title: 'حالات جانبية ورسائل مباشرة مدمجة',
    p2Desc: 'تحديثات فورية في شريط جانبي مخصص يحافظ على نظافة الخلاصة الرئيسية.',
    p3Title: 'اقتصاد ثلاثي شفاف',
    p3Desc: 'اجمع بين عوائد الإعلانات واشتراكات النادي (90% لصانع المحتوى) والمتجر المدمج.',
    calcBadge: 'التوقعات المالية',
    calcTitle: 'محاكي الإيرادات الموحدة',
    calcViewsLabel: 'الوصول الشهري الموحد',
    calcMembersLabel: 'أعضاء النادي المتكررون ($5/شهرياً)',
    calcEstTitle: 'الإيرادات الشهرية المتوقعة',
    calcPerMonth: '/شهرياً',
    calcRow1: 'عوائد الوسائط والإعلانات',
    calcRow2: 'نادي الأعضاء (90% صافي)',
    calcRow3: 'المتجر والتسويق بالعمولة',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: 'برنامج المؤسسين • الدفعة 01',
    waitTitle: 'احجز ملكية معرفك @ الخاص',
    waitSub: 'يعمل المبدعون المختارون في الدفعة 01 بدون أي عمولة منصة لمدة 6 أشهر.',
    roleCreator: 'صانع محتوى / استوديو',
    roleViewer: 'مشاهد / عضو',
    emailLabel: 'البريد الإلكتروني',
    emailPlaceholder: 'name@domain.com',
    handleLabel: 'المعرف @ المطلوب',
    handlePlaceholder: '@yourhandle',
    submitBtn: 'تأكيد الحجز ذو الأولوية',
    submittingBtn: 'جاري معالجة التسجيل...',
    successTitle: 'تم تأكيد الحجز بنجاح',
    successDesc: 'تم تسجيل طلبك في قائمة التحقق. الترتيب الحالي: #1,421.',
    copyBtn: 'مشاركة رابط الدعوة',
    copiedBtn: 'تم نسخ الرابط',
    anotherBtn: 'تسجيل جديد',
    errorMsg: 'فشل الاتصال بالخادم. يرجى المحاولة مرة أخرى.',
    terms: 'شروط الخدمة',
    privacy: 'سياسة الخصوصية',
    footer: '© 2026 Voxa Social Inc. جميع الحقوق محفوظة.'
  },
  fr: {
    beta: 'Accès Anticipé 2026',
    navHow: 'Architecture',
    navMonetization: 'Monétisation',
    navLiveApp: 'Explorer la Plateforme',
    navCta: 'Réserver @pseudo',
    badge: 'Plateforme Unifiée • Format Court, Cinéma 4K & Communauté',
    heroTitle1: 'La rapidité du fil.',
    heroTitle2: 'La profondeur du cinéma.',
    heroSub: 'Voxa élimine la fragmentation d’audience. Publiez photos, Statuts latéraux et Reels qui basculent en un clic vers des vidéos 4K complètes.',
    ctaPrimary: 'Demander une Invitation Fondateur',
    ctaOpenApp: 'Lancer la Démo Interactive',
    creatorsJoined: '1 420 créateurs et studios en file de vérification',
    demoCinemaActive: 'LECTEUR 4K HDR • MODE STUDIO',
    demoFeedActive: 'FIL HYBRIDE • DÉCOUVERTE',
    demoClipTag: 'EXTRAIT • 00:45',
    demoClipTitle: 'Le micro à 40 € qui a surpassé un équipement de studio lors d’un test à l’aveugle',
    demoWatchFull: 'Voir l’intégralité (14:20)',
    demoHint: 'Basculez entre l’extrait court et le lecteur 4K complet sans perdre le repère temporel.',
    demoResumed: 'Synchronisé à 04:18',
    demoStat1Label: 'Chapitres',
    demoStat1Val: '5 sections',
    demoStat2Label: 'Catalogue',
    demoStat2Val: '3 articles',
    demoStat3Label: 'Rétention Moy.',
    demoStat3Val: '78,4 %',
    pillarsTitle: 'Conçu pour les créateurs qui prennent leur métier au sérieux.',
    pillarsSub: 'Une infrastructure unique qui respecte le temps de l’audience.',
    p1Title: 'Tunnel Natif Extrait → Vidéo Complète',
    p1Desc: 'Chaque extrait court ouvre le lecteur 4K à la seconde exacte sans lien externe.',
    p2Title: 'Statuts Latéraux & Direct Contextuel',
    p2Desc: 'Mises à jour en temps réel dans une barre latérale dédiée.',
    p3Title: 'Triple Économie Transparente',
    p3Desc: 'Combinez revenus publicitaires, abonnements Club (90 % créateur) et boutique intégrée.',
    calcBadge: 'Projection Financière',
    calcTitle: 'Simulateur de Revenus Unifiés',
    calcViewsLabel: 'Portée mensuelle consolidée',
    calcMembersLabel: 'Membres récurrents du Club (5 €/mois)',
    calcEstTitle: 'Chiffre d’Affaires Mensuel Projeté',
    calcPerMonth: '/mois',
    calcRow1: 'Revenus Médias & Vues',
    calcRow2: 'Club Membres (90 % net)',
    calcRow3: 'Boutique & Affiliation',
    currency: '€',
    viewRate: 4.2,
    memberPrice: 5,
    shopRate: 2.6,
    waitBadge: 'Programme Fondateurs • Lot 01',
    waitTitle: 'Garantissez la propriété de votre @pseudo',
    waitSub: 'Les créateurs du Lot 01 bénéficient de 0 % de frais de plateforme pendant 6 mois.',
    roleCreator: 'Créateur / Studio',
    roleViewer: 'Spectateur / Membre',
    emailLabel: 'E-mail professionnel ou personnel',
    emailPlaceholder: 'nom@domaine.com',
    handleLabel: '@pseudo souhaité',
    handlePlaceholder: '@votreprofil',
    submitBtn: 'Confirmer la Réservation Prioritaire',
    submittingBtn: 'Traitement en cours...',
    successTitle: 'Réservation confirmée',
    successDesc: 'Votre demande est enregistrée. Position actuelle : #1 421.',
    copyBtn: 'Partager l’invitation',
    copiedBtn: 'Lien copié',
    anotherBtn: 'Nouvel enregistrement',
    errorMsg: 'Échec de communication avec le serveur. Réessayez.',
    terms: 'Conditions de Service',
    privacy: 'Confidentialité',
    footer: '© 2026 Voxa Social Inc. Tous droits réservés.'
  },
  de: {
    beta: 'Frühzugang 2026',
    navHow: 'Architektur',
    navMonetization: 'Monetarisierung',
    navLiveApp: 'Plattform erkunden',
    navCta: '@Name sichern',
    badge: 'Einheitliche Plattform • Kurzvideo, 4K-Kino & Community',
    heroTitle1: 'Die Schnelligkeit eines Feeds.',
    heroTitle2: 'Die Tiefe des Kinos.',
    heroSub: 'Voxa beendet die Fragmentierung Ihrer Zielgruppe. Veröffentlichen Sie Fotos, Seiten-Status und Reels mit direktem Übergang zu 4K-Langvideos.',
    ctaPrimary: 'Gründer-Einladung anfordern',
    ctaOpenApp: 'Interaktive Demo starten',
    creatorsJoined: '1.420 Creator und Studios auf der Verifizierungsliste',
    demoCinemaActive: '4K HDR PLAYER • STUDIO-MODUS',
    demoFeedActive: 'HYBRID-FEED • ENTDECKUNG',
    demoClipTag: 'CLIP • 00:45',
    demoClipTitle: 'Das 40-€-Mikrofon, das im Blindtest ein Studio-Setup geschlagen hat',
    demoWatchFull: 'Komplettes Video ansehen (14:20)',
    demoHint: 'Wechseln Sie nahtlos zwischen Kurzclip und vollständigem 4K-Player.',
    demoResumed: 'Synchronisiert bei 04:18',
    demoStat1Label: 'Kapitel',
    demoStat1Val: '5 Abschnitte',
    demoStat2Label: 'Katalog',
    demoStat2Val: '3 Artikel',
    demoStat3Label: 'Ø Bindung',
    demoStat3Val: '78,4 %',
    pillarsTitle: 'Entwickelt für Creator, die ihr Handwerk ernst nehmen.',
    pillarsSub: 'Eine einheitliche Infrastruktur, die die Zeit des Publikums respektiert.',
    p1Title: 'Nativer Clip → Vollvideo-Übergang',
    p1Desc: 'Jeder Kurzclip öffnet das 4K-Hauptvideo exakt an der richtigen Stelle ohne externe Links.',
    p2Title: 'Seiten-Status & Kontext-Direct',
    p2Desc: 'Echtzeit-Updates in einer eigenen Seitenleiste für einen aufgeräumten Hauptfeed.',
    p3Title: 'Transparente Dreifach-Ökonomie',
    p3Desc: 'Werbeeinnahmen, Club-Mitgliedschaften (90 % Creator-Anteil) und integrierter Shop.',
    calcBadge: 'Finanzprojektion',
    calcTitle: 'Einheitlicher Umsatz-Simulator',
    calcViewsLabel: 'Konsolidierte monatliche Reichweite',
    calcMembersLabel: 'Wiederkehrende Club-Mitglieder (5 €/Monat)',
    calcEstTitle: 'Projizierter Monatsumsatz',
    calcPerMonth: '/Monat',
    calcRow1: 'Medien- & Werbeeinnahmen',
    calcRow2: 'Mitglieder-Club (90 % netto)',
    calcRow3: 'Shop & Affiliates',
    currency: '€',
    viewRate: 4.2,
    memberPrice: 5,
    shopRate: 2.6,
    waitBadge: 'Gründerprogramm • Charge 01',
    waitTitle: 'Sichern Sie sich das Eigentum an Ihrem @Namen',
    waitSub: 'Ausgewählte Creator der Charge 01 zahlen in den ersten 6 Monaten 0 % Plattformgebühren.',
    roleCreator: 'Creator / Studio',
    roleViewer: 'Zuschauer / Mitglied',
    emailLabel: 'Geschäftliche oder private E-Mail',
    emailPlaceholder: 'name@domain.de',
    handleLabel: 'Gewünschter @Name',
    handlePlaceholder: '@ihrprofil',
    submitBtn: 'Prioritätsreservierung bestätigen',
    submittingBtn: 'Registrierung wird verarbeitet...',
    successTitle: 'Reservierung bestätigt',
    successDesc: 'Ihre Anfrage wurde protokolliert. Aktuelle Position: #1.421.',
    copyBtn: 'Einladungslink teilen',
    copiedBtn: 'Link kopiert',
    anotherBtn: 'Neue Registrierung',
    errorMsg: 'Serververbindung fehlgeschlagen. Bitte erneut versuchen.',
    terms: 'Nutzungsbedingungen',
    privacy: 'Datenschutz',
    footer: '© 2026 Voxa Social Inc. Alle Rechte vorbehalten.'
  },
  ja: {
    beta: '2026 アーリーアクセス',
    navHow: 'アーキテクチャ',
    navMonetization: '収益化モデル',
    navLiveApp: 'プラットフォーム体験',
    navCta: '@IDを予約',
    badge: '統合型プラットフォーム • ショート動画・4Kシネマ・コミュニティ',
    heroTitle1: 'フィードの軽快さ。',
    heroTitle2: '映画のような深み。',
    heroSub: 'Voxaは視聴者の分断を解消します。写真・サイドステータス・リールからワンタップで4K本編動画やメンバーシップへシームレスに接続します。',
    ctaPrimary: 'ファウンダー招待をリクエスト',
    ctaOpenApp: 'インタラクティブデモを開く',
    creatorsJoined: '1,420名のクリエイターとスタジオが認証待機中',
    demoCinemaActive: '4K HDR プレイヤー • スタジオモード',
    demoFeedActive: 'ハイブリッドフィード • ディスカバリー',
    demoClipTag: 'クリップ • 00:45',
    demoClipTitle: 'ブラインドテストでスタジオ機材を上回った40ドルのマイク',
    demoWatchFull: '本編を視聴する (14:20)',
    demoHint: '再生位置を失うことなくショートクリップと4Kフルプレイヤーを切り替えられます。',
    demoResumed: '04:18 に同期済み',
    demoStat1Label: 'チャプター',
    demoStat1Val: '5セクション',
    demoStat2Label: 'カタログ',
    demoStat2Val: '3アイテム',
    demoStat3Label: '平均視聴維持率',
    demoStat3Val: '78.4%',
    pillarsTitle: '創作に真摯に向き合うクリエイターのために設計。',
    pillarsSub: '視聴者の時間を尊重し、すべての作品の価値を最大化する単一インフラ。',
    p1Title: 'ネイティブ クリップ → 本編導線',
    p1Desc: 'すべてのショート動画に本編のタイムスタンプが組み込まれており、外部リンクなしで4K再生へ移行します。',
    p2Title: 'サイドステータス & コンテキストDM',
    p2Desc: 'リアルタイム更新を専用サイドバーに整理し、メインフィードの視認性を保ちます。',
    p3Title: '透明性の高い3つの収益エコノミー',
    p3Desc: '広告収益、メンバーシップ（クリエイター還元率90%）、内蔵ショップを統合。',
    calcBadge: '収益シミュレーション',
    calcTitle: '統合収益シミュレーター',
    calcViewsLabel: '月間統合リーチ数',
    calcMembersLabel: '継続クラブ会員数（月額 $5）',
    calcEstTitle: '推定月間売上',
    calcPerMonth: '/月',
    calcRow1: 'メディア・広告収益',
    calcRow2: 'メンバークラブ（90%還元）',
    calcRow3: 'ストア・アフィリエイト',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: 'ファウンダープログラム • 第1期',
    waitTitle: '希望の @ID の所有権を確保する',
    waitSub: '第1期に選出されたクリエイターは最初の6ヶ月間、手数料0%で運営できます。',
    roleCreator: 'クリエイター / スタジオ',
    roleViewer: '視聴者 / メンバー',
    emailLabel: 'メールアドレス',
    emailPlaceholder: 'name@domain.com',
    handleLabel: '希望の @ID',
    handlePlaceholder: '@yourhandle',
    submitBtn: '優先予約を確定する',
    submittingBtn: '登録処理中...',
    successTitle: '予約が確定しました',
    successDesc: '認証キューに登録されました。現在の順位: #1,421。',
    copyBtn: '招待リンクを共有',
    copiedBtn: 'コピー完了',
    anotherBtn: '新規登録',
    errorMsg: 'サーバー通信に失敗しました。再試行してください。',
    terms: '利用規約',
    privacy: 'プライバシーポリシー',
    footer: '© 2026 Voxa Social Inc. All rights reserved.'
  },
  ko: {
    beta: '2026 얼리 액세스',
    navHow: '아키텍처',
    navMonetization: '수익화',
    navLiveApp: '플랫폼 둘러보기',
    navCta: '@핸들 예약',
    badge: '통합 플랫폼 • 숏폼, 4K 시네마 & 커뮤니티',
    heroTitle1: '피드의 민첩함.',
    heroTitle2: '영화 같은 깊이.',
    heroSub: 'Voxa는 오디언스 분산을 해결합니다. 사진, 사이드 상태 업데이트, 릴스를 게시하고 원탭으로 4K 전체 영상과 멤버십으로 연결하세요.',
    ctaPrimary: '파운더 초대 요청',
    ctaOpenApp: '인터랙티브 데모 실행',
    creatorsJoined: '1,420명의 크리에이터 및 스튜디오가 검증 대기 중',
    demoCinemaActive: '4K HDR 플레이어 • 스튜디오 모드',
    demoFeedActive: '하이브리드 피드 • 디스커버리',
    demoClipTag: '클립 • 00:45',
    demoClipTitle: '블라인드 테스트에서 스튜디오 장비를 능가한 40달러 마이크',
    demoWatchFull: '전체 영상 시청 (14:20)',
    demoHint: '재생 시점을 놓치지 않고 숏클립과 4K 전체 플레이어 간에 즉시 전환하세요.',
    demoResumed: '04:18 지점 동기화됨',
    demoStat1Label: '챕터',
    demoStat1Val: '5개 섹션',
    demoStat2Label: '카탈로그',
    demoStat2Val: '3개 상품',
    demoStat3Label: '평균 유지율',
    demoStat3Val: '78.4%',
    pillarsTitle: '창작의 본질에 집중하는 크리에이터를 위해 설계되었습니다.',
    pillarsSub: '시청자의 시간을 존중하고 모든 프로덕션의 가치를 극대화하는 단일 인프라.',
    p1Title: '네이티브 클립 → 풀영상 전환',
    p1Desc: '모든 숏클립에 롱폼 영상의 정확한 타임스탬프가 포함되어 외부 링크 없이 4K로 재생됩니다.',
    p2Title: '사이드 상태 바 & 컨텍스트 다이렉트',
    p2Desc: '실시간 업데이트를 전용 사이드바에 배치하여 메인 피드의 시각적 완성도를 유지합니다.',
    p3Title: '투명한 3중 수익 경제',
    p3Desc: '광고 수익, 정기 클럽 멤버십(크리에이터 90% 정산), 통합 스토어를 결합하세요.',
    calcBadge: '재무 시뮬레이션',
    calcTitle: '통합 수익 시뮬레이터',
    calcViewsLabel: '월간 통합 도달 수',
    calcMembersLabel: '정기 클럽 회원 수 ($5/월)',
    calcEstTitle: '예상 월간 매출',
    calcPerMonth: '/월',
    calcRow1: '미디어 및 광고 수익',
    calcRow2: '멤버 클럽 (90% 순수익)',
    calcRow3: '스토어 및 제휴 수익',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: '파운더 프로그램 • 배치 01',
    waitTitle: '나만의 @핸들 소유권을 확보하세요',
    waitSub: '배치 01 선정 크리에이터는 첫 6개월간 플랫폼 수수료 0%로 운영됩니다.',
    roleCreator: '크리에이터 / 스튜디오',
    roleViewer: '시청자 / 멤버',
    emailLabel: '이메일 주소',
    emailPlaceholder: 'name@domain.com',
    handleLabel: '희망 @핸들',
    handlePlaceholder: '@yourhandle',
    submitBtn: '우선 예약 확정하기',
    submittingBtn: '등록 처리 중...',
    successTitle: '예약이 확정되었습니다',
    successDesc: '검증 대기열에 등록되었습니다. 현재 순번: #1,421.',
    copyBtn: '초대 링크 공유',
    copiedBtn: '링크 복사됨',
    anotherBtn: '새로 등록하기',
    errorMsg: '서버 통신에 실패했습니다. 다시 시도해 주세요.',
    terms: '서비스 약관',
    privacy: '개인정보 처리방침',
    footer: '© 2026 Voxa Social Inc. All rights reserved.'
  }
};

const DEMO_VIDEO_URL =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';

// Extrai o ID de links do YouTube (watch, shorts, youtu.be, embed)
function extractYouTubeId(url) {
  if (!url) return null;
  const regExp =
    /(?:youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.trim().match(regExp);
  return match ? match[1] : null;
}

const INITIAL_STORIES = [
  {
    id: 's1',
    user: 'lucasrocha.tech',
    name: 'Lucas Rocha',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80',
    time: '12 min',
    isLive: true,
    caption: 'Calibrando os pré-amplificadores antes da estreia do comparativo em 4K HDR.'
  },
  {
    id: 's2',
    user: 'camila.films',
    name: 'Camila Martins',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80',
    time: '1 h',
    isLive: false,
    caption: 'Color grading finalizado em DaVinci Resolve — episódio completo hoje às 20h.'
  },
  {
    id: 's3',
    user: 'voxa.oficial',
    name: 'Voxa Engineering',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    time: '3 h',
    isLive: false,
    caption: 'Nova arquitetura de Status lateral liberada para criadores verificados.'
  },
  {
    id: 's4',
    user: 'rafa.design',
    name: 'Rafael Costa',
    verified: false,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80',
    time: '5 h',
    isLive: false,
    caption: 'Atualização do nosso Design System disponível na vitrine do canal.'
  }
];

const INITIAL_REELS = [
  {
    id: 'r1',
    user: '@lucasrocha.tech',
    displayName: 'Lucas Rocha',
    verified: true,
    category: 'Engenharia de Áudio',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    youtubeId: null,
    title: 'O microfone de R$ 200 que superou o modelo de estúdio de R$ 2.500 no teste cego de espectro.',
    audio: 'Áudio Master 24-bit • lucasrocha.tech',
    likes: 24800,
    comments: '642',
    fullVideoTitle: 'Análise Técnica: Microfones Condensadores de Entrada vs Referência de Estúdio (4K HDR)',
    fullDuration: '14:20',
    timestamp: '04:18',
    chapters: [
      { time: '00:00', label: 'Metodologia do teste cego' },
      { time: '04:18', label: 'Comparativo de ruído de fundo (Piso -68dB)' },
      { time: '09:45', label: 'Resposta de frequência vocal' }
    ]
  },
  {
    id: 'r2',
    user: '@camila.films',
    displayName: 'Camila Martins',
    verified: true,
    category: 'Direção de Fotografia',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    youtubeId: null,
    title: 'Como construir contraste cinematográfico em cenas noturnas usando apenas uma fonte LED portátil.',
    audio: 'Tokyo Night Score • Voxa Studio',
    likes: 51200,
    comments: '1.120',
    fullVideoTitle: 'Masterclass de Iluminação Cinematográfica com Equipamento Compacto (4K)',
    fullDuration: '22:05',
    timestamp: '08:42',
    chapters: [
      { time: '00:00', label: 'Leitura de luz ambiente' },
      { time: '08:42', label: 'Posicionamento Key Light 45°' },
      { time: '16:10', label: 'Finalização e LUTs' }
    ]
  }
];

const INITIAL_CHATS = [
  {
    id: 'c1',
    user: 'lucasrocha.tech',
    name: 'Lucas Rocha',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    online: true,
    unread: 2,
    messages: [
      { id: 1, sender: 'them', text: 'Olá! Acabei de publicar o corte do comparativo de áudio.', time: '14:10' },
      { id: 2, sender: 'them', text: 'O marcador direto para o vídeo 4K está sincronizado em 04:18.', time: '14:11' }
    ]
  },
  {
    id: 'c2',
    user: 'camila.films',
    name: 'Camila Martins',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    online: true,
    unread: 0,
    messages: [
      { id: 1, sender: 'me', text: 'A colorimetria daquela sequência noturna ficou impecável.', time: 'Ontem' },
      { id: 2, sender: 'them', text: 'Muito obrigada! Disponibilizei o breakdown completo na aba do Clube.', time: 'Ontem' }
    ]
  },
  {
    id: 'c3',
    user: 'rafa.design',
    name: 'Rafael Costa',
    verified: false,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    online: false,
    unread: 0,
    messages: [
      { id: 1, sender: 'them', text: 'Podemos alinhar a gravação do próximo episódio na quinta?', time: 'Seg' }
    ]
  }
];

function useLocalState(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // ignora erro de quota
    }
  }, [key, state]);

  return [state, setState];
}

function VoxaLogo({ dark = false }) {
  return (
    <span
      className={`text-2xl font-black tracking-tighter select-none shrink-0 ${
        dark ? 'text-white' : 'text-slate-950'
      }`}
    >
      voxa<span className="text-emerald-500">.</span>
    </span>
  );
}

function LegalModal({ type, onClose }) {
  if (!type) return null;
  const isTerms = type === 'terms';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white text-slate-900 max-w-xl w-full rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center gap-2.5 font-bold text-sm text-slate-900">
            {isTerms ? (
              <FileText className="w-4 h-4 text-blue-600" />
            ) : (
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            )}
            <span>{isTerms ? 'Termos de Serviço — Voxa Social Inc.' : 'Política de Privacidade & LGPD'}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-200/70 text-slate-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed text-left">
          {isTerms ? (
            <>
              <p className="font-bold text-slate-900">1. Objeto e Programa de Acesso Antecipado</p>
              <p>
                Estes Termos regem a reserva de identificadores (@usuário) e a utilização do ambiente de demonstração da plataforma Voxa Social Inc. O acesso antecipado confere prioridade na ativação de canais e recursos de monetização.
              </p>
              <p className="font-bold text-slate-900">2. Titularidade e Propriedade Intelectual</p>
              <p>
                Os criadores mantêm integralmente os direitos autorais e patrimoniais sobre vídeos curtos, produções em 4K, fotografias e transmissões publicadas em seus canais.
              </p>
              <p className="font-bold text-slate-900">3. Condições Comerciais do Lote Fundador</p>
              <p>
                Canais aprovados no Lote 01 operam com isenção total (0%) da taxa administrativa da plataforma sobre assinaturas do Clube de Membros e vendas na vitrine integrada durante os primeiros 6 meses.
              </p>
            </>
          ) : (
            <>
              <p className="font-bold text-slate-900">1. Minimização e Finalidade dos Dados (LGPD / GDPR)</p>
              <p>
                Coletamos estritamente os dados necessários para o protocolo de reserva na Lista de Espera: endereço de e-mail, categoria de perfil e sugestão de @usuário.
              </p>
              <p className="font-bold text-slate-900">2. Segurança e Não Compartilhamento</p>
              <p>
                As informações cadastradas não são comercializadas nem cedidas a terceiros para fins publicitários. O titular pode solicitar a exclusão definitiva de seus dados a qualquer momento.
              </p>
              <p className="font-bold text-slate-900">3. Persistência Local de Demonstração</p>
              <p>
                As interações efetuadas na demonstração interativa são armazenadas exclusivamente no navegador local do usuário (localStorage) para continuidade da sessão de avaliação.
              </p>
            </>
          )}
        </div>

        <div className="px-6 py-3.5 border-t border-slate-200 bg-slate-50/80 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer transition"
          >
            Fechar documento
          </button>
        </div>
      </div>
    </div>
  );
}

function VoxaInteractiveApp({ onBackToLanding }) {
  const [activeTab, setActiveTab] = useState('feed');
  const [activeStoryIndex, setActiveStoryIndex] = useState(null);
  const [storyReply, setStoryReply] = useState('');
  const [storyToast, setStoryToast] = useState('');
  const [isMuted, setIsMuted] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const [currentUser, setCurrentUser] = useLocalState('voxa_user_v3', {
    name: 'Marcelo Pinto',
    handle: '@marcelo.voxa',
    bio: 'Fundador • Arquitetura de produto e produção audiovisual em 4K.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  });

  const [stories, setStories] = useLocalState('voxa_stories_v3', INITIAL_STORIES);
  const [reels, setReels] = useLocalState('voxa_reels_v3', INITIAL_REELS);
  const [chats, setChats] = useLocalState('voxa_chats_v3', INITIAL_CHATS);
  const [likedIds, setLikedIds] = useLocalState('voxa_likes_v3', {});

  const [showDirect, setShowDirect] = useState(false);
  const [selectedChatId, setSelectedChatId] = useState('c1');
  const [chatInput, setChatInput] = useState('');

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [postType, setPostType] = useState('reel');
  const [newPostText, setNewPostText] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [urlError, setUrlError] = useState('');

  const [editingProfile, setEditingProfile] = useState(false);
  const [tempName, setTempName] = useState(currentUser.name);
  const [tempHandle, setTempHandle] = useState(currentUser.handle);

  const [reelIdx, setReelIdx] = useState(0);
  const [cinemaVideo, setCinemaVideo] = useState(reels[0] || INITIAL_REELS[0]);

  const totalUnread = chats.reduce((acc, c) => acc + c.unread, 0);
  const activeChat = chats.find((c) => c.id === selectedChatId) || chats[0];

  const filteredReels = reels.filter(
    (r) =>
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.user.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePublishContent = (e) => {
    e.preventDefault();
    if (!newPostText.trim()) return;
    setUrlError('');

    if (postType === 'status') {
      const newStatus = {
        id: `s-${Date.now()}`,
        user: currentUser.handle.replace('@', ''),
        name: currentUser.name,
        verified: true,
        avatar: currentUser.avatar,
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
        time: 'Agora',
        isLive: true,
        caption: newPostText.trim()
      };
      setStories((prev) => [newStatus, ...prev]);
    } else {
      let ytId = null;
      if (youtubeUrl.trim()) {
        ytId = extractYouTubeId(youtubeUrl);
        if (!ytId) {
          setUrlError('Link do YouTube inválido. Cole uma URL de vídeo ou YouTube Shorts.');
          return;
        }
      }

      const newReel = {
        id: `r-${Date.now()}`,
        user: currentUser.handle.startsWith('@') ? currentUser.handle : `@${currentUser.handle}`,
        displayName: currentUser.name,
        verified: true,
        category: ytId ? 'YouTube Shorts / Embed' : 'Estúdio Fundador',
        avatar: currentUser.avatar,
        image: ytId
          ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
          : 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80',
        videoUrl: DEMO_VIDEO_URL,
        youtubeId: ytId,
        title: newPostText.trim(),
        audio: ytId
          ? `YouTube Audio • ${currentUser.handle}`
          : `Áudio Original • ${currentUser.handle}`,
        likes: 1,
        comments: '0',
        fullVideoTitle: `${newPostText.trim()} — Produção Completa`,
        fullDuration: ytId ? 'YouTube' : '12:40',
        timestamp: '00:00',
        chapters: [
          { time: '00:00', label: 'Início da reprodução' },
          { time: '01:15', label: 'Destaque principal' },
          { time: '04:30', label: 'Encerramento' }
        ]
      };
      setReels((prev) => [newReel, ...prev]);
      setReelIdx(0);
    }

    setNewPostText('');
    setYoutubeUrl('');
    setShowCreateModal(false);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const formattedHandle = tempHandle.startsWith('@') ? tempHandle : `@${tempHandle}`;
    setCurrentUser((prev) => ({
      ...prev,
      name: tempName.trim() || prev.name,
      handle: formattedHandle.trim() || prev.handle
    }));
    setEditingProfile(false);
  };

  const openChatWithUser = (username, name, avatar) => {
    setShowDirect(true);
    const existing = chats.find((c) => c.user === username);
    if (existing) {
      setSelectedChatId(existing.id);
      setChats((prev) =>
        prev.map((c) => (c.id === existing.id ? { ...c, unread: 0 } : c))
      );
    } else {
      const newChat = {
        id: `c-${Date.now()}`,
        user: username,
        name,
        verified: true,
        avatar,
        online: true,
        unread: 0,
        messages: []
      };
      setChats((prev) => [newChat, ...prev]);
      setSelectedChatId(newChat.id);
    }
  };

  const handleSendStoryReply = (e) => {
    e.preventDefault();
    if (!storyReply.trim() || activeStoryIndex === null) return;
    const story = stories[activeStoryIndex];
    const replyText = storyReply.trim();

    setChats((prev) => {
      const exists = prev.find((c) => c.user === story.user);
      const msgObj = {
        id: Date.now(),
        sender: 'me',
        text: replyText,
        storyPreview: story.image,
        time: 'Agora'
      };
      if (exists) {
        return prev.map((c) =>
          c.user === story.user
            ? { ...c, messages: [...c.messages, msgObj] }
            : c
        );
      }
      return [
        {
          id: `c-${Date.now()}`,
          user: story.user,
          name: story.name,
          verified: story.verified,
          avatar: story.avatar,
          online: true,
          unread: 0,
          messages: [msgObj]
        },
        ...prev
      ];
    });

    setStoryReply('');
    setStoryToast(`Mensagem enviada para @${story.user}`);
    setTimeout(() => {
      setStoryToast('');
      setActiveStoryIndex(null);
    }, 1100);
  };

  const handleSendDirectMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const text = chatInput.trim();
    const targetId = activeChat.id;

    setChats((prev) =>
      prev.map((c) =>
        c.id === targetId
          ? {
              ...c,
              messages: [
                ...c.messages,
                { id: Date.now(), sender: 'me', text, time: 'Agora' }
              ]
            }
          : c
      )
    );
    setChatInput('');

    setTimeout(() => {
      setChats((prev) =>
        prev.map((c) =>
          c.id === targetId
            ? {
                ...c,
                messages: [
                  ...c.messages,
                  {
                    id: Date.now() + 1,
                    sender: 'them',
                    text: 'Recebido no Direct do Voxa. Obrigado pelo contato!',
                    time: 'Agora'
                  }
                ]
              }
            : c
        )
      );
    }, 750);
  };

  const openFullVideoFromReel = (reel) => {
    setCinemaVideo(reel);
    setActiveTab('cinema');
  };

  const formatLikes = (num) => {
    if (typeof num === 'string') return num;
    if (num >= 1000) return `${(num / 1000).toFixed(1).replace('.', ',')} mil`;
    return String(num);
  };

  const currentReel = reels[reelIdx] || reels[0];

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100 flex flex-col">
      {/* Barra Superior Institucional */}
      <div className="bg-[#0D1322] border-b border-slate-800/80 px-4 sm:px-6 py-2 text-xs flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="font-medium">Ambiente de Demonstração • Voxa Studio OS</span>
        </div>
        <button
          onClick={onBackToLanding}
          className="text-slate-300 hover:text-white font-semibold flex items-center gap-1.5 transition cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Voltar à página institucional</span>
        </button>
      </div>

      {/* Layout Principal */}
      <div className="flex-1 max-w-6xl w-full mx-auto flex border-x border-slate-800/80 bg-[#090D16] relative overflow-hidden">
        {/* Sidebar de Navegação Desktop */}
        <aside className="hidden md:flex w-60 shrink-0 border-r border-slate-800/80 flex-col justify-between p-4 bg-[#0B101B]">
          <div className="space-y-6">
            <div className="px-2 pt-1">
              <VoxaLogo dark />
            </div>

            <nav className="space-y-1">
              {[
                { id: 'feed', label: 'Feed Híbrido', icon: Home },
                { id: 'reels', label: 'Reels Verticais', icon: Clapperboard },
                { id: 'cinema', label: 'Cinema 4K', icon: Film },
                { id: 'profile', label: 'Meu Canal', icon: User }
              ].map((nav) => {
                const Icon = nav.icon;
                const active = activeTab === nav.id;
                return (
                  <button
                    key={nav.id}
                    onClick={() => setActiveTab(nav.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-blue-600/15 text-white border border-blue-500/30'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-blue-400' : ''}`} />
                    <span>{nav.label}</span>
                  </button>
                );
              })}

              <button
                onClick={() => setShowDirect(true)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-400 hover:text-white hover:bg-slate-800/50 transition cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <Send className="w-4 h-4" />
                  <span>Direct</span>
                </span>
                {totalUnread > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[11px] font-bold">
                    {totalUnread}
                  </span>
                )}
              </button>
            </nav>

            <button
              onClick={() => setShowCreateModal(true)}
              className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition cursor-pointer"
            >
              <PlusSquare className="w-4 h-4" />
              <span>Nova Publicação</span>
            </button>
          </div>

          {/* Card do Usuário Logado */}
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-2.5">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-9 h-9 rounded-full object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-white truncate flex items-center gap-1">
                {currentUser.name}
                <BadgeCheck className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              </p>
              <p className="text-[11px] text-slate-400 truncate">{currentUser.handle}</p>
            </div>
          </div>
        </aside>

        {/* Área Central */}
        <div className="flex-1 flex flex-col min-w-0 relative">
          {/* Header Superior Interno */}
          {activeTab !== 'reels' && (
            <header className="h-14 px-4 sm:px-6 border-b border-slate-800/80 flex items-center justify-between gap-4 bg-[#090D16]/95 backdrop-blur-md sticky top-0 z-20">
              <div className="md:hidden">
                <VoxaLogo dark />
              </div>

              <div className="hidden sm:flex items-center flex-1 max-w-md relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Pesquisar criadores, cortes ou produções 4K..."
                  className="w-full bg-slate-900/90 border border-slate-800 rounded-xl pl-9 pr-4 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="md:hidden inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-blue-600 text-white cursor-pointer"
                >
                  <PlusSquare className="w-3.5 h-3.5" />
                  <span>Criar</span>
                </button>
                <button
                  onClick={() => setShowDirect(true)}
                  className="relative p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
                  aria-label="Direct"
                >
                  <Bell className="w-4 h-4" />
                  {totalUnread > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400" />
                  )}
                </button>
              </div>
            </header>
          )}

          {/* ABA 1: FEED HÍBRIDO + DOCK LATERAL DE STATUS */}
          {activeTab === 'feed' && (
            <div className="flex-1 flex overflow-hidden pb-14 md:pb-0">
              {/* Dock Lateral de Status */}
              <div className="w-24 sm:w-56 shrink-0 border-r border-slate-800/80 bg-[#0B101B]/60 p-2.5 sm:p-4 overflow-y-auto space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">
                    Status Ao Vivo
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>

                <div className="space-y-2.5">
                  {stories.map((story, idx) => (
                    <button
                      key={story.id}
                      onClick={() => setActiveStoryIndex(idx)}
                      className="w-full group relative rounded-xl overflow-hidden border border-slate-800 hover:border-blue-500/60 transition text-left cursor-pointer bg-slate-900"
                    >
                      <div className="relative h-24 sm:h-28 w-full">
                        <img
                          src={story.image}
                          alt={story.name}
                          className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#090D16] via-[#090D16]/40 to-transparent" />

                        <div className="absolute top-2 left-2 p-[1.5px] rounded-full bg-gradient-to-tr from-blue-500 to-emerald-400">
                          <img
                            src={story.avatar}
                            alt={story.name}
                            className="w-7 h-7 rounded-full object-cover border border-[#090D16]"
                          />
                        </div>

                        {story.isLive && (
                          <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-emerald-500 text-slate-950 text-[9px] font-extrabold uppercase">
                            LIVE
                          </span>
                        )}

                        <div className="absolute bottom-2 left-2.5 right-2.5">
                          <p className="text-[11px] font-bold text-white truncate flex items-center gap-1">
                            {story.user.split('.')[0]}
                            {story.verified && (
                              <BadgeCheck className="w-3 h-3 text-blue-400 shrink-0" />
                            )}
                          </p>
                          <p className="hidden sm:block text-[10px] text-slate-300 truncate mt-0.5">
                            {story.caption}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Stream Principal */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
                {filteredReels.map((item) => {
                  const isLiked = !!likedIds[item.id];
                  const displayLikes =
                    typeof item.likes === 'number'
                      ? formatLikes(item.likes + (isLiked ? 1 : 0))
                      : item.likes;

                  return (
                    <article
                      key={item.id}
                      className="max-w-xl mx-auto rounded-2xl bg-[#0D1322] border border-slate-800/90 overflow-hidden shadow-lg"
                    >
                      {/* Cabeçalho do Post */}
                      <div className="px-4 py-3.5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.avatar}
                            alt={item.user}
                            className="w-9 h-9 rounded-full object-cover border border-slate-700"
