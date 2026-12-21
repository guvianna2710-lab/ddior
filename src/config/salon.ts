// Tudo que muda de um salão para outro fica aqui: marca, textos, fotos e contatos.
// O catálogo de agendamento (serviços, profissionais, horários) vive no Supabase,
// nas tabelas salao_* filtradas por `salon.id`.

export const salon = {
  id: 'ddior',
  name: "D’Dior",
  owner: 'Salão de Beleza & Estética',
  fullName: "D’Dior · Salão de Beleza & Estética",
  tagline: 'O seu salão de beleza.',
  description:
    "Salão de beleza e estética na Av. Edgar Pires de Castro, Hípica, Porto Alegre. Cortes, mechas, alisamentos, botox capilar, terapia capilar, sobrancelhas, microblading, cílios, make, unhas e estética facial. Há 17 anos na Zona Sul. Agende online.",
  phone: '5132642256',
  phoneDisplay: '(51) 3264-2256',
  whatsapp: '5551985838089',
  instagram: 'ddiorsalaodebeleza',
  ownerInstagram: 'ddiorsalaodebeleza',
  address: 'Av. Edgar Pires de Castro, 2069',
  district: 'Hípica',
  city: 'Porto Alegre – RS',
  zip: '91787-000',
  mapsQuery: "Estética D’Dior, Av. Edgar Pires de Castro, 2069 - Hípica, Porto Alegre - RS",
  openDays: [2, 3, 4, 5, 6],
  openHour: 9,
  closeHour: 19,
  hours: [
    { days: 'Terça a sábado', time: '9h às 19h' },
    { days: 'Domingo e segunda', time: 'Fechado' },
  ],
  stats: [
    { value: 4, prefix: '', suffix: ',8', label: 'estrelas no Google' },
    { value: 163, prefix: '', suffix: '', label: 'avaliações de clientes' },
    { value: 17, prefix: '', suffix: '', label: 'anos na Zona Sul' },
    { value: 24, prefix: '', suffix: 'h', label: 'agendamento online' },
  ],
  years: 17,
  heroPhoto: '/fotos/ondas-morena.jpg',
  manifestoPhotos: { cabelo: '/fotos/mechas-cachos.jpg', unhas: '/fotos/francesinha-joias.jpg', make: '/fotos/sobrancelha-design.jpg', cafe: '/fotos/salao-cadeiras.jpg' },
  heroPhotos: ['/fotos/mechas-cachos.jpg', '/fotos/francesinha-joias.jpg', '/fotos/sobrancelha-design.jpg'],
  marquee: ['Cortes', 'Mechas', 'Alisamentos', 'Botox capilar', 'Terapia capilar', 'Sobrancelhas', 'Microblading', 'Cílios', 'Make', 'Unhas em gel', 'Estética facial', 'Depilação'],
  categories: [
    { name: 'Cabelo', detail: 'Cortes, escova, coloração, mechas, alisamentos, botox, reconstrução e terapia capilar.', icon: 'scissors', photo: '/fotos/mechas-cachos.jpg' },
    { name: 'Olhar & Make', detail: 'Design de sobrancelhas, microblading, cílios, maquiagem e penteados.', icon: 'eye', photo: '/fotos/sobrancelha-design.jpg' },
    { name: 'Unhas', detail: 'Manicure, pedicure, banho de gel, soft gel e alongamento em fibra de vidro.', icon: 'gem', photo: '/fotos/francesinha-joias.jpg' },
    { name: 'Estética', detail: 'Estética facial, limpeza de pele e depilação.', icon: 'leaf', photo: '/fotos/limpeza-pele.jpg' },
  ],
  team: [
    { id: 'aline', name: 'Aline', role: 'Proprietária · sobrancelhas e estética', instagram: 'ddiorsalaodebeleza' },
    { id: 'cabelo', name: 'Equipe Cabelo', role: 'Cortes, cor, mechas e alisamentos', instagram: 'ddiorsalaodebeleza' },
    { id: 'unhas', name: 'Equipe Unhas', role: 'Manicure, pedicure e alongamento', instagram: 'ddiorsalaodebeleza' },
  ],
  gallery: [
    { src: '/fotos/mechas-cachos.jpg', cat: 'Mechas & cor', title: 'Mechas com cachos' },
    { src: '/fotos/francesinha-joias.jpg', cat: 'Unhas', title: 'Francesinha clássica' },
    { src: '/fotos/sobrancelha-design.jpg', cat: 'Sobrancelhas & cílios', title: 'Design de sobrancelhas' },
    { src: '/fotos/ondas-morena.jpg', cat: 'Cortes & escova', title: 'Ondas iluminadas' },
    { src: '/fotos/make-noiva.jpg', cat: 'Make & penteados', title: 'Make de noiva' },
    { src: '/fotos/liso-escuro.jpg', cat: 'Alisamentos', title: 'Liso com camadas' },
    { src: '/fotos/unhas-vermelhas.jpg', cat: 'Unhas', title: 'Vermelho clássico' },
    { src: '/fotos/cilios-extensao.jpg', cat: 'Sobrancelhas & cílios', title: 'Extensão de cílios' },
    { src: '/fotos/penteado-semipreso.jpg', cat: 'Make & penteados', title: 'Semi-preso com cachos' },
    { src: '/fotos/escova-loiro.jpg', cat: 'Alisamentos', title: 'Escova no loiro' },
    { src: '/fotos/francesinha-longa.jpg', cat: 'Unhas', title: 'Alongamento em fibra' },
    { src: '/fotos/ondas-costas.jpg', cat: 'Cortes & escova', title: 'Ondas soltas' },
    { src: '/fotos/sobrancelha-pinca.jpg', cat: 'Sobrancelhas & cílios', title: 'Sobrancelha na pinça' },
    { src: '/fotos/noiva-producao.jpg', cat: 'Make & penteados', title: 'Produção completa' },
    { src: '/fotos/unhas-bordo.jpg', cat: 'Unhas', title: 'Bordô com spa das mãos' },
    { src: '/fotos/corte-tesoura.jpg', cat: 'Cortes & escova', title: 'Corte na tesoura' },
    { src: '/fotos/sobrancelha-make.jpg', cat: 'Sobrancelhas & cílios', title: 'Sobrancelha marcada' },
    { src: '/fotos/escova-detalhe.jpg', cat: 'Alisamentos', title: 'Escova modelada' },
    { src: '/fotos/limpeza-pele.jpg', cat: 'Estética facial', title: 'Limpeza de pele' },
    { src: '/fotos/cilios-procedimento.jpg', cat: 'Sobrancelhas & cílios', title: 'Cílios fio a fio' },
  ],
  keune: {
    title: 'O salão',
    text:
      "Há 17 anos a D’Dior é a escolha de tantas clientes na Zona Sul de Porto Alegre. A Aline e a equipe cuidam do cabelo, das unhas, do olhar e da pele com técnica, produtos profissionais e aquele cafezinho na chegada.",
    points: ['17 anos na Zona Sul de Porto Alegre', 'Cabelo, unhas, olhar e estética no mesmo lugar', 'Equipe que se atualiza sempre'],
  },
  // Dados legais (LGPD / CDC). Preencha quando a dona do salão informar; vazio = não aparece no site.
  legal: {
    razaoSocial: '',
    documento: '', // CNPJ (ou CPF do MEI)
    atualizadoEm: '21 de dezembro de 2026',
    retencao: '2 anos',
  },
  promos: [] as { name: string; price: string; note: string }[],
  requestsTab: 'Orçamentos',
  testimonialsSource: 'Google',
  googleRating: { value: 4.8, count: 163 },
  googleRatingLabel: '4,8',
  testimonials: [
    { name: 'Leia L.', text: "D’Dior faz parte do meu cotidiano há 9 anos, ambiente agradável, equipe atenciosa e acolhedora. (…) Recomendo sem receio, com certeza vão te receber com um cafezinho e um largo sorriso.", service: 'Avaliação no Google' },
    { name: 'Cassia W.', text: 'Sempre fui bem atendida! A proprietária Aline é muito atenciosa. (…) O botox capilar é fantástico, durou bastante tempo no meu cabelo, além de deixar o cabelo maravilhoso.', service: 'Avaliação no Google' },
    { name: 'Isabel T.', text: 'Excelente atendimento. Profissionais capacitados. Excelente localização. Super recomendo.', service: 'Avaliação no Google' },
  ],
  eventPackages: [
    { name: 'Make', subtitle: 'Para brilhar na festa', items: ['Maquiagem social', 'Preparação de pele', 'Cílios postiços inclusos'] },
    { name: 'Make + Penteado', subtitle: 'Produção completa', items: ['Tudo do pacote Make', 'Escova, ondas ou penteado', 'Ideal para formaturas e madrinhas'] },
    { name: 'Dia da Noiva', subtitle: 'O seu grande dia', items: ['Teste de make e penteado', 'Produção completa no dia', 'Unhas, sobrancelhas e cílios', 'Produção para acompanhante'] },
  ],
};

export type Salon = typeof salon;
export const galleryCategories = Array.from(new Set(salon.gallery.map((g) => g.cat)));

export const priceLabel = (value: number) =>
  value > 0 ? value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : 'Sob consulta';

export const whatsappUrl = (text = `Olá! Vim pelo site do ${salon.name} e gostaria de mais informações.`) =>
  `https://wa.me/${salon.whatsapp}?text=${encodeURIComponent(text)}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(salon.mapsQuery)}`;

export const pageHead = (title: string, description = salon.description) => ({
  meta: [
    { title: `${title} | ${salon.fullName}` },
    { name: 'description', content: description },
    { property: 'og:title', content: `${title} | ${salon.fullName}` },
    { property: 'og:description', content: description },
  ],
});
