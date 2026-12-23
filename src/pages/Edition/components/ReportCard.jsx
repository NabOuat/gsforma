import React from 'react';
import { Card, CardActionArea, CardContent, Typography, Box } from '@mui/material';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';

const ReportCard = ({ report, color, bgColor, borderColor, onClick }) => {
  const Icon = report.icon;

  return (
    <Card
      elevation={0}
      sx={{
        border: '1.5px solid',
        borderColor,
        transition: 'all 0.2s ease',
        '&:hover': {
          borderColor: color,
          boxShadow: `0 4px 20px ${color}20`,
          transform: 'translateY(-2px)',
        },
      }}
    >
      <CardActionArea onClick={() => onClick(report)} sx={{ height: '100%' }}>
        <CardContent sx={{ p: 2.5, height: '100%', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Box sx={{
            width: 44, height: 44, borderRadius: 2.5,
            bgcolor: bgColor,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Icon sx={{ fontSize: 22, color }} />
          </Box>

          <Typography sx={{
            fontSize: 13, fontWeight: 600, color: 'text.primary',
            lineHeight: 1.4, flex: 1,
          }}>
            {report.title}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 'auto' }}>
            <DownloadOutlinedIcon sx={{ fontSize: 14, color }} />
            <Typography variant="caption" sx={{ color, fontWeight: 600 }}>
              Générer le rapport
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default ReportCard;
