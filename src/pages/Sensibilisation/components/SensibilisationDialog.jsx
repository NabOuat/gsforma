import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField,
  Grid, FormControl, InputLabel, Select, MenuItem, Typography, Box,
  IconButton, Card, CardContent, Divider,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import { REGIONS, PROJETS, INITIAL_SENSIBILISATION } from '../data/sensibilisationData';

const SensibilisationDialog = ({ open, onClose, onSave, sensibilisation }) => {
  const isEdit = Boolean(sensibilisation?.id);
  const [form, setForm] = useState(INITIAL_SENSIBILISATION);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(sensibilisation ? { ...INITIAL_SENSIBILISATION, ...sensibilisation } : INITIAL_SENSIBILISATION);
    }
  }, [open, sensibilisation]);

  const set = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(form);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth
      PaperProps={{ sx: { borderRadius: 3, maxHeight: '92vh' } }}>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3.5, py: 2.5 }}>
        <Box>
          <Typography variant="h4" sx={{ color: 'primary.main' }}>
            {isEdit ? 'Modifier la sensibilisation' : 'Nouvelle sensibilisation'}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {isEdit ? 'Modifiez les informations de la campagne' : 'Remplissez les informations pour créer une nouvelle campagne'}
          </Typography>
        </Box>
        <IconButton onClick={onClose} size="small"><CloseIcon /></IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ px: 3.5, py: 3 }}>
        {/* Informations générales */}
        <Typography variant="h5" sx={{ color: 'primary.main', mb: 2.5 }}>
          Informations générales
        </Typography>
        <Grid container spacing={2.5} sx={{ mb: 4 }}>
          <Grid item xs={12}>
            <TextField fullWidth label="Intitulé de la sensibilisation" value={form.intitule} onChange={set('intitule')} required />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Nom de l'animateur" value={form.nomAnimateur} onChange={set('nomAnimateur')} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Projet de financement</InputLabel>
              <Select value={form.projetFinancement} onChange={set('projetFinancement')} label="Projet de financement">
                <MenuItem value="">Sélectionner</MenuItem>
                {PROJETS.map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Fonction" value={form.fonction} onChange={set('fonction')} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Contact" value={form.contact} onChange={set('contact')} />
          </Grid>
          <Grid item xs={12}>
            <TextField fullWidth label="Fichier joint (Rapport sensibilisation)" value={form.fichierJoint} onChange={set('fichierJoint')}
              InputProps={{ endAdornment: <AttachFileIcon sx={{ fontSize: 20, color: 'action.active', cursor: 'pointer' }} /> }}
            />
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        {/* Section Situation */}
        <Card elevation={0} sx={{ border: '2px solid', borderColor: 'warning.main', bgcolor: 'rgba(255,152,0,0.02)' }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
              <PlaceOutlinedIcon sx={{ color: 'warning.main' }} />
              <Typography variant="h5" sx={{ color: 'warning.main' }}>
                Situation
              </Typography>
            </Box>

            <Grid container spacing={2.5}>
              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth>
                  <InputLabel>Région</InputLabel>
                  <Select value={form.region} onChange={set('region')} label="Région">
                    <MenuItem value="">Sélectionner</MenuItem>
                    {REGIONS.map((r) => <MenuItem key={r} value={r}>{r}</MenuItem>)}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth label="Département" value={form.departement} onChange={set('departement')} />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth label="Sous-Préfecture" value={form.sousPrefecture} onChange={set('sousPrefecture')} />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth label="Village" value={form.village} onChange={set('village')} />
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <TextField fullWidth label="Nombre de participants" value={form.nombreParticipants} onChange={set('nombreParticipants')} type="number" />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField fullWidth label="Date de la cérémonie" type="date" value={form.dateCeremonie} onChange={set('dateCeremonie')}
                  InputLabelProps={{ shrink: true }} />
              </Grid>
              <Grid item xs={12} sm={12} md={4}>
                <FormControl fullWidth>
                  <InputLabel>Statut</InputLabel>
                  <Select value={form.statut} onChange={set('statut')} label="Statut">
                    <MenuItem value="Planifiée">Planifiée</MenuItem>
                    <MenuItem value="En cours">En cours</MenuItem>
                    <MenuItem value="Terminée">Terminée</MenuItem>
                    <MenuItem value="Annulée">Annulée</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <TextField fullWidth label="Lieu de la cérémonie" value={form.lieuCeremonie} onChange={set('lieuCeremonie')} />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </DialogContent>

      <DialogActions sx={{ px: 3.5, py: 2.5, gap: 1.5 }}>
        <Button onClick={onClose} variant="outlined" color="secondary" sx={{ px: 3 }}>Annuler</Button>
        <Button onClick={handleSave} variant="contained" color="primary" startIcon={<SaveOutlinedIcon />}
          disabled={saving || !form.intitule.trim()} sx={{ px: 3 }}>
          {saving ? 'Enregistrement...' : isEdit ? 'Mettre à jour' : 'Créer la sensibilisation'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SensibilisationDialog;
