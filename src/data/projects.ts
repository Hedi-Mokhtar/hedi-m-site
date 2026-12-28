export interface Project {
  slug: string;
  title: string;
  kind: string;
  period: string;
  description: string;
  image: string;
  imageAlt: string;
  website: string;
  repository: string;
  sections: { title: string; text: string }[];
}

export const projects: Project[] = [
  {
    slug: 'sport-joie-lille',
    title: 'Sport Joie Lille',
    kind: 'Refonte associative',
    period: 'Printemps 2026',
    description: 'Un site de club de volley plus simple à faire évoluer, avec des sections pour les partenaires et les bénévoles et un contact direct avec le secrétariat.',
    image: '/images/sport-joie-lille.webp',
    imageAlt: 'Photo du club Sport Joie Lille',
    website: 'https://www.sj-lille.fr/',
    repository: 'https://github.com/Hedi-Mokhtar/sjl-front',
    sections: [
      {
        title: 'Le point de départ',
        text: 'Le club utilisait WordPress sur OVH. Je voulais pouvoir mettre à jour le site plus facilement et mieux présenter les personnes et les organisations qui font vivre le club.',
      },
      {
        title: 'La refonte',
        text: 'J’ai réalisé la refonte en autonomie et à titre bénévole, avec Copilot comme assistant de développement. J’ai créé un dépôt de code, développé le site responsive en Vue 3 et TypeScript, puis assuré sa mise en ligne sur Vercel.',
      },
      {
        title: 'Ce qui a changé',
        text: 'Les partenaires et les bénévoles ont désormais des sections dédiées. Les formulaires ont été simplifiés et transmettent les demandes directement au secrétariat par e-mail. Le dépôt de code facilite les prochaines évolutions du site.',
      },
    ],
  },
];
