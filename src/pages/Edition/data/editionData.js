import GroupsIcon from '@mui/icons-material/Groups';
import SchoolIcon from '@mui/icons-material/School';
import EventNoteIcon from '@mui/icons-material/EventNote';
import PlaceIcon from '@mui/icons-material/Place';
import BarChartIcon from '@mui/icons-material/BarChart';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import CampaignIcon from '@mui/icons-material/Campaign';
import PeopleIcon from '@mui/icons-material/People';
import WcIcon from '@mui/icons-material/Wc';
import BusinessIcon from '@mui/icons-material/Business';
import WorkIcon from '@mui/icons-material/Work';
import ListAltIcon from '@mui/icons-material/ListAlt';

export const REPORT_CATEGORIES = [
  {
    id: 'formation',
    label: 'Rapports Formation',
    color: '#2E8B57',
    bgColor: 'rgba(46,139,87,0.06)',
    borderColor: 'rgba(46,139,87,0.2)',
    reports: [
      { id: 'f1', title: 'Liste des animateurs par formation', icon: GroupsIcon },
      { id: 'f2', title: 'Liste des animateurs par formation et par groupe', icon: GroupsIcon },
      { id: 'f3', title: 'Liste des animateurs par formation et par lieu de formation', icon: PlaceIcon },
      { id: 'f4', title: 'Liste des formateurs par formation', icon: SchoolIcon },
      { id: 'f5', title: 'Liste des séances de formation par date', icon: EventNoteIcon },
      { id: 'f6', title: 'Liste des animateurs par Projet de financement', icon: AccountBalanceIcon },
      { id: 'f7', title: 'Liste des formations et le nombre des animateurs par Projet de financement', icon: BarChartIcon },
      { id: 'f8', title: 'Statistique animateurs formés par Projet de financement et par sexe', icon: BarChartIcon },
    ],
  },
  {
    id: 'sensibilisation',
    label: 'Rapports Sensibilisation',
    color: '#FF9800',
    bgColor: 'rgba(255,152,0,0.06)',
    borderColor: 'rgba(255,152,0,0.2)',
    reports: [
      { id: 's1', title: 'Rapport Sensibilisation', icon: CampaignIcon },
      { id: 's2', title: 'Liste Sensibilisation', icon: ListAltIcon },
    ],
  },
  {
    id: 'acteurs',
    label: 'Rapports Acteurs',
    color: '#34495E',
    bgColor: 'rgba(52,73,94,0.06)',
    borderColor: 'rgba(52,73,94,0.15)',
    reports: [
      { id: 'a1', title: 'Liste des acteurs par Projet de financement', icon: PeopleIcon },
      { id: 'a2', title: 'Liste des acteurs par Projet de financement et par sexe', icon: WcIcon },
      { id: 'a3', title: "Liste des acteurs par Projet et par entité", icon: BusinessIcon },
      { id: 'a4', title: "Liste des acteurs par Projet et par entité et par Fonction", icon: WorkIcon },
      { id: 'a5', title: "Liste des acteurs par Projet et par entité et par Sexe", icon: WcIcon },
      { id: 'a6', title: "Liste des acteurs par Projet et par Fonction", icon: WorkIcon },
    ],
  },
];
