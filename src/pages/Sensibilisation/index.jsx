import React, { useState, useMemo, useCallback } from 'react';
import { Box, Snackbar, Alert } from '@mui/material';
import PageTitle from '../../components/common/PageTitle';
import SensibilisationKpi from './components/SensibilisationKpi';
import SensibilisationToolbar from './components/SensibilisationToolbar';
import SensibilisationTable from './components/SensibilisationTable';
import SensibilisationDialog from './components/SensibilisationDialog';
import SensibilisationDetailDialog from './components/SensibilisationDetailDialog';
import DeleteSensibilisationDialog from './components/DeleteSensibilisationDialog';
import { MOCK_SENSIBILISATIONS } from './data/sensibilisationData';

const Sensibilisation = () => {
  const [sensibilisations, setSensibilisations] = useState(MOCK_SENSIBILISATIONS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Dialogs
  const [dialogOpen, setDialogOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  // Snackbar
  const [snack, setSnack] = useState({ open: false, message: '', severity: 'success' });
  const showSnack = (message, severity = 'success') => setSnack({ open: true, message, severity });

  // Filtered list
  const filtered = useMemo(() => {
    let list = sensibilisations;
    if (statusFilter !== 'all') {
      list = list.filter((s) => s.statut === statusFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((s) =>
        s.intitule.toLowerCase().includes(q) ||
        s.region.toLowerCase().includes(q) ||
        s.nomAnimateur.toLowerCase().includes(q) ||
        s.lieuCeremonie.toLowerCase().includes(q)
      );
    }
    return list;
  }, [sensibilisations, search, statusFilter]);

  // Handlers
  const handleAdd = () => { setSelected(null); setDialogOpen(true); };
  const handleView = useCallback((s) => { setSelected(s); setDetailOpen(true); }, []);
  const handleEdit = useCallback((s) => { setSelected(s); setDialogOpen(true); }, []);
  const handleDeleteClick = useCallback((s) => { setSelected(s); setDeleteOpen(true); }, []);

  const handleSave = async (formData) => {
    if (formData.id) {
      setSensibilisations((prev) => prev.map((s) => (s.id === formData.id ? { ...s, ...formData } : s)));
      showSnack('Sensibilisation mise à jour avec succès');
    } else {
      const newItem = { ...formData, id: Date.now() };
      setSensibilisations((prev) => [newItem, ...prev]);
      showSnack('Sensibilisation créée avec succès');
    }
  };

  const handleDelete = async (item) => {
    setSensibilisations((prev) => prev.filter((s) => s.id !== item.id));
    showSnack('Sensibilisation supprimée', 'info');
  };

  return (
    <Box>
      <PageTitle
        title="Sensibilisation"
        subtitle="Campagnes de sensibilisation et de prévention AFOR"
        breadcrumbs={[{ label: 'Sensibilisation', path: '/sensibilisation' }]}
      />

      <SensibilisationKpi sensibilisations={sensibilisations} />
      <SensibilisationToolbar
        search={search} onSearchChange={setSearch}
        statusFilter={statusFilter} onStatusChange={setStatusFilter}
        onAdd={handleAdd}
      />
      <SensibilisationTable
        sensibilisations={filtered}
        onView={handleView} onEdit={handleEdit} onDelete={handleDeleteClick}
      />

      {/* Dialogs */}
      <SensibilisationDialog
        open={dialogOpen} onClose={() => setDialogOpen(false)}
        onSave={handleSave} sensibilisation={selected}
      />
      <SensibilisationDetailDialog
        open={detailOpen} onClose={() => setDetailOpen(false)}
        sensibilisation={selected} onEdit={handleEdit}
      />
      <DeleteSensibilisationDialog
        open={deleteOpen} onClose={() => setDeleteOpen(false)}
        onConfirm={handleDelete} sensibilisation={selected}
      />

      <Snackbar open={snack.open} autoHideDuration={3000} onClose={() => setSnack((p) => ({ ...p, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity={snack.severity} variant="filled" onClose={() => setSnack((p) => ({ ...p, open: false }))}>
          {snack.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Sensibilisation;
