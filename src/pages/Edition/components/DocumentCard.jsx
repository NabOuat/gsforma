import React from 'react';
import {
  Card, CardContent, Typography, Box, Chip, IconButton, Tooltip, Divider, LinearProgress, Fade,
} from '@mui/material';
import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import PrintIcon from '@mui/icons-material/Print';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { TYPE_COLOR } from '../data/editionData';

const DocumentCard = ({ doc, index, onMenuClick }) => {
  const tc = TYPE_COLOR[doc.type] || '#34495E';

  return (
    <Fade in timeout={400 + index * 100}>
      <Card elevation={0} sx={{
        border: '1px solid rgba(0,0,0,0.07)', transition: 'all .3s cubic-bezier(0.4, 0, 0.2, 1)',
        height: '100%', position: 'relative', overflow: 'hidden',
        '&:hover': { borderColor: tc, boxShadow: '0 8px 30px rgba(0,0,0,0.12)', transform: 'translateY(-6px)' },
        '&::before': {
          content: '""', position: 'absolute', top: 0, left: 0, right: 0, height: '4px',
          bgcolor: tc, opacity: 0, transition: 'opacity .3s',
        },
        '&:hover::before': { opacity: 1 },
      }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box sx={{ p: 1.5, borderRadius: '12px', bgcolor: `${tc}15`, color: tc, transition: 'all .3s' }}>
              <PictureAsPdfOutlinedIcon fontSize="medium"/>
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Chip label={doc.statut} size="small" color={doc.statut === 'Publié' ? 'success' : 'warning'} sx={{ fontWeight: 600 }}/>
              <IconButton size="small" onClick={(e) => onMenuClick(e, doc)}
                sx={{ border: '1px solid rgba(0,0,0,0.12)', '&:hover': { bgcolor: 'rgba(0,0,0,0.04)' } }}>
                <MoreVertIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>

          <Typography sx={{ fontSize: '16px', fontWeight: 700, color: 'text.primary', mb: 1.5, lineHeight: 1.4, fontFamily: 'Montserrat' }}>
            {doc.titre}
          </Typography>
          <Chip label={doc.type} size="small" sx={{ bgcolor: `${tc}12`, color: tc, fontSize: '11px', mb: 2, fontWeight: 600, border: `1px solid ${tc}28`, borderRadius: '16px' }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: .5 }}>
                <CalendarMonthOutlinedIcon sx={{ fontSize: 14, color: tc }}/>
                <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary' }}>{doc.date}</Typography>
              </Box>
              <Typography variant="caption" color="text.secondary">{doc.pages} pages · {doc.taille}</Typography>
            </Box>
            <LinearProgress variant="determinate" value={doc.statut === 'Publié' ? 100 : 65}
              sx={{ width: 60, height: 6, borderRadius: 3, bgcolor: 'rgba(0,0,0,0.1)', '& .MuiLinearProgress-bar': { bgcolor: tc, borderRadius: 3 } }} />
          </Box>

          <Divider sx={{ my: 2 }}/>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Tooltip title="Voir"><IconButton size="small" sx={{ color: 'primary.main' }}><VisibilityOutlinedIcon sx={{ fontSize: 18 }}/></IconButton></Tooltip>
              <Tooltip title="Télécharger"><IconButton size="small" sx={{ color: '#2E8B57' }}><DownloadOutlinedIcon sx={{ fontSize: 18 }}/></IconButton></Tooltip>
              <Tooltip title="Imprimer"><IconButton size="small" sx={{ color: '#FF9800' }}><PrintIcon sx={{ fontSize: 18 }}/></IconButton></Tooltip>
            </Box>
            <Typography variant="caption" sx={{ color: tc, fontWeight: 600 }}>{doc.statut}</Typography>
          </Box>
        </CardContent>
      </Card>
    </Fade>
  );
};

export default DocumentCard;
