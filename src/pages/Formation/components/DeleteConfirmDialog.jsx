import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, Typography, Box,
} from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';

const DeleteConfirmDialog = ({ open, onClose, onConfirm, formation }) => {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onConfirm(formation);
      onClose();
    } finally {
      setDeleting(false);
    }
  };

  if (!formation) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ textAlign: 'center', pt: 4, pb: 1 }}>
        <Box sx={{ width: 64, height: 64, borderRadius: '50%', bgcolor: 'rgba(244,67,54,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 2 }}>
          <WarningAmberIcon sx={{ fontSize: 32, color: 'error.main' }} />
        </Box>
        <Typography variant="h4" color="text.primary">Supprimer cette formation ?</Typography>
      </DialogTitle>

      <DialogContent sx={{ textAlign: 'center', pb: 1 }}>
        <Typography color="text.secondary" sx={{ mb: 1 }}>
          Vous êtes sur le point de supprimer :
        </Typography>
        <Typography sx={{ fontWeight: 700, color: 'text.primary', fontSize: 15, mb: 1 }}>
          {formation.intitule}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {formation.animateurs?.length || 0} animateur(s) associé(s) seront également supprimé(s).
        </Typography>
        <Typography variant="body2" color="error.main" sx={{ mt: 2, fontWeight: 600 }}>
          Cette action est irréversible.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2.5, gap: 1, justifyContent: 'center' }}>
        <Button onClick={onClose} variant="outlined" color="secondary" sx={{ minWidth: 120 }}>
          Annuler
        </Button>
        <Button onClick={handleDelete} variant="contained" color="error" startIcon={<DeleteOutlineIcon />}
          disabled={deleting} sx={{ minWidth: 120 }}>
          {deleting ? 'Suppression...' : 'Supprimer'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmDialog;
