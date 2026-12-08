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
  QrCode,
  Wallet,
  LogOut,
  LogIn
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from './supabaseClient';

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
    ctaOpenApp: 'Entrar na Plataforma',
    creatorsJoined: '1.420+ criadores e estúdios na rede Voxa',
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
    p3Title: 'Economia Tripla & Repasse Pix',
    p3Desc: 'Combine receita de mídia (AdSense), recorrência no Clube de Membros (90% direto via Pix) e vitrine de produtos.',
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
    submittingBtn: 'Gravando no banco de dados...',
    successTitle: 'Reserva confirmada com sucesso',
    successDesc: 'Seu registro foi salvo oficialmente no banco de dados do Voxa.',
    copyBtn: 'Compartilhar convite',
    copiedBtn: 'Link copiado',
    anotherBtn: 'Novo registro',
    errorMsg: 'Falha ao registrar. Verifique se este e-mail já não está cadastrado.',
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
    ctaOpenApp: 'Launch Platform',
    creatorsJoined: '1,420+ creators and studios on Voxa',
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
    submittingBtn: 'Saving to database...',
    successTitle: 'Reservation confirmed',
    successDesc: 'Your request has been saved to the Voxa database.',
    copyBtn: 'Share invite link',
    copiedBtn: 'Link copied',
    anotherBtn: 'New registration',
    errorMsg: 'Registration failed. This email may already be registered.',
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    footer: '© 2026 Voxa Social Inc. All rights reserved.'
  }
};

const DEMO_VIDEO_URL =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';

function extractYouTubeId(url) {
  if (!url) return null;
  const regExp =
    /(?:youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.trim().match(regExp);
  return match ? match[1] : null;
}

const FALLBACK_STORIES = [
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
  }
];

const FALLBACK_REELS = [
  {
    id: 'r1',
    creatorId: null,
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
    creatorId: null,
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

function VoxaLogo({ dark = false }) {
  const mainColor = dark ? '#FFFFFF' : '#090D16';

  return (
    <svg
      viewBox="0 0 176 48"
      className="h-7 w-auto select-none shrink-0"
      aria-label="Voxa"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3 10.5C11 10.5 16.5 15.5 22.5 25.5L32.5 10.5H24.5L21 16.2C17.2 11.5 11.5 10.5 3 10.5Z"
        fill="#DC2626"
      />
      <path
        d="M10.5 18.5L22.5 40.5L40 10.5H32.2L22.5 27.5L16.5 18.5H10.5Z"
        fill={mainColor}
      />
      <circle cx="61" cy="26" r="12.5" stroke={mainColor} strokeWidth="6.5" />
      <path
        d="M84 13.5L108 38.5M108 13.5L84 38.5"
        stroke={mainColor}
        strokeWidth="6.5"
        strokeLinecap="butt"
      />
      <circle cx="131" cy="26" r="12.5" stroke={mainColor} strokeWidth="6.5" />
      <path d="M143.5 13.5V38.5" stroke={mainColor} strokeWidth="6.5" />
    </svg>
  );
}

// Modal de Autenticação Real (Login / Cadastro)
function AuthModal({ onClose, onAuthSuccess }) {
  const [mode, setMode] = useState('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [handle, setHandle] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!supabase) {
      setErrorMsg('Banco de dados não configurado nas variáveis de ambiente.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      if (mode === 'signup') {
        const cleanHandle = handle.trim().startsWith('@')
          ? handle.trim().toLowerCase()
          : `@${handle.trim().toLowerCase()}`;

        if (cleanHandle.length < 3) {
          throw new Error('Escolha um @usuário com pelo menos 2 caracteres.');
        }

        const { data: authData, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password
        });

        if (signUpError) throw signUpError;

        if (authData?.user) {
          const { error: profileError } = await supabase.from('profiles').insert({
            id: authData.user.id,
            handle: cleanHandle,
            display_name: displayName.trim() || cleanHandle.replace('@', ''),
            is_verified: true
          });

          if (profileError) {
            if (profileError.code === '23505') {
              throw new Error('Este @usuário já está em uso. Escolha outro identificador.');
            }
            throw profileError;
          }

          onAuthSuccess();
          onClose();
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password
        });
        if (signInError) throw signInError;
        onAuthSuccess();
        onClose();
      }
    } catch (err) {
      setErrorMsg(err.message || 'Erro na autenticação. Verifique os dados.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0D1322] border border-slate-700 text-white max-w-md w-full rounded-2xl overflow-hidden shadow-2xl">
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-[#090D16]">
          <VoxaLogo dark />
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-950 border border-slate-800">
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMsg('');
              }}
              className={`py-2 rounded-lg text-xs font-bold cursor-pointer transition ${
                mode === 'signup' ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Criar Canal
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg('');
              }}
              className={`py-2 rounded-lg text-xs font-bold cursor-pointer transition ${
                mode === 'login' ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Entrar na Conta
            </button>
          </div>

          {mode === 'signup' && (
            <>
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Nome de Exibição / Estúdio
                </label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Ex: Marcelo Pinto"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  @arroba exclusivo na plataforma
                </label>
                <input
                  type="text"
                  required
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder="@seucanal"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">E-mail</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nome@dominio.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-red-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">
              Senha (mínimo 6 caracteres)
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-red-500"
            />
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-950/60 border border-red-800 text-xs text-red-300">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : mode === 'signup' ? (
              'Criar Conta e Reservar @arroba'
            ) : (
              'Acessar Meu Canal'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

// Modal de Checkout Pix com QR Code
function PixCheckoutModal({ item, onClose, onConfirm }) {
  const [copiedPix, setCopiedPix] = useState(false);
  const [confirming, setConfirming] = useState(false);

  if (!item) return null;

  const pixPayload = `00020126580014BR.GOV.BCB.PIX0136voxa-split-${item.id}-20265204000053039865405${item.price.toFixed(
    2
  )}5802BR5915VOXA SOCIAL INC6009SAO PAULO62070503***6304E2CA`;

  const handleCopyPix = () => {
    navigator.clipboard?.writeText(pixPayload);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2500);
  };

  const handleSimulateConfirmation = () => {
    setConfirming(true);
    setTimeout(() => {
      setConfirming(false);
      onConfirm(item);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0D1322] border border-slate-700 text-white max-w-md w-full rounded-2xl overflow-hidden shadow-2xl">
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-[#090D16]">
          <div className="flex items-center gap-2">
            <QrCode className="w-4 h-4 text-red-500" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Checkout Instantâneo • Pix
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-center">
          <div className="space-y-1">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-red-500/15 border border-red-500/30 text-red-400 text-[11px] font-bold">
              {item.tag}
            </span>
            <h3 className="text-base font-bold text-white pt-1">{item.title}</h3>
            <p className="text-xs text-slate-400">
              Recebedor: <span className="text-slate-200 font-semibold">{item.creator}</span> • Split 90/10
            </p>
          </div>

          <div className="py-2">
            <p className="text-3xl font-extrabold font-mono text-white">
              R$ {item.price.toFixed(2).replace('.', ',')}
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">{item.billingNote}</p>
          </div>

          <div className="mx-auto w-44 h-44 bg-white p-3 rounded-2xl shadow-inner flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full fill-slate-950">
              <rect x="6" y="6" width="26" height="26" rx="3" fill="none" stroke="#090D16" strokeWidth="6" />
              <rect x="13" y="13" width="12" height="12" rx="1" />
              <rect x="68" y="6" width="26" height="26" rx="3" fill="none" stroke="#090D16" strokeWidth="6" />
              <rect x="75" y="13" width="12" height="12" rx="1" />
              <rect x="6" y="68" width="26" height="26" rx="3" fill="none" stroke="#090D16" strokeWidth="6" />
              <rect x="13" y="75" width="12" height="12" rx="1" />
              <rect x="42" y="10" width="6" height="6" />
              <rect x="52" y="16" width="6" height="12" />
              <rect x="40" y="34" width="10" height="6" />
              <rect x="10" y="42" width="12" height="6" />
              <rect x="28" y="46" width="6" height="14" />
              <rect x="44" y="44" width="12" height="12" fill="#DC2626" rx="2" />
              <rect x="64" y="42" width="12" height="6" />
              <rect x="82" y="46" width="10" height="10" />
              <rect x="42" y="64" width="8" height="12" />
              <rect x="56" y="70" width="14" height="6" />
              <rect x="76" y="66" width="16" height="8" />
              <rect x="44" y="84" width="12" height="10" />
              <rect x="66" y="82" width="10" height="12" />
              <rect x="82" y="84" width="10" height="10" />
            </svg>
          </div>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={handleCopyPix}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-white flex items-center justify-center gap-2 transition cursor-pointer"
            >
              {copiedPix ? (
                <>
                  <Check className="w-4 h-4 text-red-400" />
                  <span>Código Pix Copia e Cola copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-400" />
                  <span>Copiar código Pix Copia e Cola</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleSimulateConfirmation}
              disabled={confirming}
              className="w-full py-3 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-bold text-white shadow-lg shadow-red-600/20 flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-60"
            >
              {confirming ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Validando liquidação Pix...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirmar Pagamento Pix</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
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
              <FileText className="w-4 h-4 text-red-600" />
            ) : (
              <ShieldCheck className="w-4 h-4 text-red-600" />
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
                Estes Termos regem a reserva de identificadores (@usuário) e a utilização da plataforma Voxa Social Inc.
              </p>
              <p className="font-bold text-slate-900">2. Titularidade e Propriedade Intelectual</p>
              <p>
                Os criadores mantêm integralmente os direitos autorais sobre vídeos curtos, produções em 4K, fotografias e transmissões publicadas em seus canais.
              </p>
              <p className="font-bold text-slate-900">3. Condições Comerciais do Lote Fundador</p>
              <p>
                Canais aprovados no Lote 01 operam com isenção total (0%) da taxa administrativa da plataforma sobre assinaturas do Clube e vendas na vitrine durante os primeiros 6 meses.
              </p>
            </>
          ) : (
            <>
              <p className="font-bold text-slate-900">1. Minimização e Finalidade dos Dados (LGPD / GDPR)</p>
              <p>
                Coletamos apenas os dados necessários para criação de conta e operação dos recursos da plataforma.
              </p>
              <p className="font-bold text-slate-900">2. Segurança e Infraestrutura</p>
              <p>
                Os dados são armazenados com criptografia e políticas de controle de acesso em nível de linha (RLS) no Supabase.
              </p>
            </>
          )}
        </div>

        <div className="px-6 py-3.5 border-t border-slate-200 bg-slate-50/80 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer transition"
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

  const [sessionUser, setSessionUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [publishing, setPublishing] = useState(false);

  const [stories, setStories] = useState(FALLBACK_STORIES);
  const [reels, setReels] = useState(FALLBACK_REELS);
  const [profilesList, setProfilesList] = useState([]);
  const [messagesList, setMessagesList] = useState([]);
  const [likedIds, setLikedIds] = useState({});
  const [subscribedCreators, setSubscribedCreators] = useState({});
  const [pixCheckoutItem, setPixCheckoutItem] = useState(null);
  const [pixToast, setPixToast] = useState('');

  const [showDirect, setShowDirect] = useState(false);
  const [selectedRecipient, setSelectedRecipient] = useState(null);
  const [chatInput, setChatInput] = useState('');

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [postType, setPostType] = useState('reel');
  const [newPostText, setNewPostText] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [urlError, setUrlError] = useState('');

  const [editingProfile, setEditingProfile] = useState(false);
  const [tempName, setTempName] = useState('');
  const [tempBio, setTempBio] = useState('');
  const [tempPixKey, setTempPixKey] = useState('');

  const [reelIdx, setReelIdx] = useState(0);
  const [cinemaVideo, setCinemaVideo] = useState(FALLBACK_REELS[0]);

  const loadLivePlatformData = async () => {
    if (!supabase) return;

    const { data: authData } = await supabase.auth.getUser();
    const currentAuthUser = authData?.user || null;
    setSessionUser(currentAuthUser);

    if (currentAuthUser) {
      const { data: prof } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', currentAuthUser.id)
        .single();
      if (prof) setUserProfile(prof);
    } else {
      setUserProfile(null);
    }

    const { data: dbPosts } = await supabase
      .from('posts')
      .select('*, profiles(handle, display_name, avatar_url, is_verified)')
      .order('created_at', { ascending: false });

    if (dbPosts && dbPosts.length > 0) {
      const formattedPosts = dbPosts.map((p) => ({
        id: p.id,
        creatorId: p.creator_id,
        user: p.profiles?.handle || '@criador',
        displayName: p.profiles?.display_name || 'Criador Voxa',
        verified: p.profiles?.is_verified ?? true,
        category: p.category || 'Produção Original',
        avatar:
          p.profiles?.avatar_url ||
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        image:
          p.thumbnail_url ||
          (p.youtube_id
            ? `https://img.youtube.com/vi/${p.youtube_id}/hqdefault.jpg`
            : 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80'),
        videoUrl: p.video_url || DEMO_VIDEO_URL,
        youtubeId: p.youtube_id,
        title: p.title,
        audio: p.youtube_id
          ? `YouTube Audio • ${p.profiles?.handle || '@voxa'}`
          : `Áudio Original • ${p.profiles?.handle || '@voxa'}`,
        likes: p.likes_count || 0,
        comments: '0',
        fullVideoTitle: `${p.title} — Produção Completa`,
        fullDuration: p.full_duration || '12:40',
        timestamp: p.clip_timestamp || '00:00',
        chapters: FALLBACK_REELS[0].chapters
      }));
      setReels([...formattedPosts, ...FALLBACK_REELS]);
      setCinemaVideo(formattedPosts[0]);
    } else {
      setReels(FALLBACK_REELS);
    }

    const { data: dbStories } = await supabase
      .from('stories')
      .select('*, profiles(handle, display_name, avatar_url, is_verified)')
      .order('created_at', { ascending: false });

    if (dbStories && dbStories.length > 0) {
      const formattedStories = dbStories.map((s) => ({
        id: s.id,
        creatorId: s.creator_id,
        user: (s.profiles?.handle || 'voxa').replace('@', ''),
        name: s.profiles?.display_name || 'Criador',
        verified: s.profiles?.is_verified ?? true,
        avatar:
          s.profiles?.avatar_url ||
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        image: s.media_url,
        time: 'Ao vivo',
        isLive: s.is_live,
        caption: s.caption
      }));
      setStories([...formattedStories, ...FALLBACK_STORIES]);
    } else {
      setStories(FALLBACK_STORIES);
    }

    const { data: allProfiles } = await supabase
      .from('profiles')
      .select('*')
      .limit(20);
    if (allProfiles) {
      setProfilesList(allProfiles);
      if (allProfiles.length > 0 && !selectedRecipient) {
        setSelectedRecipient(allProfiles[0]);
      }
    }

    if (currentAuthUser) {
      const { data: msgs } = await supabase
        .from('messages')
        .select('*')
        .or(`sender_id.eq.${currentAuthUser.id},receiver_id.eq.${currentAuthUser.id}`)
        .order('created_at', { ascending: true });
      if (msgs) setMessagesList(msgs);
    }
  };

  useEffect(() => {
    loadLivePlatformData();

    if (!supabase) return;

    const channel = supabase
      .channel('voxa-realtime-sync')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'posts' }, () => {
        loadLivePlatformData();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'stories' }, () => {
        loadLivePlatformData();
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (payload) => {
        setMessagesList((prev) => [...prev, payload.new]);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleSignOut = async () => {
    if (supabase) await supabase.auth.signOut();
    setSessionUser(null);
    setUserProfile(null);
  };

  const requireLogin = () => {
    if (!sessionUser) {
      setShowAuthModal(true);
      return false;
    }
    return true;
  };

  const handlePublishContent = async (e) => {
    e.preventDefault();
    if (!requireLogin()) return;
    if (!newPostText.trim()) return;
    setUrlError('');
    setPublishing(true);

    try {
      if (postType === 'status') {
        const { error } = await supabase.from('stories').insert({
          creator_id: sessionUser.id,
          media_url:
            'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
          caption: newPostText.trim(),
          is_live: true
        });
        if (error) throw error;
      } else {
        let ytId = null;
        if (youtubeUrl.trim()) {
          ytId = extractYouTubeId(youtubeUrl);
          if (!ytId) {
            setUrlError('Link do YouTube inválido. Cole uma URL de vídeo ou YouTube Shorts.');
            setPublishing(false);
            return;
          }
        }

        const { error } = await supabase.from('posts').insert({
          creator_id: sessionUser.id,
          title: newPostText.trim(),
          category: ytId ? 'YouTube Shorts / Embed' : 'Estúdio Voxa',
          video_url: DEMO_VIDEO_URL,
          youtube_id: ytId,
          thumbnail_url: ytId
            ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
            : 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80',
          full_duration: ytId ? 'YouTube' : '12:40',
          clip_timestamp: '00:00'
        });
        if (error) throw error;
      }

      await loadLivePlatformData();
      setNewPostText('');
      setYoutubeUrl('');
      setShowCreateModal(false);
      setPixToast('Publicado ao vivo no banco de dados do Voxa!');
      setTimeout(() => setPixToast(''), 3000);
    } catch (err) {
      setUrlError(err.message || 'Erro ao publicar no banco.');
    } finally {
      setPublishing(false);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!sessionUser || !supabase) return;

    const { error } = await supabase
      .from('profiles')
      .update({
        display_name: tempName.trim() || userProfile.display_name,
        bio: tempBio.trim(),
        pix_key: tempPixKey.trim()
      })
      .eq('id', sessionUser.id);

    if (!error) {
      await loadLivePlatformData();
      setEditingProfile(false);
      setPixToast('Perfil e Chave Pix salvos no banco de dados!');
      setTimeout(() => setPixToast(''), 3000);
    }
  };

  const handleConfirmPixPayment = (item) => {
    if (item.type === 'club') {
      setSubscribedCreators((prev) => ({ ...prev, [item.creator]: true }));
      setPixToast(`Assinatura do Clube de ${item.creator} ativada via Pix!`);
    } else {
      setPixToast(`Pedido "${item.title}" confirmado via Pix!`);
    }
    setPixCheckoutItem(null);
    setTimeout(() => setPixToast(''), 3500);
  };

  const handleSendDirectMessage = async (e) => {
    e.preventDefault();
    if (!requireLogin()) return;
    if (!chatInput.trim() || !selectedRecipient) return;

    const text = chatInput.trim();
    setChatInput('');

    await supabase.from('messages').insert({
      sender_id: sessionUser.id,
      receiver_id: selectedRecipient.id,
      content: text
    });
  };

  const handleSendStoryReply = async (e) => {
    e.preventDefault();
    if (!requireLogin()) return;
    if (!storyReply.trim() || activeStoryIndex === null) return;

    const story = stories[activeStoryIndex];
    if (story.creatorId) {
      await supabase.from('messages').insert({
        sender_id: sessionUser.id,
        receiver_id: story.creatorId,
        content: storyReply.trim(),
        story_preview: story.image
      });
    }

    setStoryReply('');
    setStoryToast(`Mensagem enviada para @${story.user}`);
    setTimeout(() => {
      setStoryToast('');
      setActiveStoryIndex(null);
    }, 1100);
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

  const filteredReels = reels.filter(
    (r) =>
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.user.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentReel = reels[reelIdx] || reels[0];
  const isCinemaCreatorSubscribed = !!subscribedCreators[cinemaVideo.user];

  const activeConversationMessages = messagesList.filter(
    (m) =>
      selectedRecipient &&
      ((m.sender_id === sessionUser?.id && m.receiver_id === selectedRecipient.id) ||
        (m.sender_id === selectedRecipient.id && m.receiver_id === sessionUser?.id))
  );

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100 flex flex-col">
      {/* Barra Superior Institucional */}
      <div className="bg-[#0D1322] border-b border-slate-800/80 px-4 sm:px-6 py-2 text-xs flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-300">
          <span
            className={`w-2 h-2 rounded-full ${
              isSupabaseConfigured ? 'bg-emerald-500' : 'bg-red-500'
            }`}
          />
          <span className="font-medium">
            {isSupabaseConfigured
              ? 'Voxa Studio OS • Conectado ao Banco em Tempo Real'
              : 'Voxa Studio OS • Modo Local'}
          </span>
        </div>
        <button
          onClick={onBackToLanding}
          className="text-slate-300 hover:text-white font-semibold flex items-center gap-1.5 transition cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Página inicial</span>
        </button>
      </div>

      {pixToast && (
        <div className="bg-red-600 text-white text-xs font-bold py-2 px-4 text-center flex items-center justify-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{pixToast}</span>
        </div>
      )}

      {/* Layout Principal */}
      <div className="flex-1 max-w-6xl w-full mx-auto flex border-x border-slate-800/80 bg-[#090D16] relative overflow-hidden">
        {/* Sidebar Desktop */}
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
                        ? 'bg-red-600/15 text-white border border-red-500/35'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-red-500' : ''}`} />
                    <span>{nav.label}</span>
                  </button>
                );
              })}

              <button
                onClick={() => {
                  if (requireLogin()) setShowDirect(true);
                }}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-400 hover:text-white hover:bg-slate-800/50 transition cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <Send className="w-4 h-4" />
                  <span>Direct</span>
                </span>
              </button>
            </nav>

            <button
              onClick={() => {
                if (requireLogin()) setShowCreateModal(true);
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-red-600/20 transition cursor-pointer"
            >
              <PlusSquare className="w-4 h-4" />
              <span>Nova Publicação</span>
            </button>
          </div>

          {/* Card do Usuário Logado ou Botão Entrar */}
          {userProfile ? (
            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <img
                  src={userProfile.avatar_url}
                  alt={userProfile.display_name}
                  className="w-9 h-9 rounded-full object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-white truncate flex items-center gap-1">
                    {userProfile.display_name}
                    <BadgeCheck className="w-3.5 h-3.5 text-red-500 shrink-0" />
                  </p>
                  <p className="text-[11px] text-slate-400 truncate">{userProfile.handle}</p>
                </div>
              </div>
              <button
                onClick={handleSignOut}
                className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300 font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3 h-3" /> Sair da conta
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowAuthModal(true)}
              className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-white flex items-center justify-center gap-2 cursor-pointer transition"
            >
              <LogIn className="w-4 h-4 text-red-500" />
              <span>Entrar / Criar Canal</span>
            </button>
          )}
        </aside>

        {/* Área Central */}
        <div className="flex-1 flex flex-col min-w-0 relative">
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
                  className="w-full bg-slate-900/90 border border-slate-800 rounded-xl pl-9 pr-4 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="flex items-center gap-2">
                {!userProfile && (
                  <button
                    onClick={() => setShowAuthModal(true)}
                    className="md:hidden inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-lg bg-slate-800 text-white cursor-pointer"
                  >
                    <LogIn className="w-3.5 h-3.5 text-red-500" />
                    <span>Entrar</span>
                  </button>
                )}
                <button
                  onClick={() => {
                    if (requireLogin()) setShowCreateModal(true);
                  }}
                  className="md:hidden inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-red-600 text-white cursor-pointer"
                >
                  <PlusSquare className="w-3.5 h-3.5" />
                  <span>Criar</span>
                </button>
                <button
                  onClick={() => {
                    if (requireLogin()) setShowDirect(true);
                  }}
                  className="relative p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
                  aria-label="Direct"
                >
                  <Bell className="w-4 h-4" />
                </button>
              </div>
            </header>
          )}

          {/* ABA 1: FEED HÍBRIDO */}
          {activeTab === 'feed' && (
            <div className="flex-1 flex overflow-hidden pb-14 md:pb-0">
              {/* Dock Lateral de Status */}
              <div className="w-24 sm:w-56 shrink-0 border-r border-slate-800/80 bg-[#0B101B]/60 p-2.5 sm:p-4 overflow-y-auto space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">
                    Status Ao Vivo
                  </span>
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                </div>

                <div className="space-y-2.5">
                  {stories.map((story, idx) => (
                    <button
                      key={story.id}
                      onClick={() => setActiveStoryIndex(idx)}
                      className="w-full group relative rounded-xl overflow-hidden border border-slate-800 hover:border-red-500/60 transition text-left cursor-pointer bg-slate-900"
                    >
                      <div className="relative h-24 sm:h-28 w-full">
                        <img
                          src={story.image}
                          alt={story.name}
                          className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#090D16] via-[#090D16]/40 to-transparent" />

                        <div className="absolute top-2 left-2 p-[1.5px] rounded-full bg-gradient-to-tr from-red-600 to-slate-900">
                          <img
                            src={story.avatar}
                            alt={story.name}
                            className="w-7 h-7 rounded-full object-cover border border-[#090D16]"
                          />
                        </div>

                        {story.isLive && (
                          <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-red-600 text-white text-[9px] font-extrabold uppercase">
                            LIVE
                          </span>
                        )}

                        <div className="absolute bottom-2 left-2.5 right-2.5">
                          <p className="text-[11px] font-bold text-white truncate flex items-center gap-1">
                            {story.user.split('.')[0]}
                            {story.verified && (
                              <BadgeCheck className="w-3 h-3 text-red-500 shrink-0" />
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
                      <div className="px-4 py-3.5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.avatar}
                            alt={item.user}
                            className="w-9 h-9 rounded-full object-cover border border-slate-700"
                          />
                          <div>
                            <p className="text-xs font-bold text-white flex items-center gap-1">
                              {item.displayName || item.user}
                              {item.verified && (
                                <BadgeCheck className="w-3.5 h-3.5 text-red-500" />
                              )}
                              <span className="text-slate-500 font-normal ml-1">{item.user}</span>
                            </p>
                            <p className="text-[11px] text-slate-400">
                              {item.category || 'Produção Original'} • Marcador em {item.timestamp}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            if (requireLogin()) setShowDirect(true);
                          }}
                          className="text-xs text-slate-300 hover:text-white px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-800 font-medium transition cursor-pointer"
                        >
                          Direct
                        </button>
                      </div>

                      <div className="relative aspect-[16/10] bg-black">
                        {item.youtubeId ? (
                          <iframe
                            src={`https://www.youtube.com/embed/${item.youtubeId}?rel=0&modestbranding=1`}
                            title={item.title}
                            className="w-full h-full border-0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        ) : (
                          <>
                            <video
                              src={item.videoUrl}
                              poster={item.image}
                              autoPlay
                              loop
                              muted
                              playsInline
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#090D16] via-transparent to-transparent pointer-events-none" />
                            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/10 text-[10px] font-bold tracking-wider uppercase text-slate-200">
                              Corte • 00:45
                            </div>
                          </>
                        )}
                      </div>

                      <div className="px-4 py-3.5 bg-[#0B101B]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-800/60">
                        <p className="text-xs sm:text-sm font-semibold text-white line-clamp-2">
                          {item.title}
                        </p>
                        <button
                          onClick={() => openFullVideoFromReel(item)}
                          className="shrink-0 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-lg transition cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-white" />
                          <span>Modo Cinema ({item.fullDuration})</span>
                        </button>
                      </div>

                      <div className="px-4 py-3 flex items-center justify-between text-slate-400 border-t border-slate-800/60">
                        <div className="flex items-center gap-5">
                          <button
                            onClick={() =>
                              setLikedIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                            }
                            className="flex items-center gap-1.5 text-xs hover:text-white transition cursor-pointer"
                          >
                            <Heart
                              className={`w-4 h-4 ${
                                isLiked ? 'text-red-500 fill-red-500' : ''
                              }`}
                            />
                            <span className="font-medium">{displayLikes}</span>
                          </button>
                          <button
                            onClick={() => openFullVideoFromReel(item)}
                            className="flex items-center gap-1.5 text-xs hover:text-white transition cursor-pointer"
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span className="font-medium">{item.comments}</span>
                          </button>
                        </div>
                        <Bookmark className="w-4 h-4 hover:text-white transition cursor-pointer" />
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* ABA 2: REELS VERTICAIS */}
          {activeTab === 'reels' && (
            <div className="flex-1 relative bg-black flex flex-col justify-between overflow-hidden pb-14 md:pb-0">
              {currentReel.youtubeId ? (
                <div className="absolute inset-0 flex items-center justify-center bg-black">
                  <iframe
                    key={currentReel.youtubeId}
                    src={`https://www.youtube.com/embed/${currentReel.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                    title={currentReel.title}
                    className="w-full h-full max-w-lg aspect-[9/16] border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <>
                  <video
                    key={currentReel.videoUrl}
                    src={currentReel.videoUrl}
                    poster={currentReel.image}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90 pointer-events-none" />
                </>
              )}

              <div className="relative z-10 p-4 flex items-center justify-between max-w-2xl w-full mx-auto">
                <span className="font-bold text-sm tracking-wide uppercase text-white/90 bg-black/50 px-2.5 py-1 rounded-lg backdrop-blur-md">
                  Reels • Descoberta
                </span>
                <div className="flex items-center gap-2">
                  {!currentReel.youtubeId && (
                    <button
                      onClick={() => setIsMuted((prev) => !prev)}
                      className="p-2 rounded-lg bg-black/50 backdrop-blur-md border border-white/15 text-white cursor-pointer"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  )}
                  <button
                    onClick={() => setReelIdx((prev) => (prev + 1) % reels.length)}
                    className="px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/15 text-xs font-semibold cursor-pointer"
                  >
                    Próximo ({reelIdx + 1}/{reels.length}) ↓
                  </button>
                </div>
              </div>

              <div className="relative z-10 p-4 max-w-2xl w-full mx-auto flex items-end justify-between gap-4 pointer-events-none">
                <div className="space-y-3 flex-1 pointer-events-auto bg-black/60 backdrop-blur-md p-3.5 rounded-2xl border border-white/10">
                  <div className="flex items-center gap-2">
                    <img
                      src={currentReel.avatar}
                      alt="Avatar"
                      className="w-8 h-8 rounded-full border border-white/30"
                    />
                    <span className="text-xs font-bold flex items-center gap-1">
                      {currentReel.user}
                      <BadgeCheck className="w-3.5 h-3.5 text-red-500" />
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-100 leading-snug">
                    {currentReel.title}
                  </p>
                  <button
                    onClick={() => openFullVideoFromReel(currentReel)}
                    className="w-full py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-bold flex items-center justify-center gap-2 shadow-lg cursor-pointer transition"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>
                      Assistir no Cinema ({currentReel.fullDuration}) • {currentReel.timestamp}
                    </span>
                  </button>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
                    <Music2 className="w-3.5 h-3.5 text-red-400" />
                    <span>{currentReel.audio}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ABA 3: CINEMA 4K */}
          {activeTab === 'cinema' && (
            <div className="flex-1 overflow-y-auto pb-20 md:pb-8 bg-[#090D16]">
              <div className="relative aspect-video max-h-[480px] w-full bg-black border-b border-slate-800">
                {cinemaVideo.youtubeId ? (
                  <iframe
                    key={cinemaVideo.youtubeId}
                    src={`https://www.youtube.com/embed/${cinemaVideo.youtubeId}?autoplay=1&rel=0`}
                    title={cinemaVideo.fullVideoTitle}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video
                    key={cinemaVideo.videoUrl}
                    src={cinemaVideo.videoUrl}
                    poster={cinemaVideo.image}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain bg-black"
                  />
                )}
                <div className="absolute top-3 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <button
                    onClick={() => setActiveTab('feed')}
                    className="pointer-events-auto px-3 py-1.5 rounded-lg bg-black/75 backdrop-blur-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer border border-white/15"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Voltar ao Feed
                  </button>
                  <span className="px-2.5 py-1 rounded-md bg-red-600 text-white text-[10px] font-extrabold uppercase tracking-wider shadow">
                    Sincronizado em {cinemaVideo.timestamp
