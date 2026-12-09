import { en, type Messages } from './en';

const frComponents = {
  marketing: {
    announcementLabel: 'Annonce',
    announcementDismiss: "Fermer l'annonce",
    newsletterButton: "S'abonner",
    newsletterEmailLabel: 'Adresse e-mail',
    newsletterSuccess: 'Merci. Consultez votre boîte de réception pour confirmer.',
    newsletterError: 'Une erreur est survenue. Veuillez réessayer.',
    teamLabel: 'Équipe',
    pricingBillingLabel: 'Période de facturation',
    pricingMonthly: 'Mensuel',
    pricingAnnual: 'Annuel',
    pricingPopular: 'Le plus populaire',
    relatedPostsHeading: 'Articles similaires',
    tagFilterLabel: 'Filtrer par tag',
    tagFilterClear: 'Tout effacer',
    shareLabel: 'Partager cette page',
    shareCopy: 'Copier le lien',
    shareCopied: 'Copié',
  },
  filters: {
    multiSelectTrigger: 'Ajouter',
    multiSelectSearch: 'Rechercher des options',
    multiSelectEmpty: 'Aucune option',
    panelTitle: 'Filtres',
    panelReset: 'Réinitialiser',
    panelApply: 'Appliquer',
    dateRangeStart: 'Du',
    dateRangeEnd: 'Au',
    appliedFiltersEdit: 'Modifier les filtres',
  },
  marketplace: {
    dealSave: 'Enregistrer',
    dealRequest: "Demander l'accès",
    tombstoneAction: 'Voir les détails',
    documentDownload: 'Télécharger',
    loadMoreLoad: 'Charger plus',
    loadMoreLoading: 'Chargement…',
    loadMoreEnd: 'Vous êtes à jour.',
  },
  forms: {
    next: 'Suivant',
    back: 'Retour',
    finish: 'Terminer',
    countryCode: 'Indicatif du pays',
    errorSummaryTitle: 'Un problème est survenu',
  },
} satisfies Messages['components'];

/**
 * French catalog. The component strings for the marketing, filter,
 * marketplace and form surfaces are translated; other app scaffolding still
 * falls back to the English source until it is reviewed by a native speaker.
 */
export const fr = {
  ...en,
  components: frComponents,
} satisfies Messages;
