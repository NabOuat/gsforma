import React from 'react';
import { Box, Card, CardContent, Typography, Grid } from '@mui/material';
import CampaignIcon from '@mui/icons-material/Campaign';
import EventIcon from '@mui/icons-material/Event';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';

const KPI_CARD = [
  { label: 'Total campagnes', icon: CampaignIcon, color: '#2E8B57', key: 'total' },
  { label: 'En cours', icon: EventIcon, color: '#FF9800', key: 'enCours' },
  { label: 'Terminées', icon: CheckCircleOutlineIcon, color: '#4CAF50', key: 'terminees' },
  { label: 'Participants', icon: PeopleOutlineIcon, color: '#34495E', key: 'participants' },
];

const SensibilisationKpi = ({ sensibilisations }) => {
  const stats = {
    total: sensibilisations.length,
    enCours: sensibilisations.filter((s) => s.statut === 'En cours').length,
    terminees: sensibilisations.filter((s) => s.statut === 'Terminée').length,
    participants: sensibilisations.reduce((sum, s) => sum + (Number(s.nombreParticipants) || 0), 0),
  };

  return (
    <Grid container spacing={2.5} sx={{ mb: 3 }}>
      {KPI_CARD.map(({ label, icon: Icon, color, key }, i) => (
        <Grid item xs={6} sm={6} md={3} key={key}
          sx={{ animation: 'cardSlideIn 0.45s cubic-bezier(0.16,1,0.3,1) both', animationDelay: `${i * 80}ms` }}>
          <Card elevation={0}>
            <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    {label}
                  </Typography>
                  <Typography sx={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '28px', color, lineHeight: 1.2, mt: 0.75 }}>
                    {stats[key]}
                  </Typography>
                </Box>
                <Box sx={{
                  width: 52, height: 52, borderRadius: 3,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  bgcolor: `${color}14`,
                }}>
                  <Icon sx={{ fontSize: 28, color }} />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default SensibilisationKpi;
