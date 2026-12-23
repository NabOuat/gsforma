import React from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Stack, FormControl, InputLabel, Select, MenuItem, CircularProgress,
} from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { TABS } from '../data/editionData';

const NewDocumentDialog = ({ open, onClose, onCreate, loading }) => (
  <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
    <DialogTitle sx={{ fontFamily: 'Montserrat', fontWeight: 700 }}>Nouveau document</DialogTitle>
    <DialogContent>
      <Stack spacing={3} sx={{ mt: 2 }}>
        <FormControl fullWidth>
          <InputLabel>Type de document</InputLabel>
          <Select label="Type de document" defaultValue="Rapport">
            {TABS.slice(1).map(type => <MenuItem key={type} value={type}>{type}</MenuItem>)}
          </Select>
        </FormControl>
        <TextField fullWidth label="Titre du document" placeholder="Entrez le titre..." />
        <TextField fullWidth label="Description" multiline rows={4} placeholder="Description du document..." />
      </Stack>
    </DialogContent>
    <DialogActions sx={{ p: 3 }}>
      <Button onClick={onClose}>Annuler</Button>
      <Button variant="contained" onClick={onCreate} disabled={loading}
        startIcon={loading ? <CircularProgress size={16} /> : <AddCircleOutlineIcon />}>
        {loading ? 'Création...' : 'Créer'}
      </Button>
    </DialogActions>
  </Dialog>
);

export default NewDocumentDialog;
