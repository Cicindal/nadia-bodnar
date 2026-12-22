// Source of truth for gallery images.
// To enrich a work, add metadata in `artworkMetadata` using the image path as key.
// Supported optional fields: `title`, `series`, `dimensions`, `price`, `sold`, `alt`, `addedOn`, `description` (text or language map), `imageWidth`, `imageHeight`.

const galleryData = {
  floral: [
    "1_Floral/aquarelle-florale-01-vase-bleu-fleurs-jaunes.jpg",
    "1_Floral/aquarelle-florale-02-fleurs-sauvages-roses-jaunes.jpg",
    "1_Floral/aquarelle-florale-03-tournesol-baies-colorees.jpg",
    "1_Floral/aquarelle-florale-04-branches-fleuries-roses.jpg",
    "1_Floral/aquarelle-florale-05-bouquet-baies-automne.jpg",
    "1_Floral/aquarelle-florale-06-femme-jardin-tropical.jpg",
    "1_Floral/aquarelle-florale-07-visage-jeune-fille-feuillage.jpg",
    "1_Floral/aquarelle-florale-08-hortensias-baies-pastel.jpg",
    "1_Floral/aquarelle-florale-09-femme-robe-noire-fleurs-jaunes.jpg",
    "1_Floral/aquarelle-florale-10-paysage-orageux-phare-fleurs.jpg",
    "1_Floral/aquarelle-florale-11-fruits-rouges-feuilles-dorees.jpg",
    "1_Floral/aquarelle-florale-12-marguerites-cruche-bleue-verre-vin.jpg",
    "1_Floral/aquarelle-florale-13-abstrait-fleurs-tropicales.jpg",
    "1_Floral/aquarelle-florale-14-baies-branches-blanches.jpg",
    "1_Floral/aquarelle-florale-15-fleurs-abstraites-bleues-violettes.jpeg",
    "1_Floral/aquarelle-florale-16-marguerites-cruche-bleue.jpeg",
    "1_Floral/aquarelle-florale-17-tronc-arbre-fleurs-vertes.jpeg",
    "1_Floral/aquarelle-florale-18-branches-fleurs-roses.jpeg",
    "1_Floral/aquarelle-florale-19-baies-branches-blanches.jpeg",
    "1_Floral/aquarelle-florale-20-citrons-vase-bleu-nature-morte.jpeg",
    "1_Floral/aquarelle-florale-21-prairie-chaude-fleurs-abstraites.jpeg",
    "1_Floral/aquarelle-florale-22-arbre-hortensias-lilas.jpeg",
    "1_Floral/aquarelle-florale-23-baies-rouges-fleurs-blanches.jpeg",
    "1_Floral/aquarelle-florale-24-fruits-rouges-feuilles-dorees.jpeg",
    "1_Floral/aquarelle-florale-25-fleurs-violettes-dentelle.jpeg",
    "1_Floral/aquarelle-florale-26-marguerites-blanches-fond-vert.jpeg",
    "1_Floral/aquarelle-florale-27-orchidees-sauvages-roses-jaunes.jpeg",
    "1_Floral/aquarelle-florale-28-le-gout-du-sud-citrons.jpg"
  ],
  portraits: [
    "2_Portraits/femme-aux-lunettes.jpg",
    "2_Portraits/portrait-aquarelle-01-femme-cheveux-courts.jpg",
    "2_Portraits/portrait-aquarelle-02-jeune-femme-souriante-cheveux-gris.jpg",
    "2_Portraits/portrait-aquarelle-03-homme-barbe-blanche-lunettes-rouges.jpg",
    "2_Portraits/portrait-aquarelle-04-enfants-sous-arbre-dore.jpg",
    "2_Portraits/portrait-aquarelle-05-enfant-bonnet-hiver.jpg",
    "2_Portraits/portrait-aquarelle-06-homme-barbe-beret-echarpe-orange.jpg",
    "2_Portraits/portrait-aquarelle-07-femme-brune-echarpe.jpg",
    "2_Portraits/portrait-aquarelle-08-jeune-femme-fond-vert.jpg",
    "2_Portraits/portrait-aquarelle-09-jeune-homme-profil.jpg",
    "2_Portraits/portrait-aquarelle-10-visage-expressif-double.jpg",
    "2_Portraits/portrait-aquarelle-11-jeune-fille-lunettes-mariniere.jpg",
    "2_Portraits/portrait-aquarelle-12-femme-chapeau-bleu.jpg",
    "2_Portraits/portrait-aquarelle-13-femme-rousse-chapeau-rouge.jpg",
    "2_Portraits/portrait-aquarelle-14-musiciens-cafe-interieur.jpg",
    "2_Portraits/portrait-aquarelle-15-enfant-blond.jpg",
    "2_Portraits/portrait-aquarelle-16-femme-blonde-regard-doux.jpg",
    "2_Portraits/portrait-aquarelle-17-homme-age-chauve.jpg",
    "2_Portraits/portrait-aquarelle-18-visage-feminin-couleurs-vives.jpg",
    "2_Portraits/portrait-aquarelle-19-homme-age-barbe-blanche.jpg",
    "2_Portraits/portrait-aquarelle-20-homme-souriant-fond-jaune.jpg",
    "2_Portraits/portrait-aquarelle-21-femme-enceinte-miroir.jpg",
    "2_Portraits/portrait-aquarelle-22-jeune-homme-pull-sombre.jpg",
    "2_Portraits/portrait-aquarelle-23-homme-chauve-rose-bleu.jpg",
    "2_Portraits/portrait-aquarelle-24-femme-brune-echarpe-rose.jpg",
    "2_Portraits/portrait-aquarelle-25-homme-casquette-lunettes.jpg",
    "2_Portraits/portrait-aquarelle-26-fille-chapeau-rose-lunettes.jpg",
    "2_Portraits/portrait-aquarelle-27-jeune-femme-blonde-serieuse.jpg",
    "2_Portraits/portrait-aquarelle-28-garcon-lunettes-rondes.jpg",
    "2_Portraits/portrait-aquarelle-29-femme-blonde-lunettes.jpg",
    "2_Portraits/portrait-aquarelle-30-femme-souriante-chapeau-paille.jpg",
    "2_Portraits/portrait-aquarelle-31-homme-barbe-rousse-casquette.jpg",
    "2_Portraits/portrait-aquarelle-32-homme-age-telephone.jpg",
    "2_Portraits/portrait-aquarelle-33-deux-enfants-assis.jpg",
    "2_Portraits/portrait-aquarelle-34-fille-chapeau-bleu.jpg",
    "2_Portraits/portrait-aquarelle-35-femme-blonde-fond-vert.jpg",
    "2_Portraits/portrait-aquarelle-36-homme-barbe-costume.jpg",
    "2_Portraits/portrait-aquarelle-37-danseuse-assise.jpg",
    "2_Portraits/portrait-aquarelle-38-homme-lunettes.jpg",
    "2_Portraits/portrait-aquarelle-39-femme-profil-fond-bleu.jpg",
    "2_Portraits/portrait-aquarelle-40-garcon-chapeau-paille.jpg",
    "2_Portraits/portrait-aquarelle-41-femme-tresse.jpg",
    "2_Portraits/portrait-aquarelle-42-homme-souriant.jpg",
    "2_Portraits/portrait-aquarelle-43-mariee-voile-blanc.jpg",
    "2_Portraits/portrait-aquarelle-44-catalan-de-souche-barbe-blanche.jpeg",
    "2_Portraits/portrait-aquarelle-45-nu-assis-couleur-de-femme.jpg",
    "2_Portraits/portrait-aquarelle-47-femme-allongee-couleurs-matinales.jpg",
    "2_Portraits/portrait-aquarelle-48-femme-assise-couleurs-matinales.jpg",
    "2_Portraits/portrait-aquarelle-46-nu-couleurs-matinales.jpg",
    "2_Portraits/portrait-aquarelle-49-visiteur-musee-regard-tableau.jpg",
    "2_Portraits/portrait-aquarelle-50-garcon-lunettes-cheveux-roux.jpg"
  ],
  paysages: [
    "4_Paysages/paysage-aquarelle-01-bateau-port-pieux-bois.jpg",
    "4_Paysages/paysage-aquarelle-02-collioure-clocher-port-voilier.jpg",
    "4_Paysages/paysage-aquarelle-03-voilier-vagues-bleues.jpg",
    "4_Paysages/paysage-aquarelle-04-voilier-coucher-soleil-orange.jpg",
    "4_Paysages/paysage-aquarelle-05-bateau-catalan-collioure.jpg",
    "4_Paysages/paysage-aquarelle-06-bateau-catalan-drapeau.jpg",
    "4_Paysages/paysage-aquarelle-07-eglise-village-arbres.jpg",
    "4_Paysages/paysage-aquarelle-08-petit-voilier-lune.jpg",
    "4_Paysages/paysage-aquarelle-09-cote-collioure-mer.jpg",
    "4_Paysages/paysage-aquarelle-10-lac-montagnes-planches-voile.jpg",
    "4_Paysages/paysage-aquarelle-11-colline-hiver-foret-bleue.jpg",
    "4_Paysages/paysage-aquarelle-12-collioure-littoral.jpg",
    "4_Paysages/paysage-aquarelle-13-chapelle-nuages-orage.jpg",
    "4_Paysages/paysage-aquarelle-14-voilier-blanc-mer-bleue.jpg",
    "4_Paysages/paysage-aquarelle-15-deux-voiliers-mer.jpg",
    "4_Paysages/paysage-aquarelle-16-bateau-catalan-voile-rouge-jaune.jpg",
    "4_Paysages/paysage-aquarelle-17-voilier-brume-marine.jpg",
    "4_Paysages/paysage-aquarelle-18-eglise-dombes-ciel-bleu.jpg",
    "4_Paysages/paysage-aquarelle-19-route-hiver-neige-arbres.jpg",
    "4_Paysages/paysage-aquarelle-20-palais-rois-majorque-perpignan.jpg"
  ],
  city: [
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-01-danseuses-ballet-coulisses.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-02-facade-village-volets-verts.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-03-jeunes-filles-lecture-interieur.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-04-amis-autour-table.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-05-enfants-plage.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-06-femme-velo-fleurs.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-07-promenade-tour-eiffel.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-08-couple-cafe-montmartre.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-09-fleuriste-rue-paris.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-10-porte-ville-facade-rouge.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-11-groupe-cafe.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-12-voyageurs-train-cafe.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-13-repetition-ballet-tutu-rose.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-14-facade-ocre-rue.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-15-musiciens-nuit-foule.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-16-cycliste-echarpe-rouge.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-17-caleche-paris-ancien.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-18-femme-robe-rouge-rue.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-19-rue-pluie-voitures.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-20-paris-belle-epoque.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-21-paris-face-cachee-fleuriste.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-22-musiciens-cafe-paris.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-23-immeuble-angle-paris.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-24-immeuble-paris-balcons.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-25-trois-amis-cafe.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-26-fleuriste-rue-marche.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-27-kiosque-rue-paris.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-28-serveur-cafe-paris.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-29-groupe-terrasse-cafe.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-30-cathedrale-rue-paris.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-31-cheval-rue-ville.jpg",
    "5_VieCitadine_figuratif/vie-citadine-aquarelle-32-femme-velo-panier-fleurs.jpeg"
  ],
  illustrations: [
    "3_Illustrations/cheval-a-la-criniere-au-vent.jpeg",
    "3_Illustrations/jeune-fille-a-la-cle.jpeg",
    "3_Illustrations/sous-les-parapluies.jpeg",
    "3_Illustrations/maison-et-branches.jpeg",
    "3_Illustrations/couverture-mizh-seretom-i-dnistrom.jpeg",
    "3_Illustrations/visage-aux-fleurs-et-aux-feuilles.jpeg",
    "3_Illustrations/eve.jpg",
    "3_Illustrations/bleus-de-juin.jpg",
    "3_Illustrations/illustration-aquarelle-01-enfants-pluie-chats-tournesols.jpg",
    "3_Illustrations/illustration-aquarelle-02-personnage-bleu-squelette.jpg",
    "3_Illustrations/illustration-aquarelle-03-femme-plantes-tropicales.jpg",
    "3_Illustrations/illustration-aquarelle-04-couple-neige-fleurs.jpg",
    "3_Illustrations/illustration-aquarelle-05-livre-ouvert-champ-oiseau.jpg",
    "3_Illustrations/illustration-aquarelle-06-femme-rousse-livre-telephone.jpg",
    "3_Illustrations/illustration-aquarelle-07-couverture-amazoniya.jpg",
    "3_Illustrations/illustration-aquarelle-08-tramontane-vent-animaux.jpg"
  ]
};
const artworkMetadata = {
  "3_Illustrations/cheval-a-la-criniere-au-vent.jpeg": {
    title: "Cheval à la crinière au vent",
    series: "Série : L'illustration",
    addedOn: "2026-11-05",
    alt: "Illustration en noir et blanc d'une tête de cheval à la crinière au vent, par Nadia BODNAR"
  },
  "3_Illustrations/jeune-fille-a-la-cle.jpeg": {
    title: "Jeune fille à la clé",
    series: "Série : L'illustration",
    addedOn: "2026-11-05",
    alt: "Jeune fille, clé et cadenas en forme de cœur dans un décor imaginaire, illustration de Nadia BODNAR"
  },
  "3_Illustrations/sous-les-parapluies.jpeg": {
    title: "Sous les parapluies",
    series: "Série : L'illustration",
    addedOn: "2026-11-05",
    alt: "Deux jeunes filles sous des parapluies avec des maisons, un chien et un chat, illustration de Nadia BODNAR"
  },
  "3_Illustrations/maison-et-branches.jpeg": {
    title: "Maison et branches",
    series: "Série : L'illustration",
    addedOn: "2026-11-05",
    alt: "Maison et branches d'arbres en noir et blanc, illustration de Nadia BODNAR"
  },
  "3_Illustrations/couverture-mizh-seretom-i-dnistrom.jpeg": {
    title: "Entre le Seret et le Dniestr",
    series: "Série : L'illustration",
    addedOn: "2026-11-05",
    alt: "Couverture illustrée Між Серетом і Дністром, avec un village et des personnages en costumes traditionnels"
  },
  "3_Illustrations/visage-aux-fleurs-et-aux-feuilles.jpeg": {
    title: "Visage aux fleurs et aux feuilles",
    series: "Série : L'illustration",
    addedOn: "2026-11-05",
    alt: "Visage féminin entouré de fleurs, de cheveux et de feuillages, illustration en noir et blanc de Nadia BODNAR"
  },
  "2_Portraits/femme-aux-lunettes.jpg": { sold: true,
    title: "Femme aux lunettes",
    series: "Série : Portraits",
    imageWidth: 1440,
    imageHeight: 1440,
    addedOn: "2026-10-26",
    alt: "Portrait à l'aquarelle d'une femme de face aux grandes lunettes noires, par Nadia BODNAR"
  },
  "3_Illustrations/eve.jpg": {
    title: "Ève",
    series: "Série : L'illustration",
    dimensions: "72x55 cm",
    price: "465 €",
    addedOn: "2026-10-26",
    alt: "Ève, une femme rousse tenant un téléphone, aquarelle de Nadia BODNAR"
  },
  "3_Illustrations/bleus-de-juin.jpg": {
    title: "Bleus de Juin",
    series: "Série : L'illustration",
    dimensions: "45x30 cm",
    price: "300 €",
    alt: "Illustration Bleus de Juin"
  },
  "1_Floral/aquarelle-florale-01-vase-bleu-fleurs-jaunes.jpg": {
    title: "Vase bleu et fleurs jaunes",
    sold: true,
    alt: "Aquarelle florale avec vase bleu et fleurs jaunes"
  },
  "1_Floral/aquarelle-florale-13-abstrait-fleurs-tropicales.jpg": {
    title: "Abstrait fleurs",
    series: "Série 24 : Bouquets de Saison",
    dimensions: "75x55 cm",
    price: "200 €",
    sold: true,
    alt: "Aquarelle Abstrait fleurs, série 24 bouquets de saison"
  },
  "1_Floral/aquarelle-florale-14-baies-branches-blanches.jpg": {
    title: "Fleurs sur la plage abandonnée",
    series: "Série 24 : Bouquets de Saison",
    alt: "Aquarelle Fleurs sur la plage abandonnée"
  },
  "1_Floral/aquarelle-florale-18-branches-fleurs-roses.jpeg": {
    title: "Parfum du Printemps",
    series: "Série 24 : Bouquets de Saison",
    dimensions: "75x55 cm",
    price: "350 €",
    alt: "Aquarelle florale Parfum du Printemps"
  },
  "1_Floral/aquarelle-florale-23-baies-rouges-fleurs-blanches.jpeg": {
    title: "En attendant Noël",
    dimensions: "60х45 cm",
    price: "300 €",
    alt: "Aquarelle florale En attendant Noël"
  },
  "1_Floral/aquarelle-florale-28-le-gout-du-sud-citrons.jpg": {
    title: "Le goût du Sud",
    alt: "Aquarelle Le goût du Sud avec citrons et fleurs jaunes"
  },

  "2_Portraits/portrait-aquarelle-44-catalan-de-souche-barbe-blanche.jpeg": { sold: true,
    title: "Catalan de souche",
    alt: "Aquarelle Catalan de souche"
  },
  "2_Portraits/portrait-aquarelle-45-nu-assis-couleur-de-femme.jpg": { sold: true,
    title: "Couleur de femme 1",
    alt: "Aquarelle Couleur de femme 1"
  },
  "2_Portraits/portrait-aquarelle-46-nu-couleurs-matinales.jpg": {
    title: "Couleurs matinales",
    alt: "Portrait Couleurs matinales"
  },
  "2_Portraits/portrait-aquarelle-47-femme-allongee-couleurs-matinales.jpg": { sold: true,
    title: "Couleurs matinales 2",
    alt: "Portrait Couleurs matinales 2"
  },
  "2_Portraits/portrait-aquarelle-48-femme-assise-couleurs-matinales.jpg": {
    title: "Couleurs matinales 3",
    alt: "Portrait Couleurs matinales 3"
  },
  "2_Portraits/portrait-aquarelle-50-garcon-lunettes-cheveux-roux.jpg": { sold: true,
    title: "Garçon aux lunettes",
    alt: "Portrait à l'aquarelle d'un garçon aux lunettes rondes"
  },
  "4_Paysages/paysage-aquarelle-01-bateau-port-pieux-bois.jpg": {
    title: "Bateau au port",
    alt: "Paysage à l'aquarelle avec bateau au port et pieux de bois"
  },
  "4_Paysages/paysage-aquarelle-16-bateau-catalan-voile-rouge-jaune.jpg": {
    title: "Bateau catalan",
    alt: "Paysage à l'aquarelle avec bateau catalan à voile rouge et jaune"
  },
  "4_Paysages/paysage-aquarelle-17-voilier-brume-marine.jpg": {
    title: "Voilier dans la brume",
    alt: "Paysage à l'aquarelle avec voilier dans la brume marine"
  },
  "4_Paysages/paysage-aquarelle-19-route-hiver-neige-arbres.jpg": {
    title: "Sur la route d'hiver",
    alt: "Paysage Sur la route d'hiver"
  },
  "4_Paysages/paysage-aquarelle-20-palais-rois-majorque-perpignan.jpg": {
    title: "Palais des Rois de Majorque",
    alt: "Aquarelle du Palais des Rois de Majorque à Perpignan"
  },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-20-paris-belle-epoque.jpg": {
    title: "Paris belle époque",
    sold: true,
    alt: "Aquarelle Paris belle époque"
  },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-21-paris-face-cachee-fleuriste.jpg": {
    title: "Paris face cachée",
    sold: true,
    alt: "Aquarelle Paris face cachée"
  },
  "1_Floral/aquarelle-florale-02-fleurs-sauvages-roses-jaunes.jpg": { title: "Fleurs sauvages roses jaunes", sold: true },
  "1_Floral/aquarelle-florale-03-tournesol-baies-colorees.jpg": { title: "Tournesols et baies colorées", sold: true },
  "1_Floral/aquarelle-florale-04-branches-fleuries-roses.jpg": { title: "Branches fleuries roses", sold: true },
  "1_Floral/aquarelle-florale-05-bouquet-baies-automne.jpg": { title: "Bouquet de baies d'automne", sold: true },
  "1_Floral/aquarelle-florale-06-femme-jardin-tropical.jpg": { title: "Femme jardin tropical", sold: true },
  "1_Floral/aquarelle-florale-07-visage-jeune-fille-feuillage.jpg": { title: "Visage de jeune fille et feuillage" },
  "1_Floral/aquarelle-florale-08-hortensias-baies-pastel.jpg": { title: "Hortensias et baies pastel", sold: true },
  "1_Floral/aquarelle-florale-09-femme-robe-noire-fleurs-jaunes.jpg": { title: "Femme en robe noire et fleurs jaunes", sold: true },
  "1_Floral/aquarelle-florale-10-paysage-orageux-phare-fleurs.jpg": { title: "Paysage orageux, phare et fleurs" },
  "1_Floral/aquarelle-florale-11-fruits-rouges-feuilles-dorees.jpg": { title: "Fruits rouges et feuilles dorées" },
  "1_Floral/aquarelle-florale-12-marguerites-cruche-bleue-verre-vin.jpg": { title: "Marguerites, cruche bleue et verre de vin" },
  "1_Floral/aquarelle-florale-15-fleurs-abstraites-bleues-violettes.jpeg": { title: "Fleurs abstraites bleues et violettes" },
  "1_Floral/aquarelle-florale-16-marguerites-cruche-bleue.jpeg": { title: "Marguerites et cruche bleue" },
  "1_Floral/aquarelle-florale-17-tronc-arbre-fleurs-vertes.jpeg": { title: "Tronc d'arbre et fleurs vertes" },
  "1_Floral/aquarelle-florale-19-baies-branches-blanches.jpeg": { title: "Baies et branches blanches" },
  "1_Floral/aquarelle-florale-20-citrons-vase-bleu-nature-morte.jpeg": { title: "Citrons et vase bleu (nature morte)" },
  "1_Floral/aquarelle-florale-21-prairie-chaude-fleurs-abstraites.jpeg": { title: "Prairie chaude et fleurs abstraites" },
  "1_Floral/aquarelle-florale-22-arbre-hortensias-lilas.jpeg": { title: "Arbre, hortensias et lilas" },
  "1_Floral/aquarelle-florale-24-fruits-rouges-feuilles-dorees.jpeg": { title: "Fruits rouges et feuilles dorées" },
  "1_Floral/aquarelle-florale-25-fleurs-violettes-dentelle.jpeg": { title: "Fleurs violettes et dentelle" },
  "1_Floral/aquarelle-florale-26-marguerites-blanches-fond-vert.jpeg": { title: "Marguerites blanches sur fond vert", sold: true },
  "1_Floral/aquarelle-florale-27-orchidees-sauvages-roses-jaunes.jpeg": { title: "Orchidées sauvages roses et jaunes", sold: true },
  "2_Portraits/portrait-aquarelle-01-femme-cheveux-courts.jpg": { sold: true, title: "Femme aux cheveux courts" },
  "2_Portraits/portrait-aquarelle-02-jeune-femme-souriante-cheveux-gris.jpg": { sold: true, title: "Jeune femme souriante aux cheveux gris" },
  "2_Portraits/portrait-aquarelle-03-homme-barbe-blanche-lunettes-rouges.jpg": { sold: true, title: "Homme à la barbe blanche et lunettes rouges" },
  "2_Portraits/portrait-aquarelle-04-enfants-sous-arbre-dore.jpg": { sold: true, title: "Enfants sous l'arbre doré" },
  "2_Portraits/portrait-aquarelle-05-enfant-bonnet-hiver.jpg": { sold: true, title: "Enfant au bonnet d'hiver" },
  "2_Portraits/portrait-aquarelle-06-homme-barbe-beret-echarpe-orange.jpg": { sold: true, title: "Homme au béret et écharpe orange" },
  "2_Portraits/portrait-aquarelle-07-femme-brune-echarpe.jpg": { sold: true, title: "Femme brune à l'écharpe" },
  "2_Portraits/portrait-aquarelle-08-jeune-femme-fond-vert.jpg": { sold: true, title: "Jeune femme sur fond vert" },
  "2_Portraits/portrait-aquarelle-09-jeune-homme-profil.jpg": { sold: true, title: "Jeune homme de profil" },
  "2_Portraits/portrait-aquarelle-10-visage-expressif-double.jpg": { sold: true, title: "Visage expressif double" },
  "2_Portraits/portrait-aquarelle-11-jeune-fille-lunettes-mariniere.jpg": { sold: true, title: "Jeune fille aux lunettes et marinière" },
  "2_Portraits/portrait-aquarelle-12-femme-chapeau-bleu.jpg": { sold: true, title: "Femme au chapeau bleu" },
  "2_Portraits/portrait-aquarelle-13-femme-rousse-chapeau-rouge.jpg": { sold: true, title: "Femme rousse au chapeau rouge" },
  "2_Portraits/portrait-aquarelle-14-musiciens-cafe-interieur.jpg": { title: "Musiciens au café (intérieur)" },
  "2_Portraits/portrait-aquarelle-15-enfant-blond.jpg": { sold: true, title: "Enfant blond" },
  "2_Portraits/portrait-aquarelle-16-femme-blonde-regard-doux.jpg": { sold: true, title: "Femme blonde au regard doux" },
  "2_Portraits/portrait-aquarelle-17-homme-age-chauve.jpg": { sold: true, title: "Homme âgé chauve" },
  "2_Portraits/portrait-aquarelle-18-visage-feminin-couleurs-vives.jpg": { sold: true, title: "Visage féminin aux couleurs vives" },
  "2_Portraits/portrait-aquarelle-19-homme-age-barbe-blanche.jpg": { sold: true, title: "Homme âgé à la barbe blanche" },
  "2_Portraits/portrait-aquarelle-20-homme-souriant-fond-jaune.jpg": { sold: true, title: "Homme souriant sur fond jaune" },
  "2_Portraits/portrait-aquarelle-21-femme-enceinte-miroir.jpg": { sold: true, title: "Femme enceinte devant le miroir" },
  "2_Portraits/portrait-aquarelle-22-jeune-homme-pull-sombre.jpg": { sold: true, title: "Jeune homme au pull sombre" },
  "2_Portraits/portrait-aquarelle-23-homme-chauve-rose-bleu.jpg": { sold: true, title: "Homme chauve rose et bleu" },
  "2_Portraits/portrait-aquarelle-24-femme-brune-echarpe-rose.jpg": { sold: true, title: "Femme brune à l'écharpe rose" },
  "2_Portraits/portrait-aquarelle-25-homme-casquette-lunettes.jpg": { sold: true, title: "Homme à la casquette et lunettes" },
  "2_Portraits/portrait-aquarelle-26-fille-chapeau-rose-lunettes.jpg": { sold: true, title: "Fille au chapeau rose et lunettes" },
  "2_Portraits/portrait-aquarelle-27-jeune-femme-blonde-serieuse.jpg": { sold: true, title: "Jeune femme blonde sérieuse" },
  "2_Portraits/portrait-aquarelle-28-garcon-lunettes-rondes.jpg": { sold: true, title: "Garçon aux lunettes rondes" },
  "2_Portraits/portrait-aquarelle-29-femme-blonde-lunettes.jpg": { sold: true, title: "Femme blonde aux lunettes" },
  "2_Portraits/portrait-aquarelle-30-femme-souriante-chapeau-paille.jpg": { sold: true, title: "Femme souriante au chapeau de paille" },
  "2_Portraits/portrait-aquarelle-31-homme-barbe-rousse-casquette.jpg": { sold: true, title: "Homme à la barbe rousse et casquette" },
  "2_Portraits/portrait-aquarelle-32-homme-age-telephone.jpg": { sold: true, title: "Homme âgé au téléphone" },
  "2_Portraits/portrait-aquarelle-33-deux-enfants-assis.jpg": { sold: true, title: "Deux enfants assis" },
  "2_Portraits/portrait-aquarelle-34-fille-chapeau-bleu.jpg": { sold: true, title: "Fille au chapeau bleu" },
  "2_Portraits/portrait-aquarelle-35-femme-blonde-fond-vert.jpg": { sold: true, title: "Femme blonde sur fond vert" },
  "2_Portraits/portrait-aquarelle-36-homme-barbe-costume.jpg": { sold: true, title: "Homme à la barbe et costume" },
  "2_Portraits/portrait-aquarelle-37-danseuse-assise.jpg": { title: "Danseuse assise" },
  "2_Portraits/portrait-aquarelle-38-homme-lunettes.jpg": { sold: true, title: "Homme aux lunettes" },
  "2_Portraits/portrait-aquarelle-39-femme-profil-fond-bleu.jpg": { sold: true, title: "Femme de profil sur fond bleu" },
  "2_Portraits/portrait-aquarelle-40-garcon-chapeau-paille.jpg": { sold: true, title: "Garçon au chapeau de paille" },
  "2_Portraits/portrait-aquarelle-41-femme-tresse.jpg": { sold: true, title: "Femme à la tresse" },
  "2_Portraits/portrait-aquarelle-42-homme-souriant.jpg": { sold: true, title: "Homme souriant" },
  "2_Portraits/portrait-aquarelle-43-mariee-voile-blanc.jpg": { sold: true, title: "Mariée au voile blanc" },
  "2_Portraits/portrait-aquarelle-49-visiteur-musee-regard-tableau.jpg": { title: "Visiteur au musée regardant un tableau" },
  "4_Paysages/paysage-aquarelle-02-collioure-clocher-port-voilier.jpg": { title: "Collioure : clocher, port et voilier" },
  "4_Paysages/paysage-aquarelle-03-voilier-vagues-bleues.jpg": { title: "Voilier et vagues bleues" },
  "4_Paysages/paysage-aquarelle-04-voilier-coucher-soleil-orange.jpg": { title: "Voilier au coucher du soleil" },
  "4_Paysages/paysage-aquarelle-05-bateau-catalan-collioure.jpg": { title: "Bateau catalan à Collioure" },
  "4_Paysages/paysage-aquarelle-06-bateau-catalan-drapeau.jpg": { title: "Bateau catalan au drapeau" },
  "4_Paysages/paysage-aquarelle-07-eglise-village-arbres.jpg": { title: "Église du village et arbres" },
  "4_Paysages/paysage-aquarelle-08-petit-voilier-lune.jpg": { title: "Petit voilier sous la lune" },
  "4_Paysages/paysage-aquarelle-09-cote-collioure-mer.jpg": { title: "Côte de Collioure et la mer" },
  "4_Paysages/paysage-aquarelle-10-lac-montagnes-planches-voile.jpg": { title: "Lac, montagnes et planches à voile" },
  "4_Paysages/paysage-aquarelle-11-colline-hiver-foret-bleue.jpg": { title: "Colline d'hiver et forêt bleue" },
  "4_Paysages/paysage-aquarelle-12-collioure-littoral.jpg": { title: "Collioure, le littoral" },
  "4_Paysages/paysage-aquarelle-13-chapelle-nuages-orage.jpg": { title: "Chapelle sous les nuages d'orage" },
  "4_Paysages/paysage-aquarelle-14-voilier-blanc-mer-bleue.jpg": { title: "Voilier blanc sur mer bleue" },
  "4_Paysages/paysage-aquarelle-15-deux-voiliers-mer.jpg": { title: "Deux voiliers en mer" },
  "4_Paysages/paysage-aquarelle-18-eglise-dombes-ciel-bleu.jpg": { title: "Église des Dombes sous ciel bleu" },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-01-danseuses-ballet-coulisses.jpg": { title: "Danseuses de ballet en coulisses" },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-02-facade-village-volets-verts.jpg": { title: "Façade de village aux volets verts", sold: true },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-03-jeunes-filles-lecture-interieur.jpg": { title: "Jeunes filles lisant (intérieur)", sold: true },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-04-amis-autour-table.jpg": { title: "Amis autour de la table" },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-05-enfants-plage.jpg": { title: "Enfants à la plage", sold: true },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-06-femme-velo-fleurs.jpg": { title: "Femme à vélo et fleurs", sold: true },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-07-promenade-tour-eiffel.jpg": { title: "Promenade à la Tour Eiffel" },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-08-couple-cafe-montmartre.jpg": { title: "Couple au café à Montmartre" },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-09-fleuriste-rue-paris.jpg": { title: "Fleuriste dans une rue de Paris", sold: true },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-10-porte-ville-facade-rouge.jpg": { title: "Porte de ville et façade rouge", sold: true },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-11-groupe-cafe.jpg": { title: "Groupe au café" },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-12-voyageurs-train-cafe.jpg": { title: "Voyageurs dans le train (café)" },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-13-repetition-ballet-tutu-rose.jpg": { title: "Répétition de ballet au tutu rose", sold: true },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-14-facade-ocre-rue.jpg": { title: "Façade ocre dans la rue", sold: true },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-15-musiciens-nuit-foule.jpg": { title: "Musiciens dans la nuit et la foule", sold: true },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-16-cycliste-echarpe-rouge.jpg": { title: "Cycliste à l'écharpe rouge", sold: true },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-17-caleche-paris-ancien.jpg": { title: "Calèche dans le Paris ancien" },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-18-femme-robe-rouge-rue.jpg": { title: "Femme en robe rouge dans la rue" },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-19-rue-pluie-voitures.jpg": { title: "Rue sous la pluie et voitures" },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-22-musiciens-cafe-paris.jpg": { title: "Musiciens dans un café parisien" },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-23-immeuble-angle-paris.jpg": { title: "Immeuble d'angle à Paris", sold: true },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-24-immeuble-paris-balcons.jpg": { title: "Immeuble parisien aux balcons" },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-25-trois-amis-cafe.jpg": { title: "Trois amis au café", sold: true },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-26-fleuriste-rue-marche.jpg": { title: "Fleuriste dans un marché de rue", sold: true },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-27-kiosque-rue-paris.jpg": { title: "Kiosque dans une rue de Paris", sold: true },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-28-serveur-cafe-paris.jpg": { title: "Serveur de café parisien" },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-29-groupe-terrasse-cafe.jpg": { title: "Groupe en terrasse de café" },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-30-cathedrale-rue-paris.jpg": { title: "Cathédrale dans une rue de Paris" },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-31-cheval-rue-ville.jpg": { title: "Cheval dans une rue de ville" },
  "5_VieCitadine_figuratif/vie-citadine-aquarelle-32-femme-velo-panier-fleurs.jpeg": { title: "Femme à vélo avec panier de fleurs", sold: true },
  "3_Illustrations/illustration-aquarelle-01-enfants-pluie-chats-tournesols.jpg": { title: "Enfants sous la pluie, chats et tournesols" },
  "3_Illustrations/illustration-aquarelle-02-personnage-bleu-squelette.jpg": { title: "Personnage bleu et squelette" },
  "3_Illustrations/illustration-aquarelle-03-femme-plantes-tropicales.jpg": { title: "Femme et plantes tropicales" },
  "3_Illustrations/illustration-aquarelle-04-couple-neige-fleurs.jpg": { title: "Couple sous la neige et fleurs" },
  "3_Illustrations/illustration-aquarelle-05-livre-ouvert-champ-oiseau.jpg": { title: "Livre ouvert, champ et oiseau" },
  "3_Illustrations/illustration-aquarelle-06-femme-rousse-livre-telephone.jpg": { title: "Femme rousse avec livre et téléphone" },
  "3_Illustrations/illustration-aquarelle-07-couverture-amazoniya.jpg": { title: "Couverture pour Amazoniya" },
  "3_Illustrations/illustration-aquarelle-08-tramontane-vent-animaux.jpg": { title: "Tramontane, le vent et les animaux" }
};

galleryData.latest = Object.entries(artworkMetadata)
  .filter(([, artwork]) => artwork.addedOn)
  .sort(([, first], [, second]) => second.addedOn.localeCompare(first.addedOn))
  .map(([src]) => src);

function normalizeArtworkSrc(src) {
  if (!src) {
    return "";
  }

  let normalized = src;
  try {
    normalized = decodeURI(src);
  } catch (error) {}

  // Remove protocol and domain if present
  try {
    const url = new URL(normalized, window.location.origin);
    // Remove leading slash to match the keys in artworkMetadata
    normalized = url.pathname.replace(/^\//, "");
    
    const parts = normalized.split("/");
    const categories = ["1_Floral", "2_Portraits", "3_Illustrations", "4_Paysages", "5_VieCitadine_figuratif"];
    for (let i = 0; i < parts.length; i++) {
      if (categories.includes(parts[i])) {
        return parts.slice(i).join("/");
      }
    }
  } catch (e) {}

  return normalized;
}

function getArtworkRecord(src) {
  const normalizedSrc = normalizeArtworkSrc(src);
  const metadata = artworkMetadata[normalizedSrc] || artworkMetadata[src] || {};

  return {
    src: normalizedSrc,
    title: null,
    series: null,
    dimensions: null,
    price: null,
    sold: false,
    alt: null,
    ...metadata
  };
}

function getArtworkDescription(record, lang = document.documentElement.lang || "fr") {
  const description = record?.description;
  return typeof description === "string" ? description : description?.[lang] || description?.fr || "";
}

function getArtworkSoldLabel(lang = document.documentElement.lang) {
  return { fr: "Vendu", en: "Sold", uk: "Продано" }[lang] || "Vendu";
}

function buildArtworkMeta(record, options = {}) {
  if (!record) return null;
  const hasCaption = Object.prototype.hasOwnProperty.call(options, "description");
  const description = hasCaption ? options.description : getArtworkDescription(record);
  if (!(record.title || record.series || description || record.dimensions || record.price || record.sold)) return null;
  const block = document.createElement(options.tagName || "div");
  block.className = "artwork-meta";
  function add(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    block.appendChild(node);
    return node;
  }
  if (record.title) add("div", "artwork-title", record.title);
  if (record.series) add("div", "artwork-series", record.series);
  if (description) {
    const paragraph = add("p", "artwork-description", description);
    if (hasCaption) paragraph.dataset.galleryDescription = "";
    else paragraph.dataset.artworkDescription = record.src;
  }
  if (record.dimensions) add("div", "artwork-dimensions", record.dimensions);
  if (record.sold) add("div", "artwork-status artwork-status--sold", getArtworkSoldLabel()).dataset.artworkSold = "";
  else if (record.price) add("div", "artwork-price", record.price);
  return block;
}

window.buildArtworkMeta = buildArtworkMeta;
window.getArtworkSoldLabel = getArtworkSoldLabel;

window.GALLERY_WALL_DATA = galleryData;
window.ARTWORK_METADATA = artworkMetadata;
window.normalizeArtworkSrc = normalizeArtworkSrc;
window.getArtworkRecord = getArtworkRecord;
window.getArtworkDescription = getArtworkDescription;
