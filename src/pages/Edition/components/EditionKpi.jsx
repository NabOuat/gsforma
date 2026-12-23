import React from 'react';
import { Grid, Card, CardContent, Typography, Avatar, Zoom } from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import EditNoteOutlinedIcon from '@mui/icons-material/EditNoteOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';

const EditionKpi = ({ docs }) => {
  const kpi = [
    { label: 'Total',      value: docs.length,                                    color: '#34495E', icon: <DescriptionIcon /> },
    { label: 'Publiés',    value: docs.filter(d => d.statut === 'Publié').length,    color: '#4CAF50', icon: <VisibilityOutlinedIcon /> },
    { label: 'Brouillons', value: docs.filter(d => d.statut === 'Brouillon').length, color: '#FF9800', icon: <EditNoteOutlinedIcon /> },
    { label: 'Ce mois',    value: 5,                                                color: '#2E8B57', icon: <CalendarMonthOutlinedIcon /> },
  ];

  return (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      {kpi.map((s, index) => (
        <Grid item xs={6} sm={3} key={s.label}>
          <Zoom in timeout={300 + index * 100}>
            <Card elevation={0} sx={{
              height: '100%', transition: 'all .3s',
              '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 8px 25px rgba(0,0,0,0.1)' },
              border: '1px solid rgba(0,0,0,0.06)',
            }}>
              <CardContent sx={{ p: 2.5, textAlign: 'center' }}>
                <Avatar sx={{ bgcolor: s.color, width: 48, height: 48, mx: 'auto', mb: 1.5, fontSize: 24 }}>
                  {s.icon}
                </Avatar>
                <Typography sx={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '32px', color: s.color, mb: 0.5 }}>
                  {s.value}
                </Typography>
                <Typography sx={{ fontSize: '12px', fontWeight: 600, color: '#607D8B', textTransform: 'uppercase', letterSpacing: '.5px' }}>
                  {s.label}
                </Typography>
              </CardContent>
            </Card>
          </Zoom>
        </Grid>
      ))}
    </Grid>
  );
};

export default EditionKpi;
