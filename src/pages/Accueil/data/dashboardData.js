export const STATS = [
  { label: 'Formations',       value: '24',  color: '#2E8B57', bg: 'rgba(46,139,87,0.08)',  trend: '+3 ce mois'  },
  { label: 'Sensibilisations', value: '12',  color: '#FF9800', bg: 'rgba(255,152,0,0.08)',  trend: '+1 ce mois'  },
  { label: 'Éditions',         value: '8',   color: '#34495E', bg: 'rgba(52,73,94,0.08)',   trend: '+2 ce mois'  },
  { label: 'Participants',     value: '348', color: '#4CAF50', bg: 'rgba(76,175,80,0.08)',  trend: '+47 ce mois' },
];

export const ACTIVITIES = [
  { title: 'Formation Hygiène & Sécurité',      date: '27 Mars 2026', status: 'En cours', sc: 'warning'  },
  { title: 'Sensibilisation Environnementale',  date: '25 Mars 2026', status: 'Terminé',  sc: 'success'  },
  { title: 'Édition Rapport Q1 2026',           date: '20 Mars 2026', status: 'Terminé',  sc: 'success'  },
  { title: 'Formation Premiers Secours',        date: '18 Mars 2026', status: 'Planifié', sc: 'secondary' },
  { title: 'Sensibilisation Sécurité Routière', date: '15 Mars 2026', status: 'Terminé',  sc: 'success'  },
];

export const DOT_COLORS = { 'En cours': '#FF9800', 'Terminé': '#4CAF50', 'Planifié': '#607D8B' };

export const barData = {
  labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun'],
  datasets: [
    { label: 'Formations',       data: [4,6,5,8,7,9], backgroundColor: 'rgba(46,139,87,0.85)', borderRadius: 6, borderSkipped: false },
    { label: 'Sensibilisations', data: [2,3,4,3,5,6], backgroundColor: 'rgba(255,152,0,0.75)', borderRadius: 6, borderSkipped: false },
  ],
};

export const barOpts = {
  responsive: true, maintainAspectRatio: false,
  plugins: {
    legend: { position: 'top', labels: { font: { family: 'Open Sans', size: 12 }, color: '#607D8B', boxWidth: 12, padding: 16 }},
    tooltip: { backgroundColor: '#34495E', titleFont: { family: 'Montserrat', weight: 'bold', size: 13 }, bodyFont: { family: 'Open Sans', size: 12 }, padding: 12, cornerRadius: 8 },
  },
  scales: {
    x: { grid: { display: false }, ticks: { font: { family: 'Open Sans', size: 12 }, color: '#607D8B' }, border: { display: false } },
    y: { grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { font: { family: 'Open Sans', size: 12 }, color: '#607D8B', padding: 8 }, border: { display: false } },
  },
};

export const donutData = {
  labels: ['Hommes', 'Femmes', 'Jeunes'],
  datasets: [{ data: [185, 103, 60], backgroundColor: ['#2E8B57','#FF9800','#4CAF50'], borderColor: '#fff', borderWidth: 3, hoverOffset: 6 }],
};

export const donutOpts = {
  responsive: true, maintainAspectRatio: false, cutout: '68%',
  plugins: {
    legend: { position: 'bottom', labels: { font: { family: 'Open Sans', size: 12 }, color: '#607D8B', boxWidth: 12, padding: 14 }},
    tooltip: {
      backgroundColor: '#34495E', titleFont: { family: 'Montserrat', weight: 'bold', size: 13 }, bodyFont: { family: 'Open Sans', size: 12 }, padding: 12, cornerRadius: 8,
      callbacks: { label: (ctx) => ` ${ctx.label} : ${ctx.parsed}` },
    },
  },
};
