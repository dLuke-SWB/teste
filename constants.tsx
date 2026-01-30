
import React from 'react';
import { Car, Home, Heart, Activity, Wallet } from 'lucide-react';
import { Service, Partner } from './types.ts';

export const SERVICES: Service[] = [
  {
    id: 'auto',
    title: 'Seguro Auto',
    description: 'Proteção completa para seu veículo contra roubo, furto, colisões e danos a terceiros.',
    icon: <Car className="w-6 h-6" />,
    benefits: ['Assistência 24h', 'Carro reserva', 'Cobertura de vidros']
  },
  {
    id: 'residencia',
    title: 'Seguro Residência',
    description: 'Sua casa protegida. Cobertura contra incêndio, danos elétricos e muito mais.',
    icon: <Home className="w-6 h-6" />,
    benefits: ['Serviços emergenciais', 'Responsabilidade civil', 'Roubo de bens']
  },
  {
    id: 'vida',
    title: 'Seguro de Vida',
    description: 'Tranquilidade para você e segurança financeira para quem você mais ama.',
    icon: <Heart className="w-6 h-6" />,
    benefits: ['Indenização rápida', 'Doenças graves', 'Assistência funeral']
  },
  {
    id: 'saude',
    title: 'Seguro Saúde',
    description: 'O melhor cuidado médico para você, sua família ou sua empresa.',
    icon: <Activity className="w-6 h-6" />,
    benefits: ['Rede referenciada', 'Reembolso', 'Programas de bem-estar']
  },
  {
    id: 'consorcios',
    title: 'Consórcios',
    description: 'A forma inteligente de planejar a conquista do seu imóvel ou veículo sem juros.',
    icon: <Wallet className="w-6 h-6" />,
    benefits: ['Sem taxa de juros', 'Prazos flexíveis', 'Poder de negociação']
  }
];

export const STATS = [
  { label: 'Anos de Experiência', value: '+10' },
  { label: 'Vidas Protegidas', value: '+5k' },
  { label: 'Suporte no Sinistro', value: '100%' },
  { label: 'Disponibilidade', value: '24h' }
];

export const FAQS = [
  {
    question: "Como funciona o suporte em caso de sinistro?",
    answer: "Acompanhamos pessoalmente todo o processo, desde a abertura do chamado até a indenização final, garantindo que a seguradora cumpra todos os prazos e coberturas contratadas."
  },
  {
    question: "Posso parcelar meu seguro sem juros?",
    answer: "Sim, trabalhamos com diversas seguradoras que oferecem parcelamento em até 10x ou 12x sem juros no cartão de crédito ou débito em conta."
  },
  {
    question: "Qual a diferença entre Seguro e Proteção Veicular?",
    answer: "O Seguro é regulamentado pela SUSEP, oferecendo garantias legais e financeiras sólidas. A proteção veicular é um fundo mútuo sem as mesmas garantias legais do mercado segurador tradicional."
  }
];

export const CONTACT_PHONE_1 = '11991412599';
export const CONTACT_PHONE_DISPLAY_1 = '(11) 99141-2599';

export const CONTACT_PHONE_2 = '11930736243';
export const CONTACT_PHONE_DISPLAY_2 = '(11) 93073-6243';

export const BROKER_NAME = 'Daniel Silva';

export const LOGO_URL = 'https://raw.githubusercontent.com/briciomaster-a11y/entrega-material/main/Gemini_Generated_Image_6kcb1f6kcb1f6kcb.png';
export const PROFILE_IMAGE_URL = 'https://raw.githubusercontent.com/briciomaster-a11y/projetobjj26/main/Gemini_Generated_Image_b786hhb786hhb786.png';
export const PARTNERS_BANNER_URL = 'https://raw.githubusercontent.com/briciomaster-a11y/entrega-material/main/FAIXA%20LOGOS.jpg';
