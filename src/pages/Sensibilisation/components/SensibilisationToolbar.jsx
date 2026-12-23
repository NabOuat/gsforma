import React from 'react';
import {
  Box, TextField, InputAdornment, Button, FormControl,
  InputLabel, Select, MenuItem, Chip, Card, CardContent,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import FileDownloadIcon from '@mui/icons-material/FileDownload';

const SensibilisationToolbar = ({ search, onSearchChange, statusFilter, onStatusChange, onAdd }) => (
  <Card elevation={0} sx={{ mb: 2.5 }}>
    <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
        <TextField
          size="small"
          placeholder="Rechercher une sensibilisation..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          sx={{ minWidth: 260, flex: 1, maxWidth: 420 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
              </InputAdornment>
            ),
          }}
        />

        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Statut</InputLabel>
          <Select value={statusFilter} onChange={(e) => onStatusChange(e.target.value)} label="Statut">
            <MenuItem value="all">Tous les statuts</MenuItem>
            <MenuItem value="En cours">
              <Chip label="En cours" size="small" color="warning" sx={{ height: 22, fontSize: 11 }} />
            </MenuItem>
            <MenuItem value="Terminée">
              <Chip label="Terminée" size="small" color="success" sx={{ height: 22, fontSize: 11 }} />
            </MenuItem>
            <MenuItem value="Planifiée">
              <Chip label="Planifiée" size="small" color="info" sx={{ height: 22, fontSize: 11 }} />
            </MenuItem>
            <MenuItem value="Annulée">
              <Chip label="Annulée" size="small" color="error" sx={{ height: 22, fontSize: 11 }} />
            </MenuItem>
          </Select>
        </FormControl>

        <Box sx={{ display: 'flex', gap: 1.5, ml: 'auto', flexWrap: 'wrap' }}>
          <Button variant="outlined" startIcon={<FileUploadIcon />}
            sx={{ borderColor: '#2E8B57', color: '#2E8B57', '&:hover': { bgcolor: 'rgba(46,139,87,0.04)' } }}>
            Import
          </Button>
          <Button variant="outlined" startIcon={<FileDownloadIcon />}
            sx={{ borderColor: '#FF9800', color: '#FF9800', '&:hover': { bgcolor: 'rgba(255,152,0,0.04)' } }}>
            Export
          </Button>
          <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={onAdd}>
            Nouvelle sensibilisation
          </Button>
        </Box>
      </Box>
    </CardContent>
  </Card>
);

export default SensibilisationToolbar;
