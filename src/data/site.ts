export const site = {
  name: 'Hedi M',
  contactName: 'Hedi Mokhtar Consulting',
  linkedin: 'https://www.linkedin.com/in/hedi-mokhtar-73b688ba/',
  contact: import.meta.env.PUBLIC_CONTACT_EMAIL
    ? `mailto:${import.meta.env.PUBLIC_CONTACT_EMAIL}`
    : 'https://www.linkedin.com/in/hedi-mokhtar-73b688ba/',
};

export const services = [
  {
    title: 'Création et refonte',
    description: 'Je crée votre site ou modernise l’existant pour mieux présenter vos services sur mobile et simplifier vos mises à jour.',
  },
  {
    title: 'Référencement (SEO)',
    description: 'Je repère les pages qui comptent sur Google, conserve leurs adresses autant que possible et prépare les redirections nécessaires. Après la mise en ligne, je vérifie que les pages restent accessibles aux moteurs de recherche.',
  },
  {
    title: 'Automatisation',
    description: 'Je relie votre site à vos outils pour envoyer une confirmation après un formulaire, transmettre la demande à la bonne personne ou l’enregistrer dans votre outil de suivi.',
  },
];

export const softwareServices = [
  {
    title: 'Applications web et outils métier',
    description: 'Un espace de gestion, un tableau de bord ou une application web adaptée aux besoins de votre équipe.',
  },
  {
    title: 'Connexion de vos outils',
    description: 'Faire circuler les informations entre vos outils, par exemple pour mettre à jour un catalogue ou transmettre une demande sans ressaisie.',
  },
  {
    title: 'Modernisation logicielle',
    description: 'Faire évoluer une application existante, préparer une migration ou documenter le système pour faciliter sa reprise par votre équipe.',
  },
];

export const experience = [
  {
    organization: 'SNCF Connect & Tech',
    role: 'Ingénieur logiciel freelance',
    description: 'Développement et maintenance d’applications, documentation et préparation de leur reprise par une autre équipe.',
  },
  {
    organization: 'Decathlon France',
    role: 'Développeur back-end',
    description: 'Développement des services qui gèrent les achats et les retours, en magasin et en ligne.',
  },
  {
    organization: 'Leroy Merlin',
    role: 'Développeur full-stack',
    description: 'Évolution d’une plateforme qui met en relation clients et artisans et facilite la facturation des prestations de pose.',
  },
  {
    organization: 'Sopra Steria',
    role: 'Développeur logiciel',
    description: 'Refonte d’une messagerie et développement de services pour une application de prêt immobilier.',
  },
];

export const approach = [
  'Définir vos objectifs et examiner votre site si vous en avez déjà un.',
  'Valider les écrans et les contenus à reprendre.',
  'Tester le nouveau site et les automatisations en prévisualisation.',
  'Mettre en ligne, vérifier les pages et vous accompagner dans la prise en main.',
];
