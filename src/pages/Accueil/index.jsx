import React from 'react';
import { Box, Grid } from '@mui/material';
import PageTitle from '../../components/common/PageTitle';
import KpiCards from './components/KpiCards';
import Charts from './components/Charts';
import RecentActivities from './components/RecentActivities';
import ModuleProgress from './components/ModuleProgress';

const Accueil = () => (
  <Box>
    <PageTitle title="Tableau de bord" subtitle="Bienvenue sur GSFORMA — Vue d'ensemble de vos activités AFOR"/>
    <KpiCards />
    <Charts />
    <Grid container spacing={2.5}>
      <Grid item xs={12} md={7}>
        <RecentActivities />
      </Grid>
      <Grid item xs={12} md={5}>
        <ModuleProgress />
      </Grid>
    </Grid>
  </Box>
);

export default Accueil;
