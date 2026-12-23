import React from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography,
  Box, Grid, Chip, Divider, IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import { STATUS_CONFIG } from '../data/sensibilisationData';

const InfoItem = ({ label, value }) => (
  <Box sx={{ mb: 2 }}>
    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, fontSize: 11 }}>
      {label}
    </Typography>
    <Typography sx={{ fontSize: 14, fontWeight: 500, color: 'text.primary', mt: 0.5 }}>
      {value || '—'}
    </Typography>
  </Box>
);

const SensibilisationDetailDialog = ({ open, onClose, sensibilisation, onEdit }) => {
  if (!sensibilisation) return null;
  const s = sensibilisation;
  const status = STATUS_CONFIG[s.statut] || STATUS_CONFIG['Planifiée'];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth
      PaperProps={{ sx: { borderRadius: 3, maxHeight: '90vh' } }}>
      <DialogTitle sx={{ px: 3.5, py: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <Box sx={{ flex: 1, pr: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.75, flexWrap: 'wrap' }}>
              <Typography variant="h4" sx={{ color: 'primary.main' }}>{s.intitule}</Typography>
              <Chip label={status.label} color={status.color} size="small" />
            </Box>
            <Typography variant="body2" color="text.secondary">
              {s.projetFinancement || 'Aucun projet de financement'}
            </Typography>
          </Box>
          <IconButton onClick={onClose} size="small"><CloseIcon /></IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers sx={{ px: 3.5, py: 3 }}>
        {/* Animateur */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2.5 }}>
          <PersonOutlineIcon sx={{ color: 'primary.main', fontSize: 22 }} />
          <Typography variant="h5" color="secondary.main">Animateur</Typography>
        </Box>
        <Grid container spacing={3} sx={{ mb: 3.5 }}>
          <Grid item xs={12} sm={4}><InfoItem label="Nom & Prénom" value={s.nomAnimateur} /></Grid>
          <Grid item xs={12} sm={4}><InfoItem label="Fonction" value={s.fonction} /></Grid>
          <Grid item xs={12} sm={4}><InfoItem label="Contact" value={s.contact} /></Grid>
        </Grid>

        {s.fichierJoint && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3, p: 1.5, bgcolor: 'action.hover', borderRadius: 2 }}>
            <AttachFileIcon sx={{ color: 'primary.main', fontSize: 20 }} />
            <Typography sx={{ fontSize: 13, fontWeight: 500, color: 'primary.main' }}>{s.fichierJoint}</Typography>
          </Box>
        )}

        <Divider sx={{ my: 2.5 }} />

        {/* Localisation */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2.5 }}>
          <PlaceOutlinedIcon sx={{ color: 'warning.main', fontSize: 22 }} />
          <Typography variant="h5" sx={{ color: 'warning.main' }}>Situation</Typography>
        </Box>
        <Grid container spacing={3} sx={{ mb: 3.5 }}>
          <Grid item xs={6} sm={3}><InfoItem label="Région" value={s.region} /></Grid>
          <Grid item xs={6} sm={3}><InfoItem label="Département" value={s.departement} /></Grid>
          <Grid item xs={6} sm={3}><InfoItem label="Sous-Préfecture" value={s.sousPrefecture} /></Grid>
          <Grid item xs={6} sm={3}><InfoItem label="Village" value={s.village} /></Grid>
        </Grid>

        <Divider sx={{ my: 2.5 }} />

        {/* Cérémonie */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2.5 }}>
          <CalendarMonthOutlinedIcon sx={{ color: 'primary.main', fontSize: 22 }} />
          <Typography variant="h5" color="secondary.main">Cérémonie</Typography>
        </Box>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={4}>
            <InfoItem label="Date" value={s.dateCeremonie ? new Date(s.dateCeremonie).toLocaleDateString('fr-FR') : null} />
          </Grid>
          <Grid item xs={12} sm={4}>
            <InfoItem label="Lieu" value={s.lieuCeremonie} />
          </Grid>
          <Grid item xs={12} sm={4}>
            <InfoItem label="Participants" value={s.nombreParticipants ? `${s.nombreParticipants} personnes` : null} />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ px: 3.5, py: 2.5, gap: 1.5 }}>
        <Button onClick={onClose} variant="outlined" color="secondary" sx={{ px: 3 }}>Fermer</Button>
        <Button onClick={() => { onClose(); onEdit(s); }} variant="contained" color="warning" startIcon={<EditOutlinedIcon />} sx={{ px: 3 }}>
          Modifier
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SensibilisationDetailDialog;
