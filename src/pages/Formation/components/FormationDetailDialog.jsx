import React from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography,
  Box, Grid, Chip, Divider, IconButton, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import { STATUS_CONFIG } from '../data/formationData';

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

const FormationDetailDialog = ({ open, onClose, formation, onEdit }) => {
  if (!formation) return null;
  const f = formation;
  const status = STATUS_CONFIG[f.statut] || STATUS_CONFIG['Planifiée'];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth
      PaperProps={{ sx: { borderRadius: 3, maxHeight: '90vh' } }}>
      <DialogTitle sx={{ px: 3.5, py: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <Box sx={{ flex: 1, pr: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.75, flexWrap: 'wrap' }}>
              <Typography variant="h4" sx={{ color: 'primary.main' }}>{f.intitule}</Typography>
              <Chip label={status.label} color={status.color} size="small" />
            </Box>
            <Typography variant="body2" color="text.secondary">
              Groupe N°{f.groupeNumero} — {f.projetFinancement || 'Aucun projet'}
            </Typography>
          </Box>
          <IconButton onClick={onClose} size="small"><CloseIcon /></IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers sx={{ px: 3.5, py: 3 }}>
        {/* Localisation */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2.5 }}>
          <PlaceOutlinedIcon sx={{ color: 'primary.main', fontSize: 22 }} />
          <Typography variant="h5" color="secondary.main">Localisation</Typography>
        </Box>
        <Grid container spacing={3} sx={{ mb: 3.5 }}>
          <Grid item xs={6} sm={3}><InfoItem label="Région" value={f.region} /></Grid>
          <Grid item xs={6} sm={3}><InfoItem label="Département" value={f.departement} /></Grid>
          <Grid item xs={6} sm={3}><InfoItem label="Sous-Préfecture" value={f.sousPrefecture} /></Grid>
          <Grid item xs={6} sm={3}><InfoItem label="Village" value={f.village} /></Grid>
          <Grid item xs={6} sm={4}><InfoItem label="Lieu" value={f.lieu} /></Grid>
          <Grid item xs={6} sm={4}><InfoItem label="Hôtel" value={f.nomHotel} /></Grid>
          <Grid item xs={6} sm={4}><InfoItem label="Financement" value={f.projetFinancement} /></Grid>
        </Grid>

        <Divider sx={{ my: 2.5 }} />

        {/* Dates & Formateur */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2.5 }}>
          <CalendarMonthOutlinedIcon sx={{ color: 'primary.main', fontSize: 22 }} />
          <Typography variant="h5" color="secondary.main">Dates & Formateur</Typography>
        </Box>
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={6} sm={3}>
            <InfoItem label="Date début" value={f.dateDebut ? new Date(f.dateDebut).toLocaleDateString('fr-FR') : null} />
          </Grid>
          <Grid item xs={6} sm={3}>
            <InfoItem label="Date fin" value={f.dateFin ? new Date(f.dateFin).toLocaleDateString('fr-FR') : null} />
          </Grid>
          <Grid item xs={6} sm={3}>
            <InfoItem
              label="Durée"
              value={f.dateDebut && f.dateFin
                ? `${Math.ceil((new Date(f.dateFin) - new Date(f.dateDebut)) / (1000 * 60 * 60 * 24))} jours`
                : null}
            />
          </Grid>
          <Grid item xs={6} sm={3}>
            <InfoItem label="Type" value={f.type} />
          </Grid>
        </Grid>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2.5 }}>
          <PersonOutlineIcon sx={{ color: 'primary.main', fontSize: 22 }} />
          <Typography variant="h5" color="secondary.main">Formateur</Typography>
        </Box>
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6}><InfoItem label="Nom & Prénom" value={f.nomFormateur} /></Grid>
          <Grid item xs={12} sm={6}><InfoItem label="Fonction" value={f.fonctionFormateur} /></Grid>
        </Grid>

        <Divider sx={{ my: 2.5 }} />

        {/* Animateurs */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2.5 }}>
          <GroupOutlinedIcon sx={{ color: 'warning.main', fontSize: 22 }} />
          <Typography variant="h5" sx={{ color: 'warning.main' }}>
            Animateurs ({f.animateurs?.length || 0})
          </Typography>
        </Box>

        {f.animateurs?.length > 0 ? (
          <TableContainer component={Paper} elevation={0} sx={{ border: 1, borderColor: 'divider' }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Nom & Prénom</TableCell>
                  <TableCell>Fonction</TableCell>
                  <TableCell>Sexe</TableCell>
                  <TableCell>Cellulaire</TableCell>
                  <TableCell>Service</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {f.animateurs.map((a, i) => (
                  <TableRow key={a.id || i}>
                    <TableCell sx={{ fontWeight: 600, fontSize: 13 }}>{a.nom}</TableCell>
                    <TableCell>{a.fonction}</TableCell>
                    <TableCell>
                      <Chip label={a.sexe} size="small" variant="outlined"
                        sx={{ fontSize: 11, height: 24, color: a.sexe === 'Femme' ? '#E91E63' : '#1565C0', borderColor: a.sexe === 'Femme' ? '#E91E63' : '#1565C0' }} />
                    </TableCell>
                    <TableCell>{a.cellulaire}</TableCell>
                    <TableCell>{a.service}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Box sx={{ textAlign: 'center', py: 4, bgcolor: 'action.hover', borderRadius: 2 }}>
            <Typography color="text.secondary" sx={{ fontSize: 14 }}>Aucun animateur assigné</Typography>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3.5, py: 2.5, gap: 1.5 }}>
        <Button onClick={onClose} variant="outlined" color="secondary" sx={{ px: 3 }}>Fermer</Button>
        <Button onClick={() => { onClose(); onEdit(f); }} variant="contained" color="warning" startIcon={<EditOutlinedIcon />} sx={{ px: 3 }}>
          Modifier
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FormationDetailDialog;
