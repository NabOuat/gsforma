import React from 'react';
import { Grid, Card, CardContent, Typography, Box, Chip } from '@mui/material';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement,
  ArcElement, Tooltip as CTooltip, Legend,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { barData, barOpts, donutData, donutOpts } from '../data/dashboardData';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, CTooltip, Legend);

const Charts = () => (
  <Grid container spacing={2.5} sx={{ mb: 3 }}>
    <Grid item xs={12} md={8}>
      <Card elevation={0}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2.5 }}>
            <Box>
              <Typography variant="h5" color="secondary.main">Activités par mois</Typography>
              <Typography variant="caption">Formations et sensibilisations — 2026</Typography>
            </Box>
            <Chip label="2026" size="small" color="primary"/>
          </Box>
          <Box sx={{ height: 230 }}><Bar data={barData} options={barOpts}/></Box>
        </CardContent>
      </Card>
    </Grid>

    <Grid item xs={12} md={4}>
      <Card elevation={0}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ mb: 2 }}>
            <Typography variant="h5" color="secondary.main">Répartition</Typography>
            <Typography variant="caption">Participants par genre</Typography>
          </Box>
          <Box sx={{ height: 195, position: 'relative' }}>
            <Doughnut data={donutData} options={donutOpts}/>
            <Box sx={{ position: 'absolute', top: '38%', left: '50%', transform: 'translate(-50%,-50%)', textAlign: 'center', pointerEvents: 'none' }}>
              <Typography sx={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '22px', color: '#34495E', lineHeight: 1 }}>348</Typography>
              <Typography sx={{ fontSize: '10px', color: '#607D8B', fontWeight: 600 }}>Total</Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Grid>
  </Grid>
);

export default Charts;
