
import React from 'react';
import { IconSearch2D, IconDroplet2D, IconPipe2D, IconCheck2D, IconClock2D } from './components/Icons2D';
import { Service, Testimonial, FAQItem } from './types';

export const WHATSAPP_NUMBER = "5511999999999";
export const WHATSAPP_MESSAGE = "Olá! Vi o site e preciso de ajuda urgente com um vazamento em Jundiaí.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const BAIRROS_JUNDIAI = [
  "Eloy Chaves", "Jardim Samambaia", "Anhangabaú", "Vila Arens", "Vila Progresso", 
  "Retiro", "Medeiros", "Centro", "Jundiaí Mirim", "Caxambu", "Malota", "Hortolândia"
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Agendamento Rápido",
    desc: "Pelo WhatsApp, você nos conta o problema e enviamos um técnico em minutos.",
    icon: <IconClock2D />
  },
  {
    step: "02",
    title: "Detecção Não Invasiva",
    desc: "Usamos Geofone e Câmera Térmica para achar o ponto exato sem quebrar nada.",
    icon: <IconSearch2D />
  },
  {
    step: "03",
    title: "Orçamento e Reparo",
    desc: "Apresentamos o valor na hora. Se aprovado, o conserto é feito com garantia.",
    icon: <IconPipe2D />
  }
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Geofone Ultra-sônico',
    description: 'Tecnologia que ouve o vazamento através de qualquer piso ou parede com precisão milimétrica.',
    icon: <IconSearch2D />
  },
  {
    id: '2',
    title: 'Vídeo Inspeção',
    description: 'Câmeras de alta resolução para checar o interior de tubulações de esgoto e águas pluviais.',
    icon: <IconDroplet2D />
  },
  {
    id: '3',
    title: 'Termografia Digital',
    description: 'Localizamos umidade e infiltrações invisíveis ao olho humano através do calor.',
    icon: <IconPipe2D />
  },
  {
    id: '4',
    title: 'Laudos Técnicos',
    description: 'Documentação oficial para abatimento na conta da DAE Jundiaí e seguros residenciais.',
    icon: <IconCheck2D />
  },
  {
    id: '5',
    title: 'Reparos Rápidos',
    description: 'Consertos hidráulicos imediatos com materiais de primeira linha e limpeza pós-obra.',
    icon: <IconPipe2D />
  },
  {
    id: '6',
    title: 'Caça Infiltração',
    description: 'Especialistas em lajes, telhados e piscinas. Acabamos com o mofo e a umidade de vez.',
    icon: <IconDroplet2D />
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Ricardo Santos",
    role: "Morador do Eloy Chaves",
    content: "Excelente atendimento! Encontraram o vazamento que três outros encanadores não acharam. Recomendo muito!",
    rating: 5
  },
  {
    id: 2,
    name: "Ana Paula Silva",
    role: "Síndica no Jardim Samambaia",
    content: "Profissionais pontuais e muito técnicos. Resolveram um problema crônico de infiltração no prédio rapidamente.",
    rating: 5
  },
  {
    id: 3,
    name: "Marcos Oliveira",
    role: "Dono de Restaurante no Centro",
    content: "A conta de água veio altíssima. Em menos de uma hora detectaram o problema no subsolo. Valeu cada centavo.",
    rating: 5
  },
  {
    id: 4,
    name: "Juliana Mendes",
    role: "Residente no Vila Arens",
    content: "Fiquei impressionada com a tecnologia do geofone. Não precisou quebrar nada além do local exato do furo.",
    rating: 5
  },
  {
    id: 5,
    name: "Felipe Costa",
    role: "Administrador em Jundiaí",
    content: "Serviço limpo, organizado e com laudo técnico para a DAE. Nota 10 pelo profissionalismo.",
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Quanto custa para achar um vazamento?",
    answer: "O valor da detecção é fixo e depende da área. O conserto é orçado à parte após localizarmos o problema. Garantimos o melhor preço de Jundiaí."
  },
  {
    question: "Vocês atendem finais de semana?",
    answer: "Sim! Temos equipes de plantão 24h por dia, 7 dias por semana, inclusive feriados em toda a região."
  },
  {
    question: "Dão garantia do serviço?",
    answer: "Com certeza. Todos os nossos reparos acompanham certificado de garantia de até 1 ano, dependendo do material utilizado."
  },
  {
    question: "O laudo da DAE Jundiaí é aceito?",
    answer: "Sim, somos credenciados e nossos laudos seguem todas as normas técnicas exigidas pela DAE para revisão de faturas altas."
  },
  {
    question: "O que é o Geofone?",
    answer: "É um aparelho de escuta ultra-sensível que amplifica o som da água saindo pelo furo do cano, permitindo quebrar apenas uma peça de piso."
  }
];
