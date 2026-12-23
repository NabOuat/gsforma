import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Box, Snackbar, Alert, CircularProgress } from '@mui/material';
import PageTitle from '../../components/common/PageTitle';
import FormationKpi from './components/FormationKpi';
import FormationToolbar from './components/FormationToolbar';
import FormationTable from './components/FormationTable';
import FormationDialog from './components/FormationDialog';
import FormationDetailDialog from './components/FormationDetailDialog';
import DeleteConfirmDialog from './components/DeleteConfirmDialog';
import seanceService from '../../services/seance/seanceService';

const Formation = () => {
  const [formations, setFormations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  // Dialogs
  const [dialogOpen, setDialogOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  // Snackbar
  const [snack, setSnack] = useState({ open: false, message: '', severity: 'success' });
  const showSnack = (message, severity = 'success') => setSnack({ open: true, message, severity });

  // Charger les formations depuis l'API
  const loadFormations = useCallback(async () => {
    setLoading(true);
    try {
      const res = await seanceService.getAll({ page, size, search });
      setFormations(res.content ?? []);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Erreur lors du chargement des formations.';
      showSnack(msg, 'error');
    } finally {
      setLoading(false);
    }
  }, [page, size, search]);

  useEffect(() => {
    loadFormations();
  }, [loadFormations]);

  // Filtered list (client-side filtering for status)
  const filtered = useMemo(() => {
    let list = formations;
    if (statusFilter !== 'all') {
      list = list.filter((f) => f.statut === statusFilter);
    }
    return list;
  }, [formations, statusFilter]);

  // Handlers
  const handleAdd = () => { setSelected(null); setDialogOpen(true); };
  const handleView = useCallback((f) => { setSelected(f); setDetailOpen(true); }, []);
  const handleEdit = useCallback((f) => { setSelected(f); setDialogOpen(true); }, []);
  const handleDeleteClick = useCallback((f) => { setSelected(f); setDeleteOpen(true); }, []);

  const handleSave = async (formData) => {
    try {
      if (formData.id) {
        await seanceService.update(formData.id, formData);
        showSnack('Formation mise à jour avec succès');
      } else {
        await seanceService.create(formData);
        showSnack('Formation créée avec succès');
      }
      setDialogOpen(false);
      loadFormations();
    } catch (err) {
      const msg = err?.response?.data?.message || 'Erreur lors de l\'enregistrement.';
      showSnack(msg, 'error');
    }
  };

  const handleDelete = async (formation) => {
    try {
      await seanceService.remove(formation.id);
      showSnack('Formation supprimée', 'info');
      setDeleteOpen(false);
      loadFormations();
    } catch (err) {
      const msg = err?.response?.data?.message || 'Erreur lors de la suppression.';
      showSnack(msg, 'error');
    }
  };

  return (
    <Box>
      <PageTitle
        title="Formations"
        subtitle="Gestion des sessions de formation AFOR"
        breadcrumbs={[{ label: 'Formations', path: '/formation' }]}
      />

      <FormationKpi formations={formations} />
      <FormationToolbar
        search={search} onSearchChange={setSearch}
        statusFilter={statusFilter} onStatusChange={setStatusFilter}
        onAdd={handleAdd}
      />
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
          <CircularProgress />
        </Box>
      ) : (
        <FormationTable
          formations={filtered}
          onView={handleView} onEdit={handleEdit} onDelete={handleDeleteClick}
        />
      )}

      {/* Dialogs */}
      <FormationDialog
        open={dialogOpen} onClose={() => setDialogOpen(false)}
        onSave={handleSave} formation={selected}
      />
      <FormationDetailDialog
        open={detailOpen} onClose={() => setDetailOpen(false)}
        formation={selected} onEdit={handleEdit}
      />
      <DeleteConfirmDialog
        open={deleteOpen} onClose={() => setDeleteOpen(false)}
        onConfirm={handleDelete} formation={selected}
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

export default Formation;
