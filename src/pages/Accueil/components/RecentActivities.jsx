import React from 'react';
import { Card, CardContent, Typography, Box, Button, Chip, Divider } from '@mui/material';
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
import { ACTIVITIES, DOT_COLORS } from '../data/dashboardData';

const RecentActivities = () => (
  <Card elevation={0}>
    <CardContent sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h5" color="secondary.main">Activités récentes</Typography>
        <Button size="small" variant="outlined" color="primary">Voir tout</Button>
      </Box>
      {ACTIVITIES.map((a, i) => (
        <Box key={i}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 1.5, gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ width: 9, height: 9, borderRadius: '50%', bgcolor: DOT_COLORS[a.status], flexShrink: 0, boxShadow: `0 0 0 3px ${DOT_COLORS[a.status]}22` }}/>
              <Box>
                <Typography sx={{ fontSize: '14px', fontWeight: 500, color: 'secondary.main', lineHeight: 1.3 }}>{a.title}</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: .5, mt: .25 }}>
                  <EventNoteOutlinedIcon sx={{ fontSize: 12, color: 'text.secondary' }}/>
                  <Typography variant="caption" color="text.secondary">{a.date}</Typography>
                </Box>
              </Box>
            </Box>
            <Chip label={a.status} size="small" color={a.sc}/>
          </Box>
          {i < ACTIVITIES.length - 1 && <Divider/>}
        </Box>
      ))}
    </CardContent>
  </Card>
);

export default RecentActivities;
