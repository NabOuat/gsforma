import React from 'react';
import { Card, CardContent, Typography, Box, Grid, Divider } from '@mui/material';

const MODULES = [
  { label: 'Formation',       value: 75, total: 24, color: '#2E8B57' },
  { label: 'Sensibilisation', value: 50, total: 12, color: '#FF9800' },
  { label: 'Édition',         value: 88, total: 8,  color: '#34495E' },
];

const QUICK_STATS = [
  { label: 'Régions',    value: '19',    color: '#2E8B57' },
  { label: 'Formateurs', value: '38',    color: '#FF9800' },
  { label: 'Certifiés',  value: '2 400', color: '#34495E' },
];

const ModuleProgress = () => (
  <Card elevation={0} sx={{ height: '100%' }}>
    <CardContent sx={{ p: 3 }}>
      <Typography variant="h5" color="secondary.main" sx={{ mb: 2.5 }}>Progression par module</Typography>
      {MODULES.map((item) => (
        <Box key={item.label} sx={{ mb: 2.5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: .75 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 10, height: 10, borderRadius: 1, bgcolor: item.color }}/>
              <Typography sx={{ fontSize: '13px', fontWeight: 600, color: 'secondary.main' }}>{item.label}</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="caption" color="text.secondary">{item.total} entrées</Typography>
              <Typography sx={{ fontSize: '13px', fontWeight: 700, color: item.color, minWidth: 34 }}>{item.value}%</Typography>
            </Box>
          </Box>
          <Box sx={{ height: 7, borderRadius: 4, bgcolor: `${item.color}18`, overflow: 'hidden' }}>
            <Box sx={{ height: '100%', width: `${item.value}%`, borderRadius: 4, bgcolor: item.color }}/>
          </Box>
        </Box>
      ))}

      <Divider sx={{ my: 2 }}/>
      <Grid container spacing={1.5}>
        {QUICK_STATS.map((s) => (
          <Grid item xs={4} key={s.label}>
            <Box sx={{ textAlign: 'center', p: 1.25, borderRadius: 2, bgcolor: `${s.color}08`, border: `1px solid ${s.color}18` }}>
              <Typography sx={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '17px', color: s.color }}>{s.value}</Typography>
              <Typography sx={{ fontSize: '11px', color: '#607D8B', fontWeight: 600 }}>{s.label}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </CardContent>
  </Card>
);

export default ModuleProgress;
