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

export const approach = [
  'Définir vos objectifs et examiner votre site si vous en avez déjà un.',
  'Valider les écrans et les contenus à reprendre.',
  'Tester le nouveau site et les automatisations en prévisualisation.',
  'Mettre en ligne, vérifier les pages et vous accompagner dans la prise en main.',
];
