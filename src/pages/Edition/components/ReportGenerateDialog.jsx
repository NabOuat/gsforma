import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, Typography, Box, FormControl, InputLabel,
  Select, MenuItem, TextField, IconButton, LinearProgress,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import PrintIcon from '@mui/icons-material/Print';

const PROJETS = ['Tous', 'PASA', 'PADDD', 'FIDA', 'Banque Mondiale', 'GIZ', 'PNIA-2'];

const ReportGenerateDialog = ({ open, onClose, report, color }) => {
  const [projet, setProjet] = useState('Tous');
  const [dateDebut, setDateDebut] = useState('');
  const [dateFin, setDateFin] = useState('');
  const [generating, setGenerating] = useState(false);

  const handleGenerate = (format) => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      onClose();
    }, 1800);
  };

  if (!report) return null;
  const Icon = report.icon;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', px: 3.5, py: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: `${color}14`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon sx={{ fontSize: 20, color }} />
          </Box>
          <Box>
            <Typography variant="h5" sx={{ color: 'text.primary' }}>Générer le rapport</Typography>
            <Typography variant="caption" color="text.secondary">{report.title}</Typography>
          </Box>
        </Box>
        <IconButton onClick={onClose} size="small"><CloseIcon /></IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ px: 3.5, py: 3 }}>
        {generating && <LinearProgress sx={{ mb: 2, borderRadius: 1 }} color="primary" />}

        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, display: 'block', mb: 2 }}>
          Paramètres du rapport
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Projet de financement</InputLabel>
            <Select value={projet} onChange={(e) => setProjet(e.target.value)} label="Projet de financement">
              {PROJETS.map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}
            </Select>
          </FormControl>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField fullWidth label="Date début" type="date" value={dateDebut}
              onChange={(e) => setDateDebut(e.target.value)} size="small" InputLabelProps={{ shrink: true }} />
            <TextField fullWidth label="Date fin" type="date" value={dateFin}
              onChange={(e) => setDateFin(e.target.value)} size="small" InputLabelProps={{ shrink: true }} />
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3.5, py: 2.5, gap: 1.5 }}>
        <Button onClick={onClose} variant="outlined" color="secondary" sx={{ px: 2.5 }}>Annuler</Button>
        <Button onClick={() => handleGenerate('print')} variant="outlined" startIcon={<PrintIcon />}
          disabled={generating} sx={{ px: 2.5, borderColor: color, color }}>
          Imprimer
        </Button>
        <Button onClick={() => handleGenerate('pdf')} variant="contained"
          startIcon={<DownloadOutlinedIcon />} disabled={generating}
          sx={{ px: 2.5, bgcolor: color, '&:hover': { bgcolor: color, filter: 'brightness(0.9)' } }}>
          {generating ? 'Génération...' : 'Télécharger PDF'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ReportGenerateDialog;
