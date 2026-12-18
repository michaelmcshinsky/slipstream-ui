import type { MarketingCopy } from './types';

export const fr: MarketingCopy = {
  home: {
    whatsNew: 'nouveautés ',
    aiFirstBadge: 'Pensé pour l’IA · MIT',
<<<<<<< HEAD
    reactBadge: 'React 18–19',
=======
    reactBadge: 'React 18+',
>>>>>>> feat/french-site-copy
    heroTitleLead: 'Attrape les props hallucinées',
    heroTitleHighlight: 'avant qu’elles ne partent en production',
    heroDescription:
      'Slipstream UI fournit à chaque composant un manifeste lisible par machine, un serveur MCP et un validateur qui vérifie le JSX généré par un agent par rapport à la spécification : 65,7 % de rappel avec 0 faux positif sur 100 cas de référence revus.',
    getStarted: 'Commencer',
    starOnGithub: 'Étoile sur GitHub',
    copy: 'copier',
    copied: 'copié',
<<<<<<< HEAD
    liveDemoNote: 'Démo interactive · fonctionne avec les composants Slipstream UI',
=======
    liveDemoNote: 'démo live · entièrement construite avec Slipstream UI',
>>>>>>> feat/french-site-copy
    welcomeTitle: 'Posez une question sur Slipstream',
    welcomeSuggestions: ['Qu’est-ce qui le distingue ?', 'Comment fonctionne le manifeste ?'],
    promptPlaceholder: 'Essayez.',
    send: 'Envoyer',
<<<<<<< HEAD
    agentStripLabel: 'Fonctionne avec',
    aiAssistantsNote: 'Pour les assistants IA',
    stats: ['composants', 'composants UI + IA', 'outils MCP pour les agents', 'faux positifs sur un usage valide (100 cas revus)'],
    featuresHeading: 'Conçu pour la façon dont on écrit le logiciel aujourd’hui',
    featuresIntro:
      'De plus en plus d’interfaces sont écrites par des modèles. Slipstream leur donne mieux que des docs aspirées des données d’entraînement : une spécification qu’ils peuvent interroger et un garde-fou auquel ils peuvent se confronter.',
=======
    agentStripLabel: 'Parle couramment à',
    aiAssistantsNote: 'Pour les assistants IA',
    stats: ['composants', 'spécifications lisibles par machine', 'outils MCP pour les agents', 'faux positifs sur un usage valide'],
    featuresHeading: 'Conçu pour la façon dont on écrit le logiciel aujourd’hui',
    featuresIntro:
      'La moitié de votre interface est écrite par des modèles. Slipstream leur donne mieux que des docs aspirées des données d’entraînement : une spécification qu’ils peuvent interroger et un garde-fou auquel ils peuvent se confronter.',
>>>>>>> feat/french-site-copy
    features: [
      {
        title: 'Manifestes lisibles par machine',
        body: 'Chaque composant fournit un COMPONENT_MANIFEST : schéma exact des props, valeurs par défaut, anti-modèles, exigences d’accessibilité, règles de composition.',
      },
      {
        title: 'Outil MCP validate_usage',
        body: 'Les agents valident le JSX généré par rapport au manifeste avant de l’émettre. Les props hallucinées et les props requises manquantes sont détectées, pas livrées.',
      },
      {
        title: 'Registre compatible shadcn',
        body: 'Installez les vrais fichiers source via n’importe quelle CLI compatible shadcn, ou utilisez les paquets. Votre code, vos règles.',
      },
      {
        title: 'Entièrement sans état',
        body: 'Aucun verrouillage runtime. Apportez n’importe quel backend : Vercel AI SDK, LangGraph ou flux bruts. Les composants rendent ; vous possédez l’état.',
      },
      {
<<<<<<< HEAD
        title: 'Accessibilité, contrôles automatisés',
        body: 'jest-axe s’exécute sur chaque composant, avec états de streaming aria-busy et variantes reduced-motion. Les contrôles automatisés ne couvrent qu’une partie des problèmes ; validate_usage vérifie la structure, pas la conformité WCAG : testez aussi avec des technologies d’assistance.',
=======
        title: 'Accessibilité testée',
        body: 'Suites jest-axe sur chaque composant, états de streaming aria-busy, annonces de fin en mode polite, variantes reduced-motion.',
>>>>>>> feat/french-site-copy
      },
      {
        title: 'Thémable au token près',
        body: 'Un seul appel createTheme() émet chaque variable CSS. Rayon, mode sombre, bascule instantanée. Aucun rebuild.',
      },
    ],
    howHeading: 'Comment votre IA l’utilise',
<<<<<<< HEAD
    howIntro: 'Facultatif : trois étapes si vous connectez un client MCP. Sans fine-tuning, sans incantations de prompt.',
=======
    howIntro: 'Trois étapes, sans fine-tuning, sans incantations de prompt.',
>>>>>>> feat/french-site-copy
    steps: [
      {
        title: 'Connecter',
        body: 'Pointez Claude Code ou Cursor vers le serveur MCP Slipstream, ou servez llms.txt et les routes markdown /llm.',
      },
      {
        title: 'Interroger la spécification',
        body: 'L’agent appelle get_component_manifest et get_usage_examples : props exactes, valeurs par défaut, anti-modèles.',
      },
      {
        title: 'S’auto-valider',
        body: 'Avant d’émettre, validate_usage vérifie le JSX généré par rapport au manifeste et corrige les props hallucinées.',
      },
    ],
    validatorHeading: 'Le mode de défaillance, intercepté',
    validatorIntroBefore: 'Un agent devine',
    validatorIntroAfter: 'vérifie le manifeste et refuse l’extrait avant qu’il ne soit écrit.',
    validatorCards: [
      { title: '1. Usage halluciné', note: 'La prop n’existe pas et le onSubmit requis est absent.' },
      {
        title: '2. Réponse de validate_usage',
        note: 'Tronquée pour l’affichage ; l’outil renvoie aussi les anti-modèles du manifeste.',
      },
      {
        title: '3. Usage correct',
        note: 'Validé contre le même contrat que celui servi par vos docs, le serveur MCP et le registre.',
      },
    ],
    themesHeading: 'Des thèmes livrés avec la bibliothèque',
    themesIntro:
<<<<<<< HEAD
      'Préréglages Default, Dark, Violet, Zinc et Console inclus. Choisissez un préréglage ci-dessous pour re-thémer de vrais composants en direct (JavaScript requis pour le sélecteur).',
=======
      'Préréglages Default, Dark, Violet et Zinc inclus. Changez ci-dessous. C’est du thémage live, pas une capture d’écran.',
>>>>>>> feat/french-site-copy
    comparisonHeading: 'Comparaison',
    comparisonIntro: 'Les autres bibliothèques documentent pour les humains. Slipstream documente pour vous deux.',
    comparisonCapability: 'Capacité',
    comparisonCapabilities: [
      'Modèle de distribution',
      'Composants livrés',
      'Spécification lisible par machine par composant',
      'Serveur MCP',
      'Valide le JSX généré par rapport à la spécification',
      'llms.txt',
      'Markdown canonique par composant/page',
      'Composants de chat IA',
      'État et transport',
      'Style',
      'Préréglages de thème',
      'Dépendances pair',
      'Licence',
    ],
    comparisonFootnote:
<<<<<<< HEAD
      'Reflète la documentation publique et les paquets publiés de chaque projet en décembre 2026 · ✅ fourni · 🟡 partiel ou modèle différent · ❌ non fourni pour cet usage',
=======
      'Reflète la documentation publique et les paquets publiés de chaque projet en novembre 2026 · ? fourni · ?? partiel ou modèle différent · n/c non fourni pour cet usage',
>>>>>>> feat/french-site-copy
    comparisonCards: [
      {
        title: 'Choisir Slipstream',
        body: 'Quand les agents doivent générer du code correct et conforme au design system, et que vous voulez un validateur dans la boucle avant la livraison.',
      },
      {
        title: 'Choisir shadcn/ui + AI Elements',
        body: 'Quand le plus grand écosystème et la propriété du code copié d’une très large base de primitives comptent le plus.',
      },
      {
        title: 'Choisir assistant-ui',
        body: 'Quand vous avez besoin d’un runtime de chat éprouvé : streaming, outils et UI générative comme cœur de produit.',
      },
<<<<<<< HEAD
      {
        title: 'Choisir MUI',
        body: 'Quand vous voulez une vaste bibliothèque Material Design avec un thème Emotion et des composants d’interface établis, sans composants de chat IA intégrés.',
      },
=======
>>>>>>> feat/french-site-copy
    ],
    comparisonRows: [
      {
        slipstream: 'paquets npm (ESM + CJS)',
        shadcn: 'code copié via la CLI',
        assistantUi: 'paquets npm',
        mui: 'paquets npm',
      },
      {
        slipstream: '{componentCount} ({coreComponentCount} UI + {aiComponentCount} IA)',
        shadcn: 'primitives UI + AI Elements',
        assistantUi: 'surface de chat + primitives',
        mui: 'large ensemble UI, sans chat',
      },
      {
        slipstream: 'Oui : props, a11y, anti-modèles',
        shadcn: 'Partiel : registry.json (fichiers, deps)',
        assistantUi: 'Non',
        mui: 'Non',
      },
      {
<<<<<<< HEAD
<<<<<<< HEAD
        slipstream: 'Oui : 9 outils dont validate_usage',
        shadcn: 'Pas de serveur MCP natif ; CLI du registre',
=======
        slipstream: 'Oui : 6 outils dont validate_usage',
=======
        slipstream: 'Oui : 9 outils dont validate_usage',
>>>>>>> fix/mcp-tool-surface
        shadcn: 'Partiel : parcourir/rechercher/installer',
>>>>>>> feat/french-site-copy
        assistantUi: 'Non',
        mui: 'Partiel : compétences d’agent',
      },
      { slipstream: 'Oui : validate_usage', shadcn: 'Non', assistantUi: 'Non', mui: 'Non' },
      { slipstream: 'Oui', shadcn: 'Oui', assistantUi: 'Oui', mui: 'Non' },
      {
        slipstream: 'Oui : /llm/*.md',
        shadcn: 'Partiel : MDX dans le dépôt',
        assistantUi: 'Oui : pages .md',
        mui: 'Non',
      },
      {
        slipstream: 'Oui : {aiComponentCount} intégrés',
        shadcn: 'Oui : AI Elements (séparé)',
        assistantUi: 'Oui : cœur du produit',
        mui: 'Non',
      },
      {
        slipstream: 'Sans état : apportez le vôtre',
        shadcn: 'Composants uniquement',
        assistantUi: 'Adaptateurs runtime (AI SDK, LangGraph, custom)',
        mui: 'n/c : pas de composants de chat',
      },
      {
        slipstream: 'Tailwind + variables CSS',
        shadcn: 'Tailwind + variables CSS',
        assistantUi: 'Tailwind',
        mui: 'Emotion + objet de thème',
      },
      {
        slipstream: '4 (Default, Dark, Violet, Zinc)',
        shadcn: 'Thèmes par variables CSS',
        assistantUi: 'Variables CSS',
        mui: 'objet de thème',
      },
      {
        slipstream: 'react, react-dom',
        shadcn: 'react',
        assistantUi: 'react',
        mui: 'react, @emotion/react, @emotion/styled',
      },
      { slipstream: 'MIT', shadcn: 'MIT', assistantUi: 'MIT', mui: 'MIT' },
    ],
    templatesHeading: 'Partez d’un gabarit',
    templatesIntro: 'Des modèles complets à copier-coller, construits entièrement avec les composants Slipstream.',
    browseTemplates: 'Voir tous les gabarits ',
    templates: [
      { name: 'Chat en streaming', body: 'Réponses markdown, arrêt de génération, épinglage du défilement, actions de retour.' },
      { name: 'Tableau de bord d’agent', body: 'Appels d’outils avec approbation humaine, étapes de raisonnement, progression des tâches.' },
      { name: 'Citations RAG', body: 'Réponses ancrées avec puces de citation inline et pied de page des sources.' },
    ],
    agentPathTitle: 'Pour les constructeurs d’agents ',
    agentPathBody:
<<<<<<< HEAD
<<<<<<< HEAD
      'Branchez le serveur MCP dans Claude Code ou Cursor, lancez validate_usage avant l’émission, ou servez llms.txt et les routes markdown : l’ensemble des outils MCP, trois chemins de consommation.',
=======
      'Branchez le serveur MCP dans Claude Code ou Cursor, lancez validate_usage avant l’émission, ou servez llms.txt et les routes markdown : six outils, trois chemins de consommation.',
>>>>>>> feat/french-site-copy
=======
      'Branchez le serveur MCP dans Claude Code ou Cursor, lancez validate_usage avant l’émission, ou servez llms.txt et les routes markdown : l’ensemble des outils MCP, trois chemins de consommation.',
>>>>>>> fix/mcp-tool-surface
    productPathTitle: 'Pour les équipes produit ',
    productPathBody:
      'Livrez la surface de chat de production (markdown en streaming, arrêt de génération, citations, approbations) avec des composants sans état, une couverture jest-axe et votre propre backend.',
    ctaHeading: 'Livrez vos interfaces IA plus vite',
    ctaBody:
<<<<<<< HEAD
      '{componentCount} composants ({coreComponentCount} UI + {aiComponentCount} IA), chacun avec un manifeste et un validateur MCP pour le JSX généré par les agents.',
=======
      '{componentCount} composants · {componentCount} spécifications lisibles par machine · validez l’usage généré avant qu’il ne parte en production.',
>>>>>>> feat/french-site-copy
    startBuilding: 'Commencer à construire',
    demo: {
      you: 'Vous',
      assistant: 'Assistant',
      initialMessage: 'Qu’est-ce qui distingue Slipstream UI ?',
      reply: `Slipstream UI livre **{componentCount} composants prêts pour la production** ({coreComponentCount} cœur + {aiComponentCount} IA), chacun avec un \`COMPONENT_MANIFEST\` lisible par machine.

Le lab live de cette page exécute la vraie bibliothèque : sélection et pagination DataTable, MetricCard, SelectMenu, InputGroup, ButtonGroup, ConfirmDialog, Drawer, toasts impératifs et Stepper.

Votre agent interroge les mêmes manifestes via MCP, lit le schéma des props et les anti-modèles, puis valide sa propre sortie avant d’émettre du code. Une interface correcte du premier coup.`,
      anyMcpClient: 'N’importe quel client MCP',
      transcriptLabel: 'Transcription de la conversation',
      responseComplete: 'Réponse terminée.',
    },
    lab: {
      eyebrow: 'Démo live',
      title: 'Le framework, en marche sur cette page',
      description:
        'Chaque contrôle ci-dessous est un composant Slipstream, y compris la sélection, la pagination, les menus, les superpositions, les toasts et les assistants. Aucune capture d’écran.',
      footer:
        'Chaque composant fournit un COMPONENT_MANIFEST, des tests et une page de documentation live. Ce lab est la même bibliothèque que votre agent interroge via MCP.',
      tabs: { data: 'Données', forms: 'Formulaires', overlays: 'Superpositions', flow: 'Flux' },
      data: {
        caption: 'Exécutions d’automatisation',
        activeRuns: 'Exécutions actives',
        thisWeek: 'cette semaine',
        selected: 'Sélectionné',
        selectedOne: '{count} sélectionné',
        selectedOther: '{count} sélectionnés',
        useTheCheckboxes: 'utilisez les cases à cocher',
        successRate: 'Taux de réussite',
        vsLastWeek: 'vs la semaine dernière',
        columns: { workflow: 'Flux', status: 'Statut', owner: 'Responsable', seats: 'Sièges' },
        runs: {
          onboardingEmails: 'E-mails d’intégration',
          invoiceSync: 'Synchro des factures',
          churnScoring: 'Score d’attrition',
          weeklyDigest: 'Résumé hebdomadaire',
          leadEnrichment: 'Enrichissement des leads',
          accessReview: 'Revue des accès',
        },
        statuses: { success: 'succès', warning: 'avertissement', info: 'info' },
        archive: 'Archiver',
        clear: 'Effacer',
        archivedOne: '{count} exécution archivée',
        archivedOther: '{count} exécutions archivées',
      },
      forms: {
        selectMenuCaption: 'SelectMenu : options riches, groupes',
        inputGroupCaption: 'InputGroup : addons jointifs',
        buttonGroupCaption: 'ButtonGroup : segments accolés',
        planLabel: 'Offre',
        domainLabel: 'Domaine du site',
        viewModeLabel: 'Mode d’affichage',
        views: { list: 'Liste', board: 'Tableau', calendar: 'Calendrier' },
        plans: {
          free: { label: 'Gratuit', description: '1 projet, support communautaire' },
          pro: { label: 'Pro', description: 'Projets illimités, support prioritaire' },
          team: { label: 'Équipe', description: 'SSO, journal d’audit, facturation partagée' },
        },
        planGroups: { individual: 'Particulier', business: 'Entreprise' },
        summary: 'offre : {plan} · vue : {view} · domaine : {domain}',
      },
      overlays: {
        deleteProject: 'Supprimer le projet.',
        openDrawer: 'Ouvrir le panneau',
        description:
          'ConfirmDialog gère le piège de focus, Escape et un état asynchrone en attente ; les toasts sont impératifs (toast.success()) et s’empilent au-dessus de chaque superposition.',
        confirmTitle: 'Supprimer le projet ?',
        confirmDescription: 'Cela supprime définitivement le projet et ses exécutions. Action irréversible.',
        confirm: 'Supprimer',
        deleted: 'Projet supprimé',
        savedTitle: 'Enregistré',
        savedBody: 'Vos modifications sont en ligne',
        rateLimitedTitle: 'Limite atteinte',
        rateLimitedBody: 'Nouvelle tentative dans 3 s',
        headsUpTitle: 'À noter',
        headsUpBody: 'Nouvelle version disponible',
        drawerTitle: 'Filtrer les exécutions',
        drawerDescription: 'Panneau avec formulaire, fermeture par Escape ou clic sur l’arrière-plan.',
        noteLabel: 'Note',
        notePlaceholder: 'Uniquement les échecs, dernières 24 h.',
        apply: 'Appliquer',
        applied: 'Filtre appliqué',
        noNote: 'Aucune note ajoutée',
      },
      flow: {
        steps: {
          basics: { label: 'Bases', description: 'Nom et responsable' },
          access: { label: 'Accès', description: 'Rôles et SSO' },
          billing: { label: 'Facturation', description: 'Offre et sièges' },
          review: { label: 'Revue' },
        },
        summary: 'Étape {current} sur {total} : {label}',
        descriptionSuffix: ' ({description})',
        back: 'Retour',
        next: 'Suivant',
        states: { completed: ' (terminée)', current: ' (étape actuelle)', upcoming: ' (à venir)' },
      },
    },
  },
  about: {
    title: 'À propos de Slipstream UI',
    description:
      'Un petit projet open source avec une seule thèse : les agents de code sont aussi des utilisateurs, et ils méritent des contrats lisibles par machine.',
    updated: 'Novembre 2026',
    sections: [
      {
        heading: 'Pourquoi ce projet existe',
        blocks: [
          {
            type: 'p',
            text: 'Les assistants de code IA écrivent bien du React, mais retiennent mal les noms exacts de props, les champs requis et les règles d’accessibilité d’un design system qu’ils n’ont jamais vu. La solution habituelle consiste à ajouter du contexte ou un README plus long. Les deux dérivent dès qu’un composant change.',
          },
          {
            type: 'p',
            text: 'Slipstream UI inverse la direction : la source de vérité est livrée avec le code. Chacun des {componentCount} composants porte un `COMPONENT_MANIFEST` ; un serveur MCP sert ces manifestes et `validate_usage` vérifie le JSX généré par rapport à eux avant qu’il n’atteigne votre éditeur.',
          },
        ],
      },
      {
        heading: 'Principes',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Les agents sont des utilisateurs de première classe.** Un contrat qu’un agent peut interroger est aussi important qu’un tableau de props qu’un humain peut lire.',
              '**Sans état par conception.** Les composants rendent ; vous possédez l’état, le transport et les données. Aucun verrouillage runtime, aucun provider caché.',
              '**L’accessibilité n’est pas une variante.** Le comportement clavier, le câblage ARIA et les chemins reduced-motion font partie du contrat du composant et sont couverts par les suites jest-axe.',
              '**Vous possédez le code.** Installez via les paquets npm ou le registre compatible shadcn et gardez la source dans votre dépôt.',
            ],
          },
        ],
      },
      {
        heading: 'Qui le maintient',
        blocks: [
          {
            type: 'p',
            text: 'Slipstream UI est construit et maintenu ouvertement par [Michael McShinsky]({githubProfile}). Les issues, discussions et pull requests sont les bienvenues dans le [dépôt GitHub]({repo}).',
          },
          {
            type: 'p',
            text: 'Version actuelle : `v{version}`. Le projet suit le versionnage sémantique et publie depuis la CI avec la provenance npm.',
          },
        ],
      },
      {
        heading: 'Comment vérifier les affirmations',
        blocks: [
          {
            type: 'ul',
            items: [
              '[Lisez un manifeste](/docs/ai-manifests) et comparez-le avec la source du composant.',
              '[Lancez le serveur MCP](/docs/mcp) et appelez `validate_usage` sur un extrait volontairement erroné.',
              '[Consultez la déclaration d’accessibilité](/accessibility) et le périmètre d’audit automatisé.',
              '[Politique de sécurité]({repo}/blob/main/SECURITY.md) et [security.txt](/.well-known/security.txt).',
            ],
          },
        ],
      },
    ],
  },
  contact: {
    title: 'Contact',
    description: 'Joignez les mainteneurs sur GitHub : rapports de bugs, questions et signalements de sécurité ont chacun un canal dédié.',
    channels: [
      {
        heading: 'Rapports de bugs',
        body: 'Quelque chose est cassé ou se comporte bizarrement ? [Ouvrez une issue]({repo}/issues/new) avec la page, la technologie d’assistance ou l’agent utilisé, et ce que vous attendiez.',
        ctaLabel: 'Ouvrir une issue',
        ctaHref: '{repo}/issues/new',
      },
      {
        heading: 'Questions et idées',
        body: 'Questions d’usage, idées de fonctionnalités et « est-ce que ça existe ? » ont leur place dans les [GitHub Discussions]({repo}/discussions).',
        ctaLabel: 'Démarrer une discussion',
        ctaHref: '{repo}/discussions',
      },
      {
        heading: 'Sécurité',
        body: 'Ne signalez pas publiquement de vulnérabilités. Suivez la [politique de sécurité]({repo}/blob/main/SECURITY.md) pour un signalement privé.',
        ctaLabel: 'Lire SECURITY.md',
        ctaHref: '{repo}/blob/main/SECURITY.md',
      },
    ],
  },
  accessibility: {
    title: 'Déclaration d’accessibilité',
    description:
      'Slipstream UI vise le niveau AA de WCAG 2.2 pour la bibliothèque de composants et ce site de documentation.',
<<<<<<< HEAD
    updated: 'Décembre 2026',
=======
    updated: 'Novembre 2026',
>>>>>>> feat/french-site-copy
    sections: [
      {
        heading: 'Objectif de conformité',
        blocks: [
          {
            type: 'p',
            text: 'La bibliothèque de composants et ce site sont développés selon [WCAG 2.2 niveau AA](https://www.w3.org/TR/WCAG22/). Les régressions d’accessibilité sont traitées comme des bugs, pas comme des améliorations.',
          },
          {
            type: 'p',
            text: 'Cette déclaration couvre les preuves automatisées de conformité ainsi que les lacunes connues. Ce n’est pas une affirmation de conformité manuelle complète : les tests avec technologies d’assistance et utilisateurs réels sont en cours.',
          },
        ],
      },
      {
        heading: 'Comment la bibliothèque est testée',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Suites jest-axe** sur chaque composant, exécutées en CI à chaque pull request.',
              '**Comportement clavier** implémenté dans le contrat du composant (tabindex mobile dans les widgets composites, gestion d’Escape et des flèches, anneaux de focus visibles).',
              '**Reduced motion** respecté par les indicateurs de streaming, les panneaux, les dialogues et les comportements de défilement.',
              '**Contrats ARIA** documentés dans chaque COMPONENT_MANIFEST et appliqués par les mêmes règles que les agents voient via MCP.',
            ],
          },
          {
            type: 'p',
            text: 'Consultez le [guide d’accessibilité pour les interfaces générées par IA](/docs/guides/accessibility-ai) pour les détails par composant.',
          },
        ],
      },
      {
        heading: 'Comment ce site est testé',
        blocks: [
          {
            type: 'p',
            text: 'Le site de documentation exécute un audit axe-core automatisé sur ses routes principales dans le cadre de la checklist de release. L’audit couvre les règles WCAG 2.0/2.1/2.2 A et AA et est reproductible depuis le dépôt :',
          },
          {
            type: 'code',
            text: 'pnpm --filter slipstream-ui-docs build\npnpm --filter slipstream-ui-docs start -- -p 3111\npnpm --filter slipstream-ui-docs audit:a11y -- http://localhost:3111',
          },
          {
            type: 'p',
<<<<<<< HEAD
            text: 'Routes couvertes : accueil, index des docs, installation, pages de composants représentatives, MCP, gabarits, nouveautés, à propos, cette page, contact, le rapport de conformité, la matrice des navigateurs, le versionnage et les pages légales. Chaque route est auditée en **mode clair et sombre**, avec un échantillon français pour le chrome traduit. Les preuves, dont la dernière exécution et les éventuelles violations, sont publiées dans le [rapport de conformité d’accessibilité](/accessibility/conformance). Lighthouse a rapporté une accessibilité de 100 sur les routes échantillonnées en novembre 2026.',
=======
            text: 'Routes couvertes : accueil, index des docs, installation, pages de composants représentatives, MCP, gabarits, nouveautés, à propos, cette page, contact et les pages légales. Chaque route est auditée en **mode clair et sombre**. Le 4 novembre 2026, la suite a réussi sur les 13 routes dans les deux schémas (26 exécutions de page, 0 violation), et Lighthouse a rapporté une accessibilité de 100 sur les routes échantillonnées.',
>>>>>>> feat/french-site-copy
          },
          {
            type: 'p',
            text: 'Les outils automatisés détectent une partie des problèmes ; ils ne peuvent pas valider l’ordre de lecture, l’accomplissement des tâches ou la qualité du texte alternatif.',
          },
        ],
      },
      {
        heading: 'Couverture des composants',
        blocks: [
          {
            type: 'p',
            text: 'Les {componentCount} composants fournissent une assertion jest-axe et une section accessibilité dans leur COMPONENT_MANIFEST. Les composants interactifs ont aussi des tests clavier et de focus.',
          },
          {
            type: 'ul',
            items: [
              '**Automatisé :** règles axe par composant, audits de routes en clair et sombre, tests d’interaction clavier, variantes reduced-motion et assertions de rôle/état.',
              '**En cours :** passes manuelles de tâches au lecteur d’écran (NVDA, VoiceOver), zoom 400 % et ordre de lecture RTL avec contenu traduit.',
              '**Non revendiqué :** la conformité de chaque composition construite par un consommateur. Réussir les tests d’un composant n’équivaut pas à un produit conforme.',
            ],
          },
        ],
      },
      {
        heading: 'Limites connues',
        blocks: [
          {
            type: 'ul',
            items: [
              'Un audit manuel complet au lecteur d’écran (NVDA sous Windows, VoiceOver sous macOS/iOS) n’est pas encore terminé. La couverture automatisée ne le remplace pas.',
              'Le contenu tiers lié depuis la documentation (GitHub, pages de standards externes) échappe à notre contrôle.',
              'Certaines démos interactives simulent le streaming et le comportement d’un agent avec des minuteries ; elles sont illustratives et utilisables au clavier, mais ne sont pas des transports de production.',
            ],
          },
        ],
      },
      {
        heading: 'Signaler un obstacle',
        blocks: [
          {
            type: 'p',
            text: 'Si quelque chose vous bloque, [ouvrez une issue]({repo}/issues/new) avec la page, la technologie d’assistance utilisée et ce que vous attendiez. Les signalements sensibles doivent suivre la [politique de sécurité]({repo}/blob/main/SECURITY.md). Vous pouvez aussi écrire à [{email}](mailto:{email}).',
          },
          { type: 'p', text: 'Nous visons à accuser réception des signalements d’accessibilité sous cinq jours ouvrés.' },
        ],
      },
    ],
  },
  privacy: {
    title: 'Politique de confidentialité',
    description:
      'Version courte : nous stockons votre préférence de thème, nous ne mesurons le trafic que si vous acceptez les cookies, et nous ne diffusons jamais de publicité ni de suivi inter-sites.',
    updated: 'Novembre 2026',
    sections: [
      {
        heading: 'Ce que nous stockons sur votre appareil',
        blocks: [
          {
            type: 'ul',
            items: [
              '`slipstream-theme` : votre préférence clair/sombre, pour éviter que le site affiche le mauvais thème au chargement.',
              '`slipstream-consent` : votre choix en matière de cookies, pour ne pas vous le redemander.',
            ],
          },
          { type: 'p', text: 'Aucune de ces valeurs n’est envoyée à un serveur. Vous pouvez les réinitialiser dans les [préférences de confidentialité](#preferences).' },
        ],
      },
      {
        heading: 'Mesure d’audience',
        blocks: [
          {
            type: 'p',
<<<<<<< HEAD
            text: 'La mesure d’audience est **désactivée par défaut**. Si vous choisissez « Tout accepter », nous chargeons Google Analytics 4 (identifiant `G-QDQXNJV9MD`) et le beacon Cloudflare Web Analytics sans cookies (données agrégées Core Web Vitals et performances). GA4 dépose des cookies `_ga` first-party et enregistre les pages vues, la page de provenance et des informations grossières sur l’appareil et le navigateur. GA4 ne journalise ni ne stocke les adresses IP, et nous désactivons Google Signals et les signaux de personnalisation publicitaire afin que la propriété ne produise que des rapports agrégés. Google et Cloudflare traitent ces données pour nous en tant que sous-traitants et peuvent les stocker hors de votre pays.',
=======
            text: 'La mesure d’audience est **désactivée par défaut**. Si vous choisissez « Tout accepter », nous chargeons Google Analytics 4 (identifiant `G-QDQXNJV9MD`). Il dépose des cookies `_ga` first-party et enregistre les pages vues, la page de provenance et des informations grossières sur l’appareil et le navigateur. GA4 ne journalise ni ne stocke les adresses IP, et nous désactivons Google Signals et les signaux de personnalisation publicitaire afin que la propriété ne produise que des rapports agrégés. Google traite ces données pour nous en tant que sous-traitant et peut les stocker hors de votre pays.',
>>>>>>> feat/french-site-copy
          },
          {
            type: 'p',
            text: 'Nous ne chargeons jamais de scripts publicitaires, de reciblage ou de rejeu de session. Vous pouvez modifier ou retirer votre consentement à tout moment dans les [préférences de confidentialité](#preferences) ; la réinitialisation supprime les cookies `_ga` et la bannière réapparaît à votre prochaine visite.',
          },
        ],
      },
      {
        heading: 'Messages de contact',
        blocks: [
          {
            type: 'p',
            text: 'Nous n’exploitons pas de formulaire de contact. Vous nous joignez via les canaux GitHub listés sur la page contact : issues pour les bugs, Discussions pour les questions et le canal privé de SECURITY.md pour les vulnérabilités. GitHub traite les données de profil et le contenu que vous y soumettez selon sa propre politique de confidentialité. Nous les utilisons uniquement pour vous répondre et conservons la correspondance jusqu’à 24 mois.',
          },
        ],
      },
      {
        heading: 'Requêtes tierces',
        blocks: [
          {
            type: 'p',
<<<<<<< HEAD
            text: 'Hormis le tag Google Analytics et le beacon Cloudflare Web Analytics décrits ci-dessus, qui ne se chargent qu’après acceptation de la mesure d’audience, le site n’effectue aucune requête tierce en votre nom. Les liens vers GitHub et npm (le bouton « Étoile sur GitHub », les noms de paquets, les liens du dépôt) sont des hyperliens ordinaires : ils ouvrent ces sites dans un nouvel onglet, et ces services reçoivent votre adresse IP et votre user agent selon leurs propres politiques, comme tout site que vous visitez.',
          },
          {
            type: 'p',
            text: 'Sous-traitants et finalité : notre hébergeur (journaux de requêtes), Cloudflare (hébergement/CDN et Web Analytics sans cookies, mesure d’audience uniquement avec consentement) et Google (mesure d’audience, uniquement avec consentement). GitHub et npm ne sont pas des sous-traitants : ils ne voient votre visite que si vous choisissez de suivre un lien vers eux.',
=======
            text: 'Hormis le tag Google Analytics décrit ci-dessus, qui ne se charge qu’après acceptation de la mesure d’audience, le site n’effectue aucune requête tierce en votre nom. Les liens vers GitHub et npm (le bouton « Étoile sur GitHub », les noms de paquets, les liens du dépôt) sont des hyperliens ordinaires : ils ouvrent ces sites dans un nouvel onglet, et ces services reçoivent votre adresse IP et votre user agent selon leurs propres politiques, comme tout site que vous visitez.',
          },
          {
            type: 'p',
            text: 'Sous-traitants et finalité : notre hébergeur (journaux de requêtes) et Google (mesure d’audience, uniquement avec consentement). GitHub et npm ne sont pas des sous-traitants : ils ne voient votre visite que si vous choisissez de suivre un lien vers eux.',
>>>>>>> feat/french-site-copy
          },
        ],
      },
      {
        heading: 'Journaux d’hébergement',
        blocks: [
          {
            type: 'p',
            text: 'Notre hébergeur enregistre des journaux de requêtes standard (adresse IP, user agent, URL demandée) pour la sécurité et la prévention des abus, conservés selon sa politique.',
          },
        ],
      },
      {
        heading: 'Ce que nous ne faisons pas',
        blocks: [
          {
            type: 'ul',
            items: [
              'Aucun pixel publicitaire ni de reciblage.',
              'Aucune vente ni location de données personnelles.',
              'Aucun profil publicitaire ni suivi inter-sites.',
            ],
          },
        ],
      },
      {
        heading: 'Vos droits',
        blocks: [
          {
            type: 'p',
            text: 'Selon votre lieu de résidence, vous pouvez avoir le droit d’accéder, de corriger, d’exporter ou de supprimer les données personnelles que nous détenons, et de vous opposer à leur traitement. Écrivez à [{email}](mailto:{email}) et nous répondrons sous 30 jours. Vous pouvez aussi déposer une réclamation auprès de votre autorité de contrôle locale.',
          },
        ],
      },
      {
        heading: 'Enfants',
        blocks: [{ type: 'p', text: 'Ce site est une ressource pour développeurs et ne s’adresse pas aux enfants de moins de 16 ans.' }],
      },
      {
        heading: 'Modifications',
        blocks: [
          {
            type: 'p',
            text: 'Nous mettrons à jour cette page et sa date de « dernière mise à jour » lorsque les pratiques changeront. Voir aussi nos [conditions d’utilisation](/terms).',
          },
        ],
      },
      {
        heading: 'Contact',
        blocks: [{ type: 'p', text: 'Questions sur cette politique : [{email}](mailto:{email}).' }],
      },
    ],
  },
  terms: {
    title: 'Conditions d’utilisation',
    description: 'Conditions en langage clair pour ce site et les paquets Slipstream UI.',
    updated: 'Novembre 2026',
    sections: [
      {
        heading: 'Le logiciel',
        blocks: [
          {
            type: 'p',
            text: 'Les paquets Slipstream UI sont publiés sous [licence MIT]({repo}/blob/main/LICENSE). Vous pouvez les utiliser, les modifier et les redistribuer commercialement, à condition d’inclure la notice de copyright et la notice d’autorisation. Le texte de la licence prévaut en cas de conflit avec cette page.',
          },
        ],
      },
      {
        heading: 'Absence de garantie',
        blocks: [
          {
            type: 'p',
            text: 'Le site, la documentation, les manifestes, l’outillage MCP et les paquets sont fournis **en l’état**, sans garantie d’aucune sorte, expresse ou implicite, y compris l’adéquation à un usage particulier. Il vous appartient de relire le code généré et de prendre vos propres décisions produit.',
          },
        ],
      },
      {
        heading: 'Code généré et validation',
        blocks: [
          {
            type: 'ul',
            items: [
              '`validate_usage` vérifie les props, les props requises et les règles de composition documentées dans le manifeste d’un composant. Il ne prouve ni le comportement à l’exécution, ni la justesse visuelle, ni la sécurité, ni la complétude fonctionnelle.',
              'Les contrôles d’accessibilité automatisés sont des preuves de couverture, pas une certification de conformité WCAG. Les tests manuels dans votre propre produit restent de votre responsabilité.',
              'Vous êtes responsable de la relecture, des tests et de la sécurisation de tout code que vous ou un agent générez, y compris le code produit avec les manifestes ou les outils MCP de Slipstream UI.',
            ],
          },
        ],
      },
      {
        heading: 'Marques et image de marque',
        blocks: [
          {
            type: 'p',
            text: 'La licence MIT couvre le code source. Elle n’accorde aucun droit sur le nom Slipstream UI, le logo ou d’autres identifiants de marque. Les distributions forkées ou modifiées ne doivent pas laisser entendre une approbation par le projet.',
          },
        ],
      },
      {
        heading: 'Sécurité',
        blocks: [
          {
            type: 'p',
            text: 'Signalez les vulnérabilités en privé via la procédure de [SECURITY.md]({repo}/blob/main/SECURITY.md) ou les avis de sécurité GitHub. N’ouvrez pas d’issue publique pour une vulnérabilité non corrigée.',
          },
        ],
      },
      {
        heading: 'Usage acceptable',
        blocks: [
          {
            type: 'ul',
            items: [
              'N’utilisez pas le site pour enfreindre la loi, violer des droits ou diffuser des logiciels malveillants.',
              'Ne tentez pas de perturber ou de surcharger l’infrastructure d’hébergement.',
              'Ne présentez pas des versions modifiées des paquets comme des versions officielles.',
              'Des limites de débit et des attentes d’usage équitable s’appliquent à tout point de terminaison hébergé.',
            ],
          },
        ],
      },
      {
        heading: 'Limitation de responsabilité',
        blocks: [
          {
            type: 'p',
            text: 'Dans toute la mesure permise par la loi, les mainteneurs ne sont pas responsables des dommages indirects, accessoires ou consécutifs, ni des pertes de profits ou de données, résultant de l’utilisation du site ou des paquets.',
          },
        ],
      },
      {
        heading: 'Liens et services tiers',
        blocks: [
          {
            type: 'p',
            text: 'Le site renvoie vers GitHub, npm et d’autres services tiers. Leurs conditions et politiques de confidentialité s’appliquent à votre usage de ces services.',
          },
        ],
      },
      {
        heading: 'Modifications',
        blocks: [
          {
            type: 'p',
            text: 'Nous pouvons mettre à jour ces conditions ; la date de « dernière mise à jour » change en conséquence. Continuer à utiliser le site après une mise à jour vaut acceptation des conditions révisées.',
          },
        ],
      },
      {
        heading: 'Contact',
        blocks: [
          {
            type: 'p',
            text: 'Questions sur ces conditions : [{email}](mailto:{email}). Voir aussi la [politique de confidentialité](/privacy).',
          },
        ],
      },
    ],
  },
};
