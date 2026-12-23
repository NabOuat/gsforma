import React from 'react';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import SchoolOutlinedIcon     from '@mui/icons-material/SchoolOutlined';
import CampaignOutlinedIcon   from '@mui/icons-material/CampaignOutlined';
import EditNoteOutlinedIcon   from '@mui/icons-material/EditNoteOutlined';
import PeopleAltOutlinedIcon  from '@mui/icons-material/PeopleAltOutlined';
import TrendingUpIcon         from '@mui/icons-material/TrendingUp';
import { STATS } from '../data/dashboardData';

const ICONS = [
  <SchoolOutlinedIcon sx={{ fontSize: 26 }}/>,
  <CampaignOutlinedIcon sx={{ fontSize: 26 }}/>,
  <EditNoteOutlinedIcon sx={{ fontSize: 26 }}/>,
  <PeopleAltOutlinedIcon sx={{ fontSize: 26 }}/>,
];

const KpiCards = () => (
  <Grid container spacing={2.5} sx={{ mb: 3 }}>
    {STATS.map((s, i) => (
      <Grid item xs={12} sm={6} md={3} key={s.label}>
        <Card elevation={0}>
          <CardContent sx={{ p: 2.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <Box>
                <Typography sx={{ fontSize: '11px', fontWeight: 700, letterSpacing: '1px', color: '#607D8B', textTransform: 'uppercase', mb: .5 }}>
                  {s.label}
                </Typography>
                <Typography sx={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '32px', color: s.color, lineHeight: 1 }}>
                  {s.value}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: .5, mt: 1 }}>
                  <TrendingUpIcon sx={{ fontSize: 13, color: '#4CAF50' }}/>
                  <Typography sx={{ fontSize: '12px', fontWeight: 600, color: '#4CAF50' }}>{s.trend}</Typography>
                </Box>
              </Box>
              <Box sx={{ p: 1.5, borderRadius: '12px', bgcolor: s.bg, color: s.color }}>{ICONS[i]}</Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    ))}
  </Grid>
);

export default KpiCards;
