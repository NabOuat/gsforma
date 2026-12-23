export const REGIONS = [
  'Abidjan', 'Bouaké', 'Yamoussoukro', 'San-Pédro', 'Daloa',
  'Korhogo', 'Man', 'Gagnoa', 'Abengourou', 'Divo',
];

export const PROJETS = ['PASA', 'PADDD', 'FIDA', 'Banque Mondiale', 'GIZ', 'PNIA-2'];

export const STATUS_CONFIG = {
  'En cours':   { color: 'warning', label: 'En cours' },
  'Terminée':   { color: 'success', label: 'Terminée' },
  'Planifiée':  { color: 'info',    label: 'Planifiée' },
  'Annulée':    { color: 'error',   label: 'Annulée' },
};

export const INITIAL_SENSIBILISATION = {
  intitule: '', nomAnimateur: '', fonction: '', contact: '',
  projetFinancement: '', fichierJoint: '',
  region: '', departement: '', sousPrefecture: '', village: '',
  nombreParticipants: '', dateCeremonie: '', lieuCeremonie: '',
  statut: 'Planifiée',
};

export const MOCK_SENSIBILISATIONS = [
  {
    id: 1,
    intitule: 'Sensibilisation sur les pratiques phytosanitaires',
    nomAnimateur: 'BALLO Nounfou', fonction: 'Agent de terrain', contact: '07 12 34 56',
    projetFinancement: 'PASA', fichierJoint: 'rapport_phyto_2026.pdf',
    region: 'Abidjan', departement: 'Abidjan', sousPrefecture: 'Cocody', village: 'Riviera',
    nombreParticipants: 85, dateCeremonie: '2026-03-10', lieuCeremonie: 'Place du village',
    statut: 'Terminée',
  },
  {
    id: 2,
    intitule: 'Campagne de prévention contre les feux de brousse',
    nomAnimateur: 'KONÉ Salimata', fonction: 'Animatrice', contact: '05 98 76 54',
    projetFinancement: 'FIDA', fichierJoint: '',
    region: 'Bouaké', departement: 'Bouaké', sousPrefecture: 'Botro', village: 'Katiola',
    nombreParticipants: 120, dateCeremonie: '2026-04-05', lieuCeremonie: 'Centre communautaire',
    statut: 'Planifiée',
  },
  {
    id: 3,
    intitule: 'Sensibilisation à la gestion durable des sols',
    nomAnimateur: 'DIALLO Mamadou', fonction: 'Technicien agricole', contact: '01 11 22 33',
    projetFinancement: 'Banque Mondiale', fichierJoint: 'rapport_sols.pdf',
    region: 'Yamoussoukro', departement: 'Yamoussoukro', sousPrefecture: 'Attiégouakro', village: 'Toumodi',
    nombreParticipants: 65, dateCeremonie: '2026-02-20', lieuCeremonie: 'École primaire',
    statut: 'Terminée',
  },
  {
    id: 4,
    intitule: 'Atelier sur la certification du cacao',
    nomAnimateur: 'OUATTARA Ibrahim', fonction: 'Superviseur', contact: '07 55 66 77',
    projetFinancement: 'GIZ', fichierJoint: '',
    region: 'San-Pédro', departement: 'San-Pédro', sousPrefecture: 'Sassandra', village: 'Méagui',
    nombreParticipants: 200, dateCeremonie: '2026-03-25', lieuCeremonie: 'Coopérative CACAO+',
    statut: 'En cours',
  },
  {
    id: 5,
    intitule: 'Sensibilisation à la reforestation communautaire',
    nomAnimateur: 'TRA Bi Marie', fonction: 'Chef de zone', contact: '05 44 33 22',
    projetFinancement: 'PNIA-2', fichierJoint: 'plan_reforestation.pdf',
    region: 'Daloa', departement: 'Daloa', sousPrefecture: 'Issia', village: 'Vavoua',
    nombreParticipants: 150, dateCeremonie: '2026-05-12', lieuCeremonie: 'Maison des jeunes',
    statut: 'Planifiée',
  },
  {
    id: 6,
    intitule: 'Campagne nutrition et agriculture familiale',
    nomAnimateur: 'SANOGO Kadiatou', fonction: 'Animatrice', contact: '01 77 88 99',
    projetFinancement: 'PADDD', fichierJoint: '',
    region: 'Korhogo', departement: 'Korhogo', sousPrefecture: 'Ferkessédougou', village: 'Sinématiali',
    nombreParticipants: 95, dateCeremonie: '2026-03-18', lieuCeremonie: 'Foyer des femmes',
    statut: 'En cours',
  },
];

export const ROWS_PER_PAGE_OPTIONS = [5, 10, 25];
