import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField,
  Grid, FormControl, InputLabel, Select, MenuItem, Typography, Box,
  IconButton, Card, CardContent, Chip, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, Divider,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import { REGIONS, TYPES_FORMATEUR, INITIAL_FORMATION, INITIAL_ANIMATEUR } from '../data/formationData';

const FormationDialog = ({ open, onClose, onSave, formation }) => {
  const isEdit = Boolean(formation?.id);
  const [form, setForm] = useState(INITIAL_FORMATION);
  const [animForm, setAnimForm] = useState(INITIAL_ANIMATEUR);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(formation ? { ...INITIAL_FORMATION, ...formation } : INITIAL_FORMATION);
      setAnimForm(INITIAL_ANIMATEUR);
    }
  }, [open, formation]);

  const set = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }));
  const setAnim = (field) => (e) => setAnimForm((p) => ({ ...p, [field]: e.target.value }));

  const addAnimateur = () => {
    if (!animForm.nom.trim()) return;
    setForm((p) => ({
      ...p,
      animateurs: [...(p.animateurs || []), { ...animForm, id: Date.now() }],
    }));
    setAnimForm(INITIAL_ANIMATEUR);
  };

  const removeAnimateur = (id) => {
    setForm((p) => ({
      ...p,
      animateurs: p.animateurs.filter((a) => a.id !== id),
    }));
  };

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
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth
      PaperProps={{ sx: { borderRadius: 3, maxHeight: '92vh' } }}>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3.5, py: 2.5 }}>
        <Box>
          <Typography variant="h4" sx={{ color: 'primary.main' }}>
            {isEdit ? 'Modifier la formation' : 'Nouvelle formation'}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {isEdit ? 'Modifiez les informations de la formation' : 'Remplissez les informations pour créer une nouvelle formation'}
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
            <TextField fullWidth label="Intitulé de la formation" value={form.intitule} onChange={set('intitule')} required />
          </Grid>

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
            <TextField fullWidth label="Lieu" value={form.lieu} onChange={set('lieu')} />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField fullWidth label="Nom de l'hôtel" value={form.nomHotel} onChange={set('nomHotel')} />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField fullWidth label="Projet de financement" value={form.projetFinancement} onChange={set('projetFinancement')} />
          </Grid>
        </Grid>

        {/* Formateur & dates */}
        <Typography variant="h5" sx={{ color: 'primary.main', mb: 2.5 }}>
          Formateur & Dates
        </Typography>
        <Grid container spacing={2.5} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Nom et Prénom du Formateur" value={form.nomFormateur} onChange={set('nomFormateur')} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Fonction du Formateur" value={form.fonctionFormateur} onChange={set('fonctionFormateur')} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth>
              <InputLabel>Type</InputLabel>
              <Select value={form.type} onChange={set('type')} label="Type">
                {TYPES_FORMATEUR.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField fullWidth label="Groupe N°" value={form.groupeNumero} onChange={set('groupeNumero')} type="number" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField fullWidth label="Date début" type="date" value={form.dateDebut} onChange={set('dateDebut')}
              InputLabelProps={{ shrink: true }} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField fullWidth label="Date fin" type="date" value={form.dateFin} onChange={set('dateFin')}
              InputLabelProps={{ shrink: true }} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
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
        </Grid>

        <Divider sx={{ my: 3 }} />

        {/* Section Animateur */}
        <Card elevation={0} sx={{ border: '2px solid', borderColor: 'warning.main', bgcolor: 'rgba(255,152,0,0.02)' }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
              <PersonAddAltIcon sx={{ color: 'warning.main' }} />
              <Typography variant="h5" sx={{ color: 'warning.main' }}>
                Animateurs ({form.animateurs?.length || 0})
              </Typography>
            </Box>

            <Grid container spacing={2} sx={{ mb: 2, alignItems: 'flex-end' }}>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth label="Nom et Prénom" value={animForm.nom} onChange={setAnim('nom')} size="small" />
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <TextField fullWidth label="Fonction" value={animForm.fonction} onChange={setAnim('fonction')} size="small" />
              </Grid>
              <Grid item xs={6} sm={4} md={2}>
                <FormControl fullWidth size="small">
                  <InputLabel>Sexe</InputLabel>
                  <Select value={animForm.sexe} onChange={setAnim('sexe')} label="Sexe">
                    <MenuItem value="Homme">Homme</MenuItem>
                    <MenuItem value="Femme">Femme</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={6} sm={4} md={2}>
                <TextField fullWidth label="Cellulaire" value={animForm.cellulaire} onChange={setAnim('cellulaire')} size="small" />
              </Grid>
              <Grid item xs={6} sm={4} md={2}>
                <TextField fullWidth label="Service" value={animForm.service} onChange={setAnim('service')} size="small" />
              </Grid>
              <Grid item xs={6} sm={12} md={1} sx={{ display: 'flex', alignItems: 'center', justifyContent: { xs: 'flex-start', md: 'center' } }}>
                <Button variant="contained" color="warning" onClick={addAnimateur}
                  sx={{ minWidth: { xs: 'auto', md: 48 }, height: 40, px: { xs: 2, md: 1 } }}>
                  <AddIcon />
                </Button>
              </Grid>
            </Grid>

            {form.animateurs?.length > 0 && (
              <TableContainer component={Paper} elevation={0} sx={{ border: 1, borderColor: 'divider', mt: 2 }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Nom & Prénom</TableCell>
                      <TableCell>Fonction</TableCell>
                      <TableCell>Sexe</TableCell>
                      <TableCell>Cellulaire</TableCell>
                      <TableCell>Service</TableCell>
                      <TableCell align="center" sx={{ width: 56 }}></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {form.animateurs.map((a) => (
                      <TableRow key={a.id}>
                        <TableCell sx={{ fontWeight: 600, fontSize: 13 }}>{a.nom}</TableCell>
                        <TableCell>{a.fonction}</TableCell>
                        <TableCell>
                          <Chip label={a.sexe} size="small" variant="outlined"
                            sx={{ fontSize: 11, height: 24, color: a.sexe === 'Femme' ? '#E91E63' : '#1565C0', borderColor: a.sexe === 'Femme' ? '#E91E63' : '#1565C0' }} />
                        </TableCell>
                        <TableCell>{a.cellulaire}</TableCell>
                        <TableCell>{a.service}</TableCell>
                        <TableCell align="center">
                          <IconButton size="small" onClick={() => removeAnimateur(a.id)} sx={{ color: 'error.main' }}>
                            <DeleteOutlineIcon fontSize="small" />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </CardContent>
        </Card>
      </DialogContent>

      <DialogActions sx={{ px: 3.5, py: 2.5, gap: 1.5 }}>
        <Button onClick={onClose} variant="outlined" color="secondary" sx={{ px: 3 }}>Annuler</Button>
        <Button onClick={handleSave} variant="contained" color="primary" startIcon={<SaveOutlinedIcon />}
          disabled={saving || !form.intitule.trim()} sx={{ px: 3 }}>
          {saving ? 'Enregistrement...' : isEdit ? 'Mettre à jour' : 'Créer la formation'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FormationDialog;
