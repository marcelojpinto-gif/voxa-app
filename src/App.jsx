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
  Zap,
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
  Radio,
  CheckCheck,
  PanelLeftClose,
  PanelLeftOpen,
  Volume2,
  VolumeX,
  PlusSquare,
  ShieldCheck,
  FileText,
  LogOut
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
    beta: 'Beta Privado 2026',
    navHow: 'Como funciona',
    navMonetization: 'Monetização',
    navLiveApp: 'Testar App Ao Vivo',
    navCta: 'Garantir acesso',
    badge: 'O fim do "link na bio" para ver o vídeo completo',
    heroTitle1: 'A agilidade do feed.',
    heroTitle2: 'A profundidade do vídeo longo.',
    heroSub:
      'O Voxa une a descoberta instantânea de fotos, Status laterais e Reels com um player 4K imersivo, Direct integrado e monetização tripla — tudo em um único lugar.',
    ctaPrimary: 'Entrar na Lista de Espera VIP',
    ctaOpenApp: 'Abrir Protótipo do App',
    creatorsJoined: '+1.420 criadores já reservaram seus @usuários',
    demoCinemaActive: 'Modo Cinema Ativo • 4K HDR',
    demoFeedActive: 'Feed Híbrido • Modo Descoberta',
    demoClipTag: 'Corte • 0:45',
    demoClipTitle: 'O microfone de R$ 200 que superou o modelo de estúdio...',
    demoWatchFull: 'Assistir completo (14:20)',
    demoHint: 'Clique no botão acima para testar a transição instantânea para o player de vídeo real.',
    demoResumed: 'Retomado exatamente em 04:18',
    demoStat1Label: 'Capítulos',
    demoStat1Val: '5 tópicos',
    demoStat2Label: 'Loja do Vídeo',
    demoStat2Val: '3 itens',
    demoStat3Label: 'Bastidores',
    demoStat3Val: '8 fotos',
    pillarsTitle: 'Dois mundos. Zero atrito.',
    pillarsSub: 'Criadores não precisam mais dividir sua audiência entre duas redes sociais diferentes para crescer e monetizar.',
    p1Title: 'Funil Nativo Clip → Completo',
    p1Desc: 'Cada corte curto publicado no feed ou Reels possui um botão nativo que abre o vídeo completo no segundo exato.',
    p2Title: 'Status Lateral + Direct Integrados',
    p2Desc: 'Acompanhe os Status em tempo real pela barra lateral sem poluir o topo do feed e responda direto no chat.',
    p3Title: 'Monetização Tripla',
    p3Desc: 'Receita por visualizações (AdSense), recorrência mensal com o Clube de Membros e vitrine de produtos no player.',
    calcBadge: 'Simulador para Criadores',
    calcTitle: 'Quanto seu conteúdo renderia unificado?',
    calcViewsLabel: 'Visualizações mensais (Vídeos + Reels)',
    calcMembersLabel: 'Assinantes no seu Clube (R$ 19,90/mês)',
    calcEstTitle: 'Receita Mensal Estimada',
    calcPerMonth: '/mês',
    calcRow1: 'AdSense & Vídeos',
    calcRow2: 'Clube (90% criador)',
    calcRow3: 'Loja & Afiliados',
    currency: 'R$',
    viewRate: 14,
    memberPrice: 19.9,
    shopRate: 8.5,
    waitBadge: 'Lote Fundador • Vagas Limitadas',
    waitTitle: 'Reserve seu @arroba antes do lançamento',
    waitSub: 'Os primeiros criadores aprovados recebem 0% de taxa no Clube de Membros e na Loja durante os primeiros 6 meses.',
    roleCreator: 'Sou Criador de Conteúdo',
    roleViewer: 'Quero assistir e seguir',
    emailLabel: 'Seu melhor e-mail',
    emailPlaceholder: 'voce@exemplo.com',
    handleLabel: '@arroba desejado (opcional)',
    handlePlaceholder: '@seunome',
    submitBtn: 'Garantir meu acesso antecipado',
    submittingBtn: 'Reservando sua vaga...',
    successTitle: 'Inscrição confirmada na Lista VIP!',
    successDesc: 'Enviamos seus dados para nossa equipe de curadoria. Você está na posição #1.421.',
    copyBtn: 'Convidar amigos e subir na fila',
    copiedBtn: 'Link copiado!',
    anotherBtn: 'Cadastrar outro',
    errorMsg: 'Não foi possível enviar agora. Verifique sua conexão e tente novamente.',
    terms: 'Termos de Uso',
    privacy: 'Política de Privacidade',
    footer: '© 2026 Voxa Social Inc. Todos os direitos reservados.'
  },
  en: {
    beta: 'Private Beta 2026',
    navHow: 'How it works',
    navMonetization: 'Monetization',
    navLiveApp: 'Try Live App',
    navCta: 'Get early access',
    badge: 'No more "link in bio" to watch the full video',
    heroTitle1: 'The speed of a social feed.',
    heroTitle2: 'The depth of long-form video.',
    heroSub:
      'Voxa merges instant photo, side-docked Status, and Reels discovery with an immersive 4K player, built-in Direct chat, and triple monetization.',
    ctaPrimary: 'Join the VIP Waitlist',
    ctaOpenApp: 'Open Interactive App',
    creatorsJoined: '+1,420 creators already reserved their @handles',
    demoCinemaActive: 'Cinema Mode Active • 4K HDR',
    demoFeedActive: 'Hybrid Feed • Discovery Mode',
    demoClipTag: 'Clip • 0:45',
    demoClipTitle: 'The $40 microphone that outperformed a studio setup...',
    demoWatchFull: 'Watch full video (14:20)',
    demoHint: 'Click the button above to test the seamless transition into the real video player.',
    demoResumed: 'Resumed seamlessly at 04:18',
    demoStat1Label: 'Chapters',
    demoStat1Val: '5 topics',
    demoStat2Label: 'Video Shop',
    demoStat2Val: '3 items',
    demoStat3Label: 'Behind Scenes',
    demoStat3Val: '8 photos',
    pillarsTitle: 'Two worlds. Zero friction.',
    pillarsSub: 'Creators no longer have to split their audience across two different platforms to grow and monetize.',
    p1Title: 'Native Clip → Full Video Funnel',
    p1Desc: 'Every short clip in the feed or Reels features a native button that expands into the full video at the exact second.',
    p2Title: 'Side Status Dock + Direct',
    p2Desc: 'Browse live Status updates on a sleek side dock without cluttering the top feed and reply straight into Direct.',
    p3Title: 'Triple Monetization',
    p3Desc: 'Earn from ad revenue (AdSense), recurring monthly Club subscriptions, and built-in product showcases.',
    calcBadge: 'Creator Simulator',
    calcTitle: 'How much would your unified content earn?',
    calcViewsLabel: 'Monthly views (Full Videos + Reels)',
    calcMembersLabel: 'Paid Club subscribers ($5/mo)',
    calcEstTitle: 'Estimated Monthly Revenue',
    calcPerMonth: '/mo',
    calcRow1: 'AdSense & Videos',
    calcRow2: 'Club (90% creator)',
    calcRow3: 'Shop & Affiliates',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: 'Founder Batch • Limited Spots',
    waitTitle: 'Reserve your @handle before launch',
    waitSub: 'Early approved creators get 0% platform fees on Club memberships and Shop sales for the first 6 months.',
    roleCreator: 'I am a Creator',
    roleViewer: 'I want to watch & follow',
    emailLabel: 'Your best email',
    emailPlaceholder: 'you@example.com',
    handleLabel: 'Desired @handle (optional)',
    handlePlaceholder: '@yourname',
    submitBtn: 'Claim my early access',
    submittingBtn: 'Reserving your spot...',
    successTitle: 'You are on the VIP Waitlist!',
    successDesc: 'We received your details for early onboarding. Your current queue position is #1,421.',
    copyBtn: 'Invite friends & move up',
    copiedBtn: 'Link copied!',
    anotherBtn: 'Register another',
    errorMsg: 'Could not submit right now. Please check your connection and try again.',
    terms: 'Terms of Use',
    privacy: 'Privacy Policy',
    footer: '© 2026 Voxa Social Inc. All rights reserved.'
  },
  es: {
    beta: 'Beta Privada 2026',
    navHow: 'Cómo funciona',
    navMonetization: 'Monetización',
    navLiveApp: 'Probar App en Vivo',
    navCta: 'Obtener acceso',
    badge: 'El fin del "link en la bio" para ver el video completo',
    heroTitle1: 'La agilidad del feed.',
    heroTitle2: 'La profundidad del video largo.',
    heroSub: 'Voxa une fotos, Estados laterales y Reels con un reproductor 4K inmersivo, chat Direct integrado y monetización triple.',
    ctaPrimary: 'Unirse a la Lista VIP',
    ctaOpenApp: 'Abrir Prototipo de la App',
    creatorsJoined: '+1.420 creadores ya reservaron su @usuario',
    demoCinemaActive: 'Modo Cine Activo • 4K HDR',
    demoFeedActive: 'Feed Híbrido • Modo Descubrimiento',
    demoClipTag: 'Clip • 0:45',
    demoClipTitle: 'El micrófono de $40 que superó al equipo de estudio...',
    demoWatchFull: 'Ver completo (14:20)',
    demoHint: 'Haz clic en el botón de arriba para probar la transición al reproductor de video real.',
    demoResumed: 'Reanudado exactamente en 04:18',
    demoStat1Label: 'Capítulos',
    demoStat1Val: '5 temas',
    demoStat2Label: 'Tienda del Video',
    demoStat2Val: '3 artículos',
    demoStat3Label: 'Detrás de cámaras',
    demoStat3Val: '8 fotos',
    pillarsTitle: 'Dos mundos. Cero fricción.',
    pillarsSub: 'Los creadores ya no tienen que dividir su audiencia entre dos redes sociales.',
    p1Title: 'Embudo Nativo Clip → Completo',
    p1Desc: 'Cada clip corto tiene un botón nativo que abre el video completo en el segundo exacto.',
    p2Title: 'Estados Laterales + Direct',
    p2Desc: 'Mira los Estados en una barra lateral limpia y responde directo en el chat.',
    p3Title: 'Monetización Triple',
    p3Desc: 'Ingresos por visualizaciones, suscripciones mensuales y escaparate de productos.',
    calcBadge: 'Simulador para Creadores',
    calcTitle: '¿Cuánto generaría tu contenido unificado?',
    calcViewsLabel: 'Vistas mensuales (Videos + Reels)',
    calcMembersLabel: 'Suscriptores en tu Club ($5/mes)',
    calcEstTitle: 'Ingreso Mensual Estimado',
    calcPerMonth: '/mes',
    calcRow1: 'AdSense y Videos',
    calcRow2: 'Club (90% creador)',
    calcRow3: 'Tienda y Afiliados',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: 'Lote Fundador • Cupos Limitados',
    waitTitle: 'Reserva tu @usuario antes del lanzamiento',
    waitSub: 'Los primeros creadores reciben 0% de comisión durante los primeros 6 meses.',
    roleCreator: 'Soy Creador de Contenido',
    roleViewer: 'Quiero ver y seguir',
    emailLabel: 'Tu mejor correo electrónico',
    emailPlaceholder: 'tu@ejemplo.com',
    handleLabel: '@usuario deseado (opcional)',
    handlePlaceholder: '@tunombre',
    submitBtn: 'Asegurar mi acceso anticipado',
    submittingBtn: 'Reservando tu lugar...',
    successTitle: '¡Inscripción confirmada en la Lista VIP!',
    successDesc: 'Recibimos tus datos. Tu posición actual es #1.421.',
    copyBtn: 'Invitar amigos y subir en la fila',
    copiedBtn: '¡Enlace copiado!',
    anotherBtn: 'Registrar otro',
    errorMsg: 'No se pudo enviar ahora. Verifica tu conexión e inténtalo de nuevo.',
    terms: 'Términos de Uso',
    privacy: 'Política de Privacidad',
    footer: '© 2026 Voxa Social Inc. Todos los derechos reservados.'
  },
  zh: {
    beta: '2026 封闭测试版',
    navHow: '运作方式',
    navMonetization: '变现模式',
    navLiveApp: '体验互动应用',
    navCta: '抢先体验',
    badge: '告别“主页链接”观看完整视频的时代',
    heroTitle1: '信息流的敏捷体验，',
    heroTitle2: '长视频的深度沉浸。',
    heroSub: 'Voxa 将照片、侧边动态和短视频与沉浸式 4K 播放器、私信聊天及三重变现融为一体。',
    ctaPrimary: '加入 VIP 候补名单',
    ctaOpenApp: '打开应用原型',
    creatorsJoined: '已有 1,420+ 创作者抢注了专属 @用户名',
    demoCinemaActive: '影院模式已开启 • 4K HDR',
    demoFeedActive: '混合信息流 • 发现模式',
    demoClipTag: '片段 • 0:45',
    demoClipTitle: '这款仅售 40 美元的麦克风竟然击败了专业录音棚设备...',
    demoWatchFull: '观看完整版 (14:20)',
    demoHint: '点击上方按钮，立即体验真实视频播放。',
    demoResumed: '已从 04:18 处无缝续播',
    demoStat1Label: '视频章节',
    demoStat1Val: '5 个主题',
    demoStat2Label: '视频同款商店',
    demoStat2Val: '3 件商品',
    demoStat3Label: '幕后花絮',
    demoStat3Val: '8 张照片',
    pillarsTitle: '双重体验，零摩擦切换。',
    pillarsSub: '创作者无需再将粉丝割裂在两个不同的社交平台之间。',
    p1Title: '原生短视频 → 完整版漏斗',
    p1Desc: '信息流中的每个短视频片段都带有原生按钮，一键在当前秒数展开完整视频。',
    p2Title: '侧边动态栏 + 私信深度整合',
    p2Desc: '在左侧边栏浏览实时动态，不占用顶部信息流空间，并可直接私信回复。',
    p3Title: '三重变现引擎',
    p3Desc: '广告播放分成、会员俱乐部按月订阅收入以及内置商品橱窗。',
    calcBadge: '创作者收益模拟器',
    calcTitle: '内容整合后您的月收入预估',
    calcViewsLabel: '每月总播放量',
    calcMembersLabel: '俱乐部付费会员数（$5/月）',
    calcEstTitle: '预估每月总收入',
    calcPerMonth: '/月',
    calcRow1: '广告分成与视频播放',
    calcRow2: '会员俱乐部（创作者得 90%）',
    calcRow3: '内置商店与联盟带货',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: '创始批次 • 名额有限',
    waitTitle: '在正式发布前抢注您的 @用户名',
    waitSub: '首批通过审核的创作者在前 6 个月内享受 0% 平台抽成。',
    roleCreator: '我是内容创作者',
    roleViewer: '我想观看与关注',
    emailLabel: '您的常用邮箱',
    emailPlaceholder: 'you@example.com',
    handleLabel: '期望的 @用户名（选填）',
    handlePlaceholder: '@yourname',
    submitBtn: '锁定抢先体验名额',
    submittingBtn: '正在为您预留名额...',
    successTitle: '已成功加入 VIP 候补名单！',
    successDesc: '我们已收到您的申请信息，您当前的排队序号为 #1,421。',
    copyBtn: '邀请好友提升排名',
    copiedBtn: '链接已复制！',
    anotherBtn: '继续注册其他账号',
    errorMsg: '暂时无法提交，请检查网络连接后重试。',
    terms: '使用条款',
    privacy: '隐私政策',
    footer: '© 2026 Voxa Social Inc. 保留所有权利。'
  },
  hi: {
    beta: 'प्राइवेट बीटा 2026',
    navHow: 'यह कैसे काम करता है',
    navMonetization: 'कमाई',
    navLiveApp: 'लाइव ऐप आज़माएं',
    navCta: 'अर्ली एक्सेस पाएं',
    badge: 'पूरा वीडियो देखने के लिए "लिंक इन बायो" का झंझट खत्म',
    heroTitle1: 'फ़ीड की तेज़ी।',
    heroTitle2: 'लंबे वीडियो की गहराई।',
    heroSub: 'Voxa फ़ोटो, साइड स्टेटस और रील्स को 4K प्लेयर, डायरेक्ट चैट और कमाई के साधनों के साथ जोड़ता है।',
    ctaPrimary: 'VIP वेटलिस्ट में शामिल हों',
    ctaOpenApp: 'इंटरैक्टिव ऐप खोलें',
    creatorsJoined: '+1,420 क्रिएटर्स ने पहले ही अपना @हैंडल बुक कर लिया है',
    demoCinemaActive: 'सिनेमा मोड सक्रिय • 4K HDR',
    demoFeedActive: 'हाइब्रिड फ़ीड • डिस्कवरी मोड',
    demoClipTag: 'क्लिप • 0:45',
    demoClipTitle: '$40 का माइक्रोफ़ोन जिसने स्टूडियो सेटअप को भी पीछे छोड़ दिया...',
    demoWatchFull: 'पूरा वीडियो देखें (14:20)',
    demoHint: 'असली वीडियो प्लेयर देखने के लिए ऊपर क्लिक करें।',
    demoResumed: 'ठीक 04:18 से शुरू हुआ',
    demoStat1Label: 'अध्याय',
    demoStat1Val: '5 विषय',
    demoStat2Label: 'वीडियो शॉप',
    demoStat2Val: '3 उत्पाद',
    demoStat3Label: 'बिहाइंड द सीन्स',
    demoStat3Val: '8 फ़ोटो',
    pillarsTitle: 'दो दुनिया। शून्य रुकावट।',
    pillarsSub: 'क्रिएटर्स को अब अपनी ऑडियंस को दो अलग-अलग प्लेटफ़ॉर्म पर बांटने की ज़रूरत नहीं है।',
    p1Title: 'नेटिव क्लिप → फुल वीडियो फ़नल',
    p1Desc: 'फ़ीड की हर शॉर्ट क्लिप से ठीक उसी सेकंड का पूरा वीडियो खोलें।',
    p2Title: 'साइड स्टेटस बार + डायरेक्ट चैट',
    p2Desc: 'बाईं ओर के साइडबार में लाइव स्टेटस देखें और सीधे चैट में जवाब दें।',
    p3Title: 'ट्रिपल कमाई मॉडल',
    p3Desc: 'व्यूज़ से विज्ञापन आय, मासिक क्लब सब्सक्रिप्शन और प्रोडक्ट शॉप।',
    calcBadge: 'क्रिएटर कमाई कैलकुलेटर',
    calcTitle: 'आपका कंटेंट एक साथ कितनी कमाई कर सकता है?',
    calcViewsLabel: 'मासिक व्यूज़',
    calcMembersLabel: 'क्लब सब्सक्राइबर ($5/माह)',
    calcEstTitle: 'अनुमानित मासिक कमाई',
    calcPerMonth: '/माह',
    calcRow1: 'AdSense और वीडियो',
    calcRow2: 'क्लब (90% क्रिएटर हिस्सा)',
    calcRow3: 'शॉप और एफिलिएट',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: 'फ़ाउंडर बैच • सीमित स्थान',
    waitTitle: 'लॉन्च से पहले अपना @हैंडल रिज़र्व करें',
    waitSub: 'पहले स्वीकृत क्रिएटर्स को शुरुआती 6 महीनों तक 0% प्लेटफ़ॉर्म शुल्क मिलेगा।',
    roleCreator: 'मैं एक क्रिएटर हूँ',
    roleViewer: 'मैं देखना और फ़ॉलो करना चाहता हूँ',
    emailLabel: 'आपका ईमेल पता',
    emailPlaceholder: 'you@example.com',
    handleLabel: 'पसंदीदा @हैंडल (वैकल्पिक)',
    handlePlaceholder: '@yourname',
    submitBtn: 'मेरा अर्ली एक्सेस सुरक्षित करें',
    submittingBtn: 'आपकी जगह सुरक्षित हो रही है...',
    successTitle: 'VIP वेटलिस्ट में आपका नाम जुड़ गया है!',
    successDesc: 'हमें आपका विवरण मिल गया है। कतार में आपका स्थान #1,421 है।',
    copyBtn: 'दोस्तों को आमंत्रित करें',
    copiedBtn: 'लिंक कॉपी हो गया!',
    anotherBtn: 'एक और रजिस्टर करें',
    errorMsg: 'अभी सबमिट नहीं हो सका। कृपया पुनः प्रयास करें।',
    terms: 'उपयोग की शर्तें',
    privacy: 'गोपनीयता नीति',
    footer: '© 2026 Voxa Social Inc. सर्वाधिकार सुरक्षित।'
  },
  ar: {
    beta: 'نسخة تجريبية خاصة 2026',
    navHow: 'كيف يعمل',
    navMonetization: 'تحقيق الدخل',
    navLiveApp: 'جرب التطبيق المباشر',
    navCta: 'احصل على وصول مبكر',
    badge: 'نهاية عبارة "الرابط في البايو" لمشاهدة الفيديو الكامل',
    heroTitle1: 'سرعة التصفح الاجتماعي،',
    heroTitle2: 'وعمق الفيديوهات الطويلة.',
    heroSub: 'يجمع Voxa بين الصور والحالات الجانبية والريلز مع مشغل 4K غامر ودردشة مباشرة مدمجة.',
    ctaPrimary: 'انضم إلى قائمة الانتظار VIP',
    ctaOpenApp: 'افتح نموذج التطبيق',
    creatorsJoined: '+1,420 صانع محتوى حجزوا معرفاتهم @ بالفعل',
    demoCinemaActive: 'وضع السينما نشط • 4K HDR',
    demoFeedActive: 'خلاصة هجينة • وضع الاكتشاف',
    demoClipTag: 'مقطع • 0:45',
    demoClipTitle: 'ميكروفون بسعر 40 دولاراً تفوق على تجهيزات الاستوديو...',
    demoWatchFull: 'شاهد الفيديو كاملاً (14:20)',
    demoHint: 'انقر على الزر أعلاه لتجربة تشغيل الفيديو الحقيقي.',
    demoResumed: 'تم الاستئناف بدقة عند 04:18',
    demoStat1Label: 'الفصول',
    demoStat1Val: '5 مواضيع',
    demoStat2Label: 'متجر الفيديو',
    demoStat2Val: '3 منتجات',
    demoStat3Label: 'كواليس التصوير',
    demoStat3Val: '8 صور',
    pillarsTitle: 'عالمان. بدون أي تعقيد.',
    pillarsSub: 'لم يعد صناع المحتوى بحاجة إلى تقسيم جمهورهم بين منصتين مختلفتين.',
    p1Title: 'مسار مباشر من المقطع القصير إلى الفيديو الكامل',
    p1Desc: 'يحتوي كل مقطع قصير على زر مدمج يفتح الفيديو الكامل في نفس الثانية.',
    p2Title: 'حالات جانبية + رسائل مباشرة مدمجة',
    p2Desc: 'تصفح الحالات في الشريط الجانبي ورد مباشرة في المحادثة.',
    p3Title: 'مصادر دخل ثلاثية',
    p3Desc: 'أرباح المشاهدات واشتراكات النادي الشهرية ومتجر المنتجات.',
    calcBadge: 'حاسبة أرباح صناع المحتوى',
    calcTitle: 'كم سيحقق محتواك عند توحيده؟',
    calcViewsLabel: 'المشاهدات الشهرية',
    calcMembersLabel: 'مشتركو ناديك المدفوع ($5/شهرياً)',
    calcEstTitle: 'الدخل الشهري التقديري',
    calcPerMonth: '/شهرياً',
    calcRow1: 'إعلانات AdSense والفيديوهات',
    calcRow2: 'النادي (90% لصانع المحتوى)',
    calcRow3: 'المتجر والتسويق بالعمولة',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: 'دفعة المؤسسين • مقاعد محدودة',
    waitTitle: 'احجز معرفك @ قبل الإطلاق الرسمي',
    waitSub: 'يحصل المبدعون الأوائل على 0% عمولة منصة لأول 6 أشهر.',
    roleCreator: 'أنا صانع محتوى',
    roleViewer: 'أريد المشاهدة والمتابعة',
    emailLabel: 'بريدك الإلكتروني',
    emailPlaceholder: 'you@example.com',
    handleLabel: 'المعرف @ المطلوب (اختياري)',
    handlePlaceholder: '@yourname',
    submitBtn: 'احجز وصولي المبكر الآن',
    submittingBtn: 'جاري حجز مقعدك...',
    successTitle: 'تم تأكيد تسجيلك في قائمة VIP!',
    successDesc: 'استلمنا بياناتك بنجاح. ترتيبك الحالي في القائمة هو #1,421.',
    copyBtn: 'ادعُ أصدقاءك وتقدم في القائمة',
    copiedBtn: 'تم نسخ الرابط!',
    anotherBtn: 'تسجيل حساب آخر',
    errorMsg: 'تعذر الإرسال حالياً. يرجى المحاولة مرة أخرى.',
    terms: 'شروط الاستخدام',
    privacy: 'سياسة الخصوصية',
    footer: '© 2026 Voxa Social Inc. جميع الحقوق محفوظة.'
  },
  fr: {
    beta: 'Bêta Privée 2026',
    navHow: 'Fonctionnement',
    navMonetization: 'Monétisation',
    navLiveApp: 'Tester l’App Live',
    navCta: 'Accès anticipé',
    badge: 'Fini le « lien en bio » pour voir la vidéo complète',
    heroTitle1: 'La rapidité du fil social.',
    heroTitle2: 'La profondeur du format long.',
    heroSub: 'Voxa réunit photos, Statuts latéraux et Reels avec un lecteur 4K immersif, une messagerie Direct intégrée et une triple monétisation.',
    ctaPrimary: 'Rejoindre la liste d’attente VIP',
    ctaOpenApp: 'Ouvrir le prototype',
    creatorsJoined: '+1 420 créateurs ont déjà réservé leur @pseudo',
    demoCinemaActive: 'Mode Cinéma Actif • 4K HDR',
    demoFeedActive: 'Fil Hybride • Mode Découverte',
    demoClipTag: 'Extrait • 0:45',
    demoClipTitle: 'Le micro à 40 € qui a surpassé un équipement de studio...',
    demoWatchFull: 'Voir la vidéo complète (14:20)',
    demoHint: 'Cliquez sur le bouton ci-dessus pour lancer le lecteur vidéo réel.',
    demoResumed: 'Repris exactement à 04:18',
    demoStat1Label: 'Chapitres',
    demoStat1Val: '5 sujets',
    demoStat2Label: 'Boutique Vidéo',
    demoStat2Val: '3 articles',
    demoStat3Label: 'Coulisses',
    demoStat3Val: '8 photos',
    pillarsTitle: 'Deux mondes. Zéro friction.',
    pillarsSub: 'Les créateurs n’ont plus à diviser leur audience entre deux réseaux différents.',
    p1Title: 'Tunnel Natif Clip → Vidéo Complète',
    p1Desc: 'Chaque extrait court ouvre la vidéo complète à la seconde exacte sans quitter l’application.',
    p2Title: 'Statuts Latéraux + Direct Intégrés',
    p2Desc: 'Consultez les Statuts sur le côté sans encombrer le haut de l’écran et répondez en direct.',
    p3Title: 'Triple Monétisation',
    p3Desc: 'Revenus publicitaires, abonnements mensuels au Club et boutique intégrée.',
    calcBadge: 'Simulateur Créateurs',
    calcTitle: 'Combien rapporterait votre contenu unifié ?',
    calcViewsLabel: 'Vues mensuelles',
    calcMembersLabel: 'Abonnés à votre Club (5 €/mois)',
    calcEstTitle: 'Revenu Mensuel Estimé',
    calcPerMonth: '/mois',
    calcRow1: 'AdSense & Vidéos',
    calcRow2: 'Club (90 % créateur)',
    calcRow3: 'Boutique & Affiliation',
    currency: '€',
    viewRate: 4.2,
    memberPrice: 5,
    shopRate: 2.6,
    waitBadge: 'Vague Fondateurs • Places Limitées',
    waitTitle: 'Réservez votre @pseudo avant le lancement',
    waitSub: 'Les premiers créateurs bénéficient de 0 % de commission pendant 6 mois.',
    roleCreator: 'Je suis Créateur',
    roleViewer: 'Je veux regarder et suivre',
    emailLabel: 'Votre meilleur e-mail',
    emailPlaceholder: 'vous@exemple.com',
    handleLabel: '@pseudo souhaité (optionnel)',
    handlePlaceholder: '@votrenom',
    submitBtn: 'Réserver mon accès anticipé',
    submittingBtn: 'Réservation en cours...',
    successTitle: 'Inscription confirmée sur la liste VIP !',
    successDesc: 'Nous avons bien reçu vos informations. Vous êtes en position #1 421.',
    copyBtn: 'Inviter des amis et avancer',
    copiedBtn: 'Lien copié !',
    anotherBtn: 'Inscrire un autre compte',
    errorMsg: 'Envoi impossible pour le moment. Vérifiez votre connexion et réessayez.',
    terms: 'Conditions d’utilisation',
    privacy: 'Politique de confidentialité',
    footer: '© 2026 Voxa Social Inc. Tous droits réservés.'
  },
  de: {
    beta: 'Private Beta 2026',
    navHow: 'So funktioniert’s',
    navMonetization: 'Monetarisierung',
    navLiveApp: 'Live-App testen',
    navCta: 'Frühzugang sichern',
    badge: 'Schluss mit „Link in der Bio“ für das ganze Video',
    heroTitle1: 'Die Schnelligkeit eines Feeds.',
    heroTitle2: 'Die Tiefe von Langvideos.',
    heroSub: 'Voxa vereint Fotos, Seiten-Status und Reels mit einem immersiven 4K-Player, Direct-Chat und dreifacher Monetarisierung.',
    ctaPrimary: 'Auf die VIP-Warteliste',
    ctaOpenApp: 'App-Prototyp öffnen',
    creatorsJoined: '+1.420 Creator haben ihren @Namen bereits reserviert',
    demoCinemaActive: 'Kinomodus Aktiv • 4K HDR',
    demoFeedActive: 'Hybrid-Feed • Entdeckungsmodus',
    demoClipTag: 'Clip • 0:45',
    demoClipTitle: 'Das 40-€-Mikrofon, das ein Studio-Setup geschlagen hat...',
    demoWatchFull: 'Komplettes Video ansehen (14:20)',
    demoHint: 'Klicke oben auf den Button, um den echten Videoplayer zu testen.',
    demoResumed: 'Nahtlos fortgesetzt bei 04:18',
    demoStat1Label: 'Kapitel',
    demoStat1Val: '5 Themen',
    demoStat2Label: 'Video-Shop',
    demoStat2Val: '3 Artikel',
    demoStat3Label: 'Behind the Scenes',
    demoStat3Val: '8 Fotos',
    pillarsTitle: 'Zwei Welten. Null Reibung.',
    pillarsSub: 'Creator müssen ihre Community nicht mehr auf zwei getrennte Plattformen aufteilen.',
    p1Title: 'Nativer Clip → Vollvideo-Funnel',
    p1Desc: 'Jeder Kurzclip öffnet das komplette Video exakt an dieser Sekunde.',
    p2Title: 'Seiten-Status + Direct Integriert',
    p2Desc: 'Verfolge Live-Status in der Seitenleiste und antworte direkt im Chat.',
    p3Title: 'Dreifache Monetarisierung',
    p3Desc: 'Werbeeinnahmen, monatliche Club-Abos und integrierter Shop.',
    calcBadge: 'Creator-Rechner',
    calcTitle: 'Wie viel würde dein vereinter Content einbringen?',
    calcViewsLabel: 'Monatliche Aufrufe',
    calcMembersLabel: 'Zahlende Club-Mitglieder (5 €/Monat)',
    calcEstTitle: 'Geschätzte monatliche Einnahmen',
    calcPerMonth: '/Monat',
    calcRow1: 'AdSense & Videos',
    calcRow2: 'Club (90 % Creator)',
    calcRow3: 'Shop & Affiliates',
    currency: '€',
    viewRate: 4.2,
    memberPrice: 5,
    shopRate: 2.6,
    waitBadge: 'Gründer-Batch • Begrenzte Plätze',
    waitTitle: 'Sichere dir deinen @Namen vor dem Start',
    waitSub: 'Früh zugelassene Creator zahlen in den ersten 6 Monaten 0 % Plattformgebühren.',
    roleCreator: 'Ich bin Creator',
    roleViewer: 'Ich möchte zuschauen & folgen',
    emailLabel: 'Deine beste E-Mail-Adresse',
    emailPlaceholder: 'du@beispiel.de',
    handleLabel: 'Gewünschter @Name (optional)',
    handlePlaceholder: '@deinname',
    submitBtn: 'Frühzugang sichern',
    submittingBtn: 'Platz wird reserviert...',
    successTitle: 'Du stehst auf der VIP-Warteliste!',
    successDesc: 'Wir haben deine Daten erhalten. Dein aktueller Listenplatz ist #1.421.',
    copyBtn: 'Freunde einladen & aufsteigen',
    copiedBtn: 'Link kopiert!',
    anotherBtn: 'Weitere E-Mail eintragen',
    errorMsg: 'Senden derzeit nicht möglich. Bitte erneut versuchen.',
    terms: 'Nutzungsbedingungen',
    privacy: 'Datenschutz',
    footer: '© 2026 Voxa Social Inc. Alle Rechte vorbehalten.'
  },
  ja: {
    beta: '2026 プライベートベータ',
    navHow: '仕組み',
    navMonetization: '収益化',
    navLiveApp: 'アプリを試す',
    navCta: '先行アクセス予約',
    badge: 'フル動画を見るための「プロフィールのリンク」はもう不要',
    heroTitle1: 'SNSフィードの軽快さと、',
    heroTitle2: '長尺動画の没入感をひとつに。',
    heroSub: 'Voxaは写真・サイドステータス・リールと4Kプレイヤー、DMチャット、3つの収益化機能を統合しました。',
    ctaPrimary: 'VIPウェイトリストに登録',
    ctaOpenApp: 'アプリプロトタイプを開く',
    creatorsJoined: '1,420名以上のクリエイターが @ID を予約済み',
    demoCinemaActive: 'シネマモード起動中 • 4K HDR',
    demoFeedActive: 'ハイブリッドフィード • 発見モード',
    demoClipTag: '切り抜き • 0:45',
    demoClipTitle: 'スタジオ機材を超えた40ドルの高音質マイクとは...',
    demoWatchFull: '本編をすべて見る (14:20)',
    demoHint: '上のボタンをクリックすると、実際の動画プレイヤーに切り替わります。',
    demoResumed: '04:18 からシームレスに再生中',
    demoStat1Label: 'チャプター',
    demoStat1Val: '5トピック',
    demoStat2Label: '動画内ショップ',
    demoStat2Val: '3アイテム',
    demoStat3Label: '舞台裏ギャラリー',
    demoStat3Val: '8枚の写真',
    pillarsTitle: '2つの世界を、ストレスゼロで。',
    pillarsSub: 'クリエイターがファンを2つのSNSに分断する必要はもうありません。',
    p1Title: 'ショートから本編へのネイティブ導線',
    p1Desc: 'フィードの切り抜き動画からワンタップで該当秒数のフル動画へ移行できます。',
    p2Title: 'サイドステータス + DMチャット統合',
    p2Desc: '画面左側のサイドバーで最新ステータスをチェックし、そのままDMで返信できます。',
    p3Title: '3つの収益化エンジン',
    p3Desc: '再生広告収益、月額ファンクラブ会費、プレイヤー内ショップを統合。',
    calcBadge: 'クリエイター収益シミュレーター',
    calcTitle: 'コンテンツを統合した場合の月間収益目安',
    calcViewsLabel: '月間再生数',
    calcMembersLabel: '有料クラブ会員数（月額 $5）',
    calcEstTitle: '推定月間収益',
    calcPerMonth: '/月',
    calcRow1: '広告収益 & 動画再生',
    calcRow2: 'クラブ会費（90%還元）',
    calcRow3: 'ショップ & アフィリエイト',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: 'ファウンダー枠 • 数量限定',
    waitTitle: '正式公開前に希望の @ID を確保しよう',
    waitSub: '初期承認クリエイターは最初の6ヶ月間、手数料が 0% になります。',
    roleCreator: 'クリエイターとして参加',
    roleViewer: '視聴・フォローして楽しむ',
    emailLabel: 'メールアドレス',
    emailPlaceholder: 'you@example.com',
    handleLabel: '希望の @ユーザー名（任意）',
    handlePlaceholder: '@yourname',
    submitBtn: '先行アクセスを確保する',
    submittingBtn: '予約処理中...',
    successTitle: 'VIPウェイトリストへの登録が完了しました！',
    successDesc: 'ご登録ありがとうございます。現在の待機順位は #1,421 です。',
    copyBtn: '友達を招待して順位を上げる',
    copiedBtn: 'リンクをコピーしました！',
    anotherBtn: '別のアカウントを登録',
    errorMsg: '送信できませんでした。再度お試しください。',
    terms: '利用規約',
    privacy: 'プライバシーポリシー',
    footer: '© 2026 Voxa Social Inc. All rights reserved.'
  },
  ko: {
    beta: '2026 프라이빗 베타',
    navHow: '작동 방식',
    navMonetization: '수익 창출',
    navLiveApp: '라이브 앱 체험',
    navCta: '사전 예약하기',
    badge: '전체 영상을 보기 위한 "프로필 링크"는 이제 끝',
    heroTitle1: '피드의 빠른 속도감,',
    heroTitle2: '롱폼 영상의 깊은 몰입감.',
    heroSub: 'Voxa는 사진, 사이드 상태 업데이트, 릴스와 몰입형 4K 플레이어, 다이렉트 채팅, 3중 수익화를 하나로 결합했습니다.',
    ctaPrimary: 'VIP 대기자 명단 등록',
    ctaOpenApp: '앱 프로토타입 열기',
    creatorsJoined: '1,420명 이상의 크리에이터가 이미 @핸들을 선점했습니다',
    demoCinemaActive: '시네마 모드 활성 • 4K HDR',
    demoFeedActive: '하이브리드 피드 • 탐색 모드',
    demoClipTag: '클립 • 0:45',
    demoClipTitle: '스튜디오 장비를 뛰어넘은 40달러짜리 마이크 리뷰...',
    demoWatchFull: '전체 영상 보기 (14:20)',
    demoHint: '위 버튼을 클릭하면 실제 비디오 플레이어로 즉시 전환됩니다.',
    demoResumed: '04:18 지점부터 바로 이어서 재생됨',
    demoStat1Label: '챕터 구성',
    demoStat1Val: '5개 주제',
    demoStat2Label: '영상 속 스토어',
    demoStat2Val: '3개 상품',
    demoStat3Label: '비하인드 컷',
    demoStat3Val: '8장 사진',
    pillarsTitle: '두 개의 세계, 제로의 마찰.',
    pillarsSub: '크리에이터가 팬덤을 두 플랫폼으로 나눌 필요가 없습니다.',
    p1Title: '네이티브 클립 → 풀영상 퍼널',
    p1Desc: '피드의 모든 숏폼 클립에서 정확한 초의 전체 영상을 바로 열 수 있습니다.',
    p2Title: '사이드 상태 바 + 다이렉트 통합',
    p2Desc: '화면 왼쪽 사이드바에서 실시간 상태를 확인하고 채팅으로 바로 답장하세요.',
    p3Title: '3중 수익화 구조',
    p3Desc: '조회수 광고 수익, 월간 멤버십 구독료, 플레이어 내 상품 쇼케이스.',
    calcBadge: '크리에이터 수익 시뮬레이터',
    calcTitle: '통합 콘텐츠의 예상 월 수익을 확인하세요',
    calcViewsLabel: '월간 조회수',
    calcMembersLabel: '유료 클럽 구독자 수 ($5/월)',
    calcEstTitle: '예상 월간 총수익',
    calcPerMonth: '/월',
    calcRow1: 'AdSense 및 영상 수익',
    calcRow2: '클럽 (크리에이터 90% 정산)',
    calcRow3: '스토어 및 제휴 수익',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: '파운더 배치 • 선착순 한정',
    waitTitle: '출시 전에 나만의 @핸들을 선점하세요',
    waitSub: '초기 승인 크리에이터에게는 첫 6개월간 수수료 0% 혜택을 드립니다.',
    roleCreator: '크리에이터로 참여',
    roleViewer: '시청 및 팔로우하기',
    emailLabel: '이메일 주소',
    emailPlaceholder: 'you@example.com',
    handleLabel: '희망 @핸들 (선택사항)',
    handlePlaceholder: '@yourname',
    submitBtn: '사전 액세스 신청하기',
    submittingBtn: '자리 예약 중...',
    successTitle: 'VIP 대기자 명단 등록 완료!',
    successDesc: '신청 정보가 정상 접수되었습니다. 현재 대기 순번은 #1,421번입니다.',
    copyBtn: '친구 초대하고 순위 올리기',
    copiedBtn: '링크가 복사되었습니다!',
    anotherBtn: '다른 계정 추가 등록',
    errorMsg: '지금 전송할 수 없습니다. 다시 시도해 주세요.',
    terms: '이용약관',
    privacy: '개인정보 처리방침',
    footer: '© 2026 Voxa Social Inc. All rights reserved.'
  }
};

const DEMO_VIDEO_URL =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';

const INITIAL_STORIES = [
  {
    id: 's1',
    user: 'lucasrocha.tech',
    name: 'Lucas Rocha',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80',
    time: '12 min',
    isLive: true,
    caption: 'Testando o setup de áudio 4K antes de soltar o vídeo completo!'
  },
  {
    id: 's2',
    user: 'camila.films',
    name: 'Camila Martins',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80',
    time: '1 h',
    isLive: false,
    caption: 'Bastidores da gravação em Tóquio — episódio novo às 20h'
  },
  {
    id: 's3',
    user: 'voxa.oficial',
    name: 'Voxa Oficial',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    time: '3 h',
    isLive: false,
    caption: 'Novidade no Voxa: agora você acompanha Status pela barra lateral!'
  },
  {
    id: 's4',
    user: 'rafa.design',
    name: 'Rafael Costa',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80',
    time: '5 h',
    isLive: false,
    caption: 'Novo pack de presets disponível na minha loja do Voxa'
  }
];

const INITIAL_REELS = [
  {
    id: 'r1',
    user: '@lucasrocha.tech',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    title: 'O microfone de R$ 200 que humilhou o modelo de R$ 2.500 no teste cego!',
    audio: 'Áudio original • lucasrocha.tech',
    likes: 24800,
    comments: '642',
    fullVideoTitle: 'Comparativo Definitivo: Microfones Baratos vs Estúdio Profissional (4K)',
    fullDuration: '14:20',
    timestamp: '04:18'
  },
  {
    id: 'r2',
    user: '@camila.films',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    title: 'Como iluminar qualquer cena noturna usando apenas uma luz de bolso',
    audio: 'Night City Vibes • Voxa Audio',
    likes: 51200,
    comments: '1.120',
    fullVideoTitle: 'Masterclass de Iluminação Cinematográfica com Baixo Orçamento',
    fullDuration: '22:05',
    timestamp: '08:42'
  }
];

const INITIAL_CHATS = [
  {
    id: 'c1',
    user: 'lucasrocha.tech',
    name: 'Lucas Rocha',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    online: true,
    unread: 2,
    messages: [
      { id: 1, sender: 'them', text: 'E aí! Viu o corte novo que postei agora pouco no Voxa?', time: '14:10' },
      { id: 2, sender: 'them', text: 'Coloquei o botão direto pro vídeo 4K no minuto 04:18.', time: '14:11' }
    ]
  },
  {
    id: 'c2',
    user: 'camila.films',
    name: 'Camila Martins',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    online: true,
    unread: 0,
    messages: [
      { id: 1, sender: 'me', text: 'A fotografia daquele episódio ficou surreal!', time: 'Ontem' },
      { id: 2, sender: 'them', text: 'Obrigada!! Já subi os bastidores na aba do Clube.', time: 'Ontem' }
    ]
  },
  {
    id: 'c3',
    user: 'rafa.design',
    name: 'Rafael Costa',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    online: false,
    unread: 0,
    messages: [
      { id: 1, sender: 'them', text: 'Bora gravar uma collab semana que vem?', time: 'Seg' }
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
      // ignora erros de quota
    }
  }, [key, state]);

  return [state, setState];
}

function VoxaLogo({ dark = false }) {
  return (
    <div className="flex items-center gap-2.5 shrink-0 select-none">
      <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 via-teal-500 to-emerald-500 p-0.5 shadow-md shadow-blue-600/20">
        <div
          className={`w-full h-full rounded-[10px] flex items-center justify-center ${
            dark ? 'bg-slate-950' : 'bg-white'
          }`}
        >
          <svg
            viewBox="0 0 32 32"
            className="w-5 h-5"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="voxaGrad" x1="2" y1="4" x2="30" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="50%" stopColor="#0D9488" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
            </defs>
            <path
              d="M5 7L14.5 25.5C15.1 26.7 16.9 26.7 17.5 25.5L27 7H21.8L16 18.6L10.2 7H5Z"
              fill="url(#voxaGrad)"
            />
            <circle cx="16" cy="8.5" r="2.6" fill="#10B981" />
          </svg>
        </div>
      </div>
      <div className="flex items-baseline">
        <span className="text-xl font-black tracking-tight bg-gradient-to-r from-blue-600 via-teal-500 to-emerald-500 bg-clip-text text-transparent">
          voxa
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 ml-0.5" />
      </div>
    </div>
  );
}

function LegalModal({ type, onClose }) {
  if (!type) return null;
  const isTerms = type === 'terms';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white text-slate-900 max-w-xl w-full rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2 font-extrabold text-base">
            {isTerms ? (
              <FileText className="w-5 h-5 text-blue-600" />
            ) : (
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
            )}
            <span>{isTerms ? 'Termos de Uso — Voxa' : 'Política de Privacidade — Voxa'}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-200/70 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed text-left">
          {isTerms ? (
            <>
              <p className="font-semibold text-slate-900">1. Aceitação e Acesso Antecipado (Beta 2026)</p>
              <p>
                Ao reservar seu @usuário ou utilizar o ambiente de testes do Voxa Social Inc., você concorda com estes Termos. O acesso antecipado é pessoal e garante prioridade na ativação de recursos de monetização.
              </p>
              <p className="font-semibold text-slate-900">2. Propriedade Intelectual e Conteúdo</p>
              <p>
                Os criadores mantêm 100% dos direitos autorais sobre os vídeos curtos (Clips/Reels), vídeos longos em 4K, fotos e transmissões ao vivo publicados na plataforma.
              </p>
              <p className="font-semibold text-slate-900">3. Monetização, Clube de Membros e Loja</p>
              <p>
                Os criadores aprovados no Lote Fundador contam com isenção de taxa administrativa sobre assinaturas do Clube de Membros e vendas na vitrine integrada durante os primeiros 6 meses após o lançamento oficial.
              </p>
            </>
          ) : (
            <>
              <p className="font-semibold text-slate-900">1. Coleta Mínima de Dados (LGPD / GDPR)</p>
              <p>
                Na fase de Lista de Espera VIP, coletamos apenas seu endereço de e-mail, perfil de interesse (criador ou espectador) e sugestão de @arroba para reservar sua posição na fila e enviar convites de acesso.
              </p>
              <p className="font-semibold text-slate-900">2. Uso e Proteção das Informações</p>
              <p>
                Seus dados nunca são vendidos ou compartilhados com corretores de anúncios externos. Você pode solicitar a exclusão definitiva do seu cadastro a qualquer momento respondendo aos nossos e-mails oficiais.
              </p>
              <p className="font-semibold text-slate-900">3. Armazenamento Local no Protótipo</p>
              <p>
                As interações realizadas no modo "Testar App Ao Vivo" ficam salvas apenas localmente no seu próprio navegador (localStorage) para melhorar sua experiência de demonstração.
              </p>
            </>
          )}
        </div>

        <div className="px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-500 text-white text-xs font-bold cursor-pointer"
          >
            Entendi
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
  const [sideDockOpen, setSideDockOpen] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  // Dados persistentes no navegador (localStorage)
  const [currentUser, setCurrentUser] = useLocalState('voxa_user_v1', {
    name: 'Marcelo Pinto',
    handle: '@marcelo.voxa',
    bio: 'Criador e fundador testando o futuro do vídeo social no Voxa.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  });

  const [stories, setStories] = useLocalState('voxa_stories_v1', INITIAL_STORIES);
  const [reels, setReels] = useLocalState('voxa_reels_v1', INITIAL_REELS);
  const [chats, setChats] = useLocalState('voxa_chats_v1', INITIAL_CHATS);
  const [likedIds, setLikedIds] = useLocalState('voxa_likes_v1', {});

  const [showDirect, setShowDirect] = useState(false);
  const [selectedChatId, setSelectedChatId] = useState('c1');
  const [chatInput, setChatInput] = useState('');

  // Modal de Publicação / Edição de Conta
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [postType, setPostType] = useState('status');
  const [newPostText, setNewPostText] = useState('');
  const [editingProfile, setEditingProfile] = useState(false);
  const [tempName, setTempName] = useState(currentUser.name);
  const [tempHandle, setTempHandle] = useState(currentUser.handle);

  const [reelIdx, setReelIdx] = useState(0);
  const [cinemaVideo, setCinemaVideo] = useState(reels[0] || INITIAL_REELS[0]);

  const totalUnread = chats.reduce((acc, c) => acc + c.unread, 0);
  const activeChat = chats.find((c) => c.id === selectedChatId) || chats[0];

  const handlePublishContent = (e) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    if (postType === 'status') {
      const newStatus = {
        id: `s-${Date.now()}`,
        user: currentUser.handle.replace('@', ''),
        name: currentUser.name,
        avatar: currentUser.avatar,
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
        time: 'Agora',
        isLive: true,
        caption: newPostText.trim()
      };
      setStories((prev) => [newStatus, ...prev]);
    } else {
      const newReel = {
        id: `r-${Date.now()}`,
        user: currentUser.handle.startsWith('@') ? currentUser.handle : `@${currentUser.handle}`,
        avatar: currentUser.avatar,
        image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80',
        videoUrl: DEMO_VIDEO_URL,
        title: newPostText.trim(),
        audio: `Áudio original • ${currentUser.handle}`,
        likes: 1,
        comments: '0',
        fullVideoTitle: `${newPostText.trim()} — Episódio Completo 4K`,
        fullDuration: '12:40',
        timestamp: '01:15'
      };
      setReels((prev) => [newReel, ...prev]);
      setReelIdx(0);
    }

    setNewPostText('');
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
          avatar: story.avatar,
          online: true,
          unread: 0,
          messages: [msgObj]
        },
        ...prev
      ];
    });

    setStoryReply('');
    setStoryToast(`Resposta enviada no Direct para @${story.user}`);
    setTimeout(() => {
      setStoryToast('');
      setActiveStoryIndex(null);
    }, 1200);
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
                    text: 'Recebido aqui no Direct do Voxa! Mensagem salva no seu navegador 💙💚',
                    time: 'Agora'
                  }
                ]
              }
            : c
        )
      );
    }, 800);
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

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      {/* Barra Superior Azul + Verde */}
      <div className="bg-gradient-to-r from-blue-600 via-teal-600 to-emerald-600 px-4 py-2 text-xs flex items-center justify-between text-white">
        <span className="font-bold flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> Voxa App • Dados salvos automaticamente neste navegador
        </span>
        <button
          onClick={onBackToLanding}
          className="px-3 py-1 rounded-full bg-black/25 hover:bg-black/40 font-semibold transition cursor-pointer"
        >
          ← Voltar para Landing Page
        </button>
      </div>

      {/* Container Responsivo */}
      <div className="flex-1 max-w-4xl w-full mx-auto bg-slate-950 border-x border-slate-800 flex flex-col relative overflow-hidden">
        {activeTab !== 'reels' && (
          <header className="px-4 h-14 border-b border-slate-800/90 flex items-center justify-between bg-slate-950/95 backdrop-blur-md sticky top-0 z-20">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSideDockOpen((prev) => !prev)}
                title={sideDockOpen ? 'Ocultar Status Laterais' : 'Mostrar Status Laterais'}
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-teal-400 hover:border-emerald-500 transition cursor-pointer"
              >
                {sideDockOpen ? (
                  <PanelLeftClose className="w-4 h-4" />
                ) : (
                  <PanelLeftOpen className="w-4 h-4" />
                )}
              </button>
              <VoxaLogo dark />
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => setShowCreateModal(true)}
                className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 text-white hover:opacity-95 cursor-pointer transition"
              >
                <PlusSquare className="w-3.5 h-3.5" />
                <span>Publicar</span>
              </button>
              <button
                onClick={() => setActiveTab('reels')}
                className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-900 border border-slate-700 text-slate-200 hover:border-emerald-500 cursor-pointer transition"
              >
                Reels
              </button>
              <button
                onClick={() => setShowDirect(true)}
                aria-label="Abrir Direct"
                className="relative p-2 rounded-full hover:bg-slate-900 transition cursor-pointer"
              >
                <Send className="w-5 h-5 text-white" />
                {totalUnread > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 text-[10px] font-bold flex items-center justify-center">
                    {totalUnread}
                  </span>
                )}
              </button>
            </div>
          </header>
        )}

        {/* FEED COM BARRA LATERAL DE STATUS */}
        {activeTab === 'feed' && (
          <div className="flex-1 flex overflow-hidden pb-14 relative">
            {sideDockOpen && (
              <aside className="w-24 sm:w-52 shrink-0 border-r border-slate-800/90 bg-slate-900/50 backdrop-blur-md p-2.5 sm:p-3.5 overflow-y-auto space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-teal-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="hidden sm:inline">Status & Lives</span>
                    <span className="sm:hidden">Status</span>
                  </span>
                </div>

                <div className="space-y-2.5">
                  {stories.map((story, idx) => (
                    <button
                      key={story.id}
                      onClick={() => setActiveStoryIndex(idx)}
                      className="w-full group relative rounded-2xl overflow-hidden border border-slate-800 hover:border-emerald-400 transition text-left cursor-pointer bg-slate-900 shadow-sm"
                    >
                      <div className="relative h-24 sm:h-28 w-full">
                        <img
                          src={story.image}
                          alt={story.name}
                          className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                        <div className="absolute top-2 left-2 p-[2px] rounded-full bg-gradient-to-tr from-blue-600 to-emerald-400">
                          <img
                            src={story.avatar}
                            alt={story.name}
                            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border border-slate-950"
                          />
                        </div>

                        {story.isLive && (
                          <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-gradient-to-r from-blue-600 to-emerald-500 text-[8px] sm:text-[9px] font-extrabold uppercase tracking-wider">
                            LIVE
                          </span>
                        )}

                        <div className="absolute bottom-1.5 left-2 right-2">
                          <p className="text-[10px] sm:text-xs font-bold text-white truncate">
                            {story.user.split('.')[0]}
                          </p>
                          <p className="hidden sm:block text-[10px] text-slate-300 truncate">
                            {story.caption}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </aside>
            )}

            {/* FEED PRINCIPAL */}
            <div className="flex-1 overflow-y-auto divide-y divide-slate-800/80">
              {reels.map((item) => {
                const isLiked = !!likedIds[item.id];
                const displayLikes =
                  typeof item.likes === 'number'
                    ? formatLikes(item.likes + (isLiked ? 1 : 0))
                    : item.likes;

                return (
                  <article key={item.id} className="p-4 sm:p-6 space-y-3 max-w-xl mx-auto">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={item.avatar}
                          alt={item.user}
                          className="w-9 h-9 rounded-full object-cover ring-2 ring-teal-500/40"
                        />
                        <div>
                          <p className="text-xs font-bold text-white">{item.user}</p>
                          <p className="text-[11px] text-slate-400">Corte em Vídeo • Clique para expandir</p>
                        </div>
                      </div>
                      <button
                        onClick={() =>
                          openChatWithUser(item.user.replace('@', ''), item.user, item.avatar)
                        }
                        className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold cursor-pointer"
                      >
                        Mensagem
                      </button>
                    </div>

                    <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-black">
                      <video
                        src={item.videoUrl}
                        poster={item.image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                        <p className="text-xs sm:text-sm font-semibold text-white line-clamp-2">
                          {item.title}
                        </p>
                        <button
                          onClick={() => openFullVideoFromReel(item)}
                          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-500 hover:opacity-95 text-white text-[11px] font-bold shadow-lg cursor-pointer transition"
                        >
                          <Play className="w-3 h-3 fill-white" />
                          Completo ({item.fullDuration})
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1 text-slate-300">
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() =>
                            setLikedIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                          }
                          className="flex items-center gap-1 text-xs cursor-pointer"
                        >
                          <Heart
                            className={`w-5 h-5 ${
                              isLiked ? 'text-emerald-400 fill-emerald-400' : ''
                            }`}
                          />
                          <span>{displayLikes}</span>
                        </button>
                        <button
                          onClick={() => openFullVideoFromReel(item)}
                          className="flex items-center gap-1 text-xs cursor-pointer"
                        >
                          <MessageCircle className="w-5 h-5" />
                          <span>{item.comments}</span>
                        </button>
                        <button
                          onClick={() =>
                            openChatWithUser(item.user.replace('@', ''), item.user, item.avatar)
                          }
                          className="cursor-pointer"
                        >
                          <Send className="w-5 h-5" />
                        </button>
                      </div>
                      <Bookmark className="w-5 h-5" />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* REELS */}
        {activeTab === 'reels' && (
          <div className="flex-1 relative bg-black flex flex-col justify-between overflow-hidden pb-16">
            <video
              key={reels[reelIdx].videoUrl}
              src={reels[reelIdx].videoUrl}
              poster={reels[reelIdx].image}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/90 pointer-events-none" />

            <div className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-2.5 p-1.5 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/15">
              {stories.map((story, idx) => (
                <button
                  key={story.id}
                  onClick={() => setActiveStoryIndex(idx)}
                  title={`Ver Status de ${story.name}`}
                  className="relative p-[2px] rounded-full bg-gradient-to-tr from-blue-600 to-emerald-400 hover:scale-110 transition cursor-pointer"
                >
                  <img
                    src={story.avatar}
                    alt={story.name}
                    className="w-9 h-9 rounded-full object-cover border border-slate-950"
                  />
                  {story.isLive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-slate-950" />
                  )}
                </button>
              ))}
            </div>

            <div className="relative z-10 p-4 flex items-center justify-between">
              <span className="font-extrabold text-lg">Reels</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMuted((prev) => !prev)}
                  className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white cursor-pointer"
                  title={isMuted ? 'Ativar som' : 'Silenciar'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setReelIdx((prev) => (prev + 1) % reels.length)}
                  className="px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold cursor-pointer"
                >
                  Próximo Reel ↓
                </button>
                <button
                  onClick={() => setShowDirect(true)}
                  className="p-2 rounded-full bg-white/15 backdrop-blur-md cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative z-10 p-4 pl-16 flex items-end justify-between gap-3">
              <div className="space-y-2.5 flex-1">
                <div className="flex items-center gap-2">
                  <img
                    src={reels[reelIdx].avatar}
                    alt="Avatar"
                    className="w-8 h-8 rounded-full border border-emerald-400"
                  />
                  <span className="text-xs font-bold">{reels[reelIdx].user}</span>
                  <span className="px-2 py-0.5 rounded border border-white/40 text-[10px] font-semibold">
                    Seguir
                  </span>
                </div>
                <p className="text-xs text-slate-100 leading-snug">
                  {reels[reelIdx].title}
                </p>
                <button
                  onClick={() => openFullVideoFromReel(reels[reelIdx])}
                  className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-500 text-xs font-extrabold flex items-center justify-center gap-2 shadow-lg cursor-pointer transition"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  Assistir completo ({reels[reelIdx].fullDuration}) • Ir para {reels[reelIdx].timestamp}
                </button>
                <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
                  <Music2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{reels[reelIdx].audio}</span>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 pb-2">
                <button
                  onClick={() =>
                    setLikedIds((prev) => ({
                      ...prev,
                      [reels[reelIdx].id]: !prev[reels[reelIdx].id]
                    }))
                  }
                  className="flex flex-col items-center gap-1 cursor-pointer"
                >
                  <Heart
                    className={`w-7 h-7 ${
                      likedIds[reels[reelIdx].id]
                        ? 'text-emerald-400 fill-emerald-400'
                        : 'text-white'
                    }`}
                  />
                  <span className="text-[11px] font-semibold">
                    {formatLikes(
                      (typeof reels[reelIdx].likes === 'number' ? reels[reelIdx].likes : 24800) +
                        (likedIds[reels[reelIdx].id] ? 1 : 0)
                    )}
                  </span>
                </button>
                <div className="flex flex-col items-center gap-1">
                  <MessageCircle className="w-7 h-7" />
                  <span className="text-[11px] font-semibold">{reels[reelIdx].comments}</span>
                </div>
                <button
                  onClick={() => setShowDirect(true)}
                  className="flex flex-col items-center gap-1 cursor-pointer"
                >
                  <Send className="w-6 h-6" />
                  <span className="text-[11px]">Enviar</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CINEMA */}
        {activeTab === 'cinema' && (
          <div className="flex-1 overflow-y-auto pb-20 bg-slate-950">
            <div className="relative aspect-video bg-black">
              <video
                key={cinemaVideo.videoUrl}
                src={cinemaVideo.videoUrl}
                poster={cinemaVideo.image}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain bg-black"
              />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                <button
                  onClick={() => setActiveTab('feed')}
                  className="pointer-events-auto px-2.5 py-1 rounded-lg bg-black/75 text-xs flex items-center gap-1 cursor-pointer border border-white/15"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Feed
                </button>
                <span className="px-2.5 py-0.5 rounded bg-gradient-to-r from-blue-600 to-emerald-500 text-white text-[10px] font-bold shadow">
                  Retomado em {cinemaVideo.timestamp} • 4K
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-6 space-y-4 max-w-2xl mx-auto">
              <h2 className="text-base sm:text-lg font-bold leading-snug">{cinemaVideo.fullVideoTitle}</h2>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={cinemaVideo.avatar}
                    alt="Creator"
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-xs font-bold">{cinemaVideo.user}</p>
                    <p className="text-[11px] text-slate-400">482 mil inscritos</p>
                  </div>
                </div>
                <button className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 text-white text-xs font-bold">
                  Inscrito
                </button>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <p className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5" /> Produtos citados neste vídeo
                </p>
                <div className="flex items-center justify-between text-xs bg-black/50 p-2.5 rounded-xl">
                  <span>Microfone Condensador USB Pro</span>
                  <span className="font-bold text-white">R$ 199,90</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PERFIL EDITÁVEL */}
        {activeTab === 'profile' && (
          <div className="flex-1 overflow-y-auto pb-20 p-4 sm:p-6 space-y-5 max-w-xl mx-auto w-full">
            <div className="flex items-center gap-4">
              <div className="p-[2.5px] rounded-full bg-gradient-to-tr from-blue-600 to-emerald-500">
                <img
                  src={currentUser.avatar}
                  alt="Perfil"
                  className="w-16 h-16 rounded-full object-cover border-2 border-slate-950"
                />
              </div>
              <div className="flex-1 grid grid-cols-3 text-center text-xs">
                <div>
                  <p className="font-extrabold text-sm">{reels.length}</p>
                  <p className="text-slate-400">Vídeos</p>
                </div>
                <div>
                  <p className="font-extrabold text-sm">482K</p>
                  <p className="text-slate-400">Seguidores</p>
                </div>
                <div>
                  <p className="font-extrabold text-sm text-emerald-400">1.2K</p>
                  <p className="text-slate-400">Membros</p>
                </div>
              </div>
            </div>

            {editingProfile ? (
              <form onSubmit={handleSaveProfile} className="space-y-3 bg-slate-900 p-4 rounded-2xl border border-slate-800">
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Seu Nome</label>
                  <input
                    type="text"
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Seu @arroba</label>
                  <input
                    type="text"
                    value={tempHandle}
                    onChange={(e) => setTempHandle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-500 text-xs font-bold cursor-pointer"
                  >
                    Salvar Perfil
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingProfile(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-xs cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-bold text-sm">
                    {currentUser.name}{' '}
                    <span className="text-emerald-400 font-normal">{currentUser.handle}</span>
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">{currentUser.bio}</p>
                </div>
                <button
                  onClick={() => {
                    setTempName(currentUser.name);
                    setTempHandle(currentUser.handle);
                    setEditingProfile(true);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold hover:border-emerald-500 cursor-pointer shrink-0"
                >
                  Editar Perfil
                </button>
              </div>
            )}

            <div className="grid grid-cols-3 gap-1">
              {[...stories, ...reels].map((p, i) => (
                <div key={i} className="aspect-square bg-slate-900 overflow-hidden">
                  <img src={p.image} alt="Grid" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Bar */}
        <nav className="h-14 border-t border-slate-800 bg-slate-950 flex items-center justify-around px-2 absolute bottom-0 inset-x-0 z-20">
          <button
            onClick={() => setActiveTab('feed')}
            className={`p-2 cursor-pointer ${activeTab === 'feed' ? 'text-blue-500' : 'text-slate-500'}`}
          >
            <Home className="w-6 h-6" />
          </button>
          <button
            onClick={() => setActiveTab('reels')}
            className={`p-2 cursor-pointer ${activeTab === 'reels' ? 'text-teal-400' : 'text-slate-500'}`}
          >
            <Clapperboard className="w-6 h-6" />
          </button>
          <button
            onClick={() => setActiveTab('cinema')}
            className={`p-2 cursor-pointer ${activeTab === 'cinema' ? 'text-emerald-400' : 'text-slate-500'}`}
          >
            <Film className="w-6 h-6" />
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`p-2 cursor-pointer ${activeTab === 'profile' ? 'text-blue-400' : 'text-slate-500'}`}
          >
            <User className="w-6 h-6" />
          </button>
        </nav>

        {/* MODAL PUBLICAR NOVO CORTE OU STATUS */}
        {showCreateModal && (
          <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <form
              onSubmit={handlePublishContent}
              className="bg-slate-900 border border-slate-700 rounded-3xl max-w-md w-full p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm">Criar no Voxa como {currentUser.handle}</h3>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="p-1 rounded-full hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-950">
                <button
                  type="button"
                  onClick={() => setPostType('status')}
                  className={`py-2 rounded-lg text-xs font-bold cursor-pointer ${
                    postType === 'status'
                      ? 'bg-gradient-to-r from-blue-600 to-emerald-500 text-white'
                      : 'text-slate-400'
                  }`}
                >
                  Status Lateral
                </button>
                <button
                  type="button"
                  onClick={() => setPostType('reel')}
                  className={`py-2 rounded-lg text-xs font-bold cursor-pointer ${
                    postType === 'reel'
                      ? 'bg-gradient-to-r from-blue-600 to-emerald-500 text-white'
                      : 'text-slate-400'
                  }`}
                >
                  Corte + Vídeo 4K
                </button>
              </div>

              <textarea
                rows="3"
                required
                value={newPostText}
                onChange={(e) => setNewPostText(e.target.value)}
                placeholder={
                  postType === 'status'
                    ? 'Escreva uma atualização para aparecer na barra lateral...'
                    : 'Título do seu corte de vídeo...'
                }
                className="w-full rounded-2xl bg-slate-950 border border-slate-700 p-3 text-xs text-white focus:outline-none focus:border-emerald-500"
              />

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-500 text-xs font-extrabold text-white cursor-pointer"
              >
                Publicar Agora
              </button>
            </form>
          </div>
        )}

        {/* MODAL STATUS */}
        {activeStoryIndex !== null && (
          <div className="absolute inset-0 z-40 bg-black flex flex-col justify-between p-4">
            <img
              src={stories[activeStoryIndex].image}
              alt="Story"
              className="absolute inset-0 w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/85" />

            <div className="relative z-10 space-y-3 max-w-md w-full mx-auto">
              <div className="flex gap-1">
                {stories.map((_, idx) => (
                  <div key={idx} className="h-1 flex-1 rounded-full bg-white/30 overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        idx <= activeStoryIndex
                          ? 'w-full bg-gradient-to-r from-blue-500 to-emerald-400'
                          : 'w-0'
                      }`}
                    />
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src={stories[activeStoryIndex].avatar}
                    alt="Avatar"
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-xs font-bold">
                    {stories[activeStoryIndex].user}
                  </span>
                  <span className="text-[11px] text-slate-300">
                    {stories[activeStoryIndex].time}
                  </span>
                </div>
                <button
                  onClick={() => setActiveStoryIndex(null)}
                  className="p-1.5 rounded-full bg-black/50 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="relative z-10 flex-1 flex">
              <div
                onClick={() =>
                  setActiveStoryIndex((prev)
