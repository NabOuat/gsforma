export const REGIONS = [
  'Abidjan', 'Bouaké', 'Yamoussoukro', 'San-Pédro', 'Daloa',
  'Korhogo', 'Man', 'Gagnoa', 'Abengourou', 'Divo',
];

export const TYPES_FORMATEUR = ['Formateur interne', 'Formateur externe'];

export const STATUS_CONFIG = {
  'En cours':   { color: 'warning', label: 'En cours' },
  'Terminée':   { color: 'success', label: 'Terminée' },
  'Planifiée':  { color: 'info',    label: 'Planifiée' },
  'Annulée':    { color: 'error',   label: 'Annulée' },
};

export const INITIAL_FORMATION = {
  intitule: '', region: '', departement: '', sousPrefecture: '', village: '',
  lieu: '', nomHotel: '', projetFinancement: '', groupeNumero: '1',
  type: 'Formateur interne', nomFormateur: '', fonctionFormateur: '',
  dateDebut: '', dateFin: '', statut: 'Planifiée',
  animateurs: [],
};

export const INITIAL_ANIMATEUR = {
  nom: '', fonction: '', sexe: 'Femme', cellulaire: '', service: '',
};

export const MOCK_FORMATIONS = [
  {
    id: 1,
    intitule: 'Formation en techniques culturales améliorées',
    region: 'Abidjan', departement: 'Abidjan', sousPrefecture: 'Cocody',
    village: 'Riviera', lieu: 'Centre AFOR', nomHotel: 'Hôtel Ivoire',
    projetFinancement: 'PNIA-2', groupeNumero: '1', type: 'Formateur interne',
    nomFormateur: 'KOUASSI Amani', fonctionFormateur: 'Ingénieur agronome',
    dateDebut: '2026-03-15', dateFin: '2026-03-20', statut: 'En cours',
    animateurs: [
      { id: 1, nom: 'KONÉ Mariam', fonction: 'Technicien', sexe: 'Femme', cellulaire: '07 01 02 03', service: 'Formation' },
      { id: 2, nom: 'DIALLO Moussa', fonction: 'Animateur', sexe: 'Homme', cellulaire: '05 04 05 06', service: 'Terrain' },
    ],
  },
  {
    id: 2,
    intitule: 'Sensibilisation aux bonnes pratiques phytosanitaires',
    region: 'Bouaké', departement: 'Bouaké', sousPrefecture: 'Bouaké',
    village: 'Koko', lieu: 'Salle polyvalente', nomHotel: '',
    projetFinancement: 'FIRCA', groupeNumero: '2', type: 'Formateur externe',
    nomFormateur: 'BAMBA Issouf', fonctionFormateur: 'Consultant',
    dateDebut: '2026-04-01', dateFin: '2026-04-05', statut: 'Planifiée',
    animateurs: [
      { id: 3, nom: 'OUATTARA Fatou', fonction: 'Agent terrain', sexe: 'Femme', cellulaire: '01 11 22 33', service: 'Vulgarisation' },
    ],
  },
  {
    id: 3,
    intitule: 'Formation en gestion coopérative',
    region: 'Yamoussoukro', departement: 'Yamoussoukro', sousPrefecture: 'Attiégouakro',
    village: 'N\'Zuénoula', lieu: 'Maison des jeunes', nomHotel: 'Président Hôtel',
    projetFinancement: 'PNIA-2', groupeNumero: '3', type: 'Formateur interne',
    nomFormateur: 'TRA Bi Lou', fonctionFormateur: 'Formateur principal',
    dateDebut: '2026-02-10', dateFin: '2026-02-14', statut: 'Terminée',
    animateurs: [
      { id: 4, nom: 'YAO Koffi', fonction: 'Superviseur', sexe: 'Homme', cellulaire: '07 55 66 77', service: 'Supervision' },
      { id: 5, nom: 'AHOUA Marie', fonction: 'Animatrice', sexe: 'Femme', cellulaire: '05 88 99 00', service: 'Animation' },
      { id: 6, nom: 'SORO Ibrahim', fonction: 'Technicien', sexe: 'Homme', cellulaire: '01 22 33 44', service: 'Technique' },
    ],
  },
  {
    id: 4,
    intitule: 'Atelier de renforcement en cacaoculture durable',
    region: 'San-Pédro', departement: 'San-Pédro', sousPrefecture: 'Sassandra',
    village: 'Méagui', lieu: 'Centre communautaire', nomHotel: '',
    projetFinancement: 'COCOA-LIFE', groupeNumero: '1', type: 'Formateur externe',
    nomFormateur: 'DOUMBIA Lamine', fonctionFormateur: 'Expert cacao',
    dateDebut: '2026-01-20', dateFin: '2026-01-25', statut: 'Terminée',
    animateurs: [
      { id: 7, nom: 'GBAGBO Aimée', fonction: 'Agent', sexe: 'Femme', cellulaire: '07 44 55 66', service: 'Terrain' },
    ],
  },
  {
    id: 5,
    intitule: 'Formation en agroforesterie',
    region: 'Daloa', departement: 'Daloa', sousPrefecture: 'Issia',
    village: 'Vavoua', lieu: 'École primaire', nomHotel: '',
    projetFinancement: 'GIZ', groupeNumero: '2', type: 'Formateur interne',
    nomFormateur: 'N\'GORAN Yves', fonctionFormateur: 'Ingénieur forestier',
    dateDebut: '2026-03-25', dateFin: '2026-03-28', statut: 'En cours',
    animateurs: [],
  },
  {
    id: 6,
    intitule: 'Séminaire de gestion des intrants agricoles',
    region: 'Korhogo', departement: 'Korhogo', sousPrefecture: 'Ferkessédougou',
    village: 'Sinématiali', lieu: 'Hôtel de ville', nomHotel: 'Le Méridien',
    projetFinancement: 'PNIA-2', groupeNumero: '4', type: 'Formateur interne',
    nomFormateur: 'COULIBALY Drissa', fonctionFormateur: 'Chef de projet',
    dateDebut: '2026-05-10', dateFin: '2026-05-15', statut: 'Planifiée',
    animateurs: [
      { id: 8, nom: 'SANOGO Kadiatou', fonction: 'Animatrice', sexe: 'Femme', cellulaire: '01 77 88 99', service: 'Animation' },
      { id: 9, nom: 'FOFANA Abou', fonction: 'Technicien', sexe: 'Homme', cellulaire: '05 11 00 22', service: 'Technique' },
    ],
  },
];

export const ROWS_PER_PAGE_OPTIONS = [5, 10, 25];
