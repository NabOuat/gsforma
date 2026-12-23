import React, { useState, useEffect } from 'react';
import {
  Card, CardContent, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Chip, IconButton, Tooltip, Box,
  TablePagination, Typography, Skeleton,
} from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import GroupIcon from '@mui/icons-material/Group';
import { ROWS_PER_PAGE_OPTIONS, STATUS_CONFIG } from '../data/formationData';

const HEAD = [
  'Intitulé', 'Région', 'Formateur', 'Du', 'Au',
  'Animateurs', 'Statut', 'Actions',
];

/* Widths for skeleton columns matching HEAD order */
const SKEL_W = [200, 100, 130, 70, 70, 50, 80, 90];

const FormationTable = ({ formations, onView, onEdit, onDelete }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(ROWS_PER_PAGE_OPTIONS[1]);
  const [loading, setLoading] = useState(formations.length === 0);

  useEffect(() => {
    if (formations.length > 0) {
      setLoading(false);
    }
  }, [formations]);

  const paginated = formations.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Card elevation={0}>
      <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
        <TableContainer component={Paper} elevation={0} sx={{ overflowX: 'auto' }}>
          <Table sx={{ minWidth: 900 }}>
            <TableHead>
              <TableRow>
                {HEAD.map((h) => (
                  <TableCell key={h} sx={{ whiteSpace: 'nowrap' }}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                Array.from({ length: rowsPerPage }).map((_, ri) => (
                  <TableRow key={ri}>
                    {SKEL_W.map((w, ci) => (
                      <TableCell key={ci}>
                        <Skeleton variant="text" width={w} sx={{ fontSize: 14 }} />
                        {ci === 0 && <Skeleton variant="text" width={w * 0.5} sx={{ fontSize: 11 }} />}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : paginated.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={HEAD.length} align="center" sx={{ py: 8 }}>
                    <Typography color="text.secondary" sx={{ fontSize: 14 }}>
                      Aucune formation trouvée
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                paginated.map((f, ri) => {
                  const status = STATUS_CONFIG[f.statut] || STATUS_CONFIG['Planifiée'];
                  const regionNom = f.region?.nom || f.region || '—';
                  const departementNom = f.departement?.nom || f.departement || '—';
                  const formateurNom = f.projet?.nom || '—';
                  
                  return (
                    <TableRow key={f.id}
                      sx={{ cursor: 'pointer', '&:hover': { bgcolor: 'action.hover' },
                        animation: 'rowFadeIn 0.3s ease both', animationDelay: `${ri * 40}ms` }}
                      onClick={() => onView(f)}>
                      <TableCell sx={{ minWidth: 220, maxWidth: 300 }}>
                        <Typography sx={{ fontWeight: 600, fontSize: 13, color: 'text.primary', mb: 0.25 }} noWrap>
                          {f.intitule}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">{f.lieu}</Typography>
                      </TableCell>
                      <TableCell sx={{ minWidth: 120 }}>
                        <Typography sx={{ fontSize: 13 }}>{regionNom}</Typography>
                        <Typography variant="caption" color="text.secondary">{departementNom}</Typography>
                      </TableCell>
                      <TableCell sx={{ minWidth: 150 }}>
                        <Typography sx={{ fontSize: 13, fontWeight: 500 }}>{f.prestataire?.nom || '—'}</Typography>
                        <Typography variant="caption" color="text.secondary">{f.typeFormation?.libelle || '—'}</Typography>
                      </TableCell>
                      <TableCell sx={{ fontSize: 13, whiteSpace: 'nowrap', minWidth: 100 }}>
                        {f.dateDebut ? new Date(f.dateDebut).toLocaleDateString('fr-FR') : '—'}
                      </TableCell>
                      <TableCell sx={{ fontSize: 13, whiteSpace: 'nowrap', minWidth: 100 }}>
                        {f.dateFin ? new Date(f.dateFin).toLocaleDateString('fr-FR') : '—'}
                      </TableCell>
                      <TableCell sx={{ minWidth: 90 }}>
                        <Chip
                          icon={<GroupIcon sx={{ fontSize: 14 }} />}
                          label={0}
                          size="small"
                          variant="outlined"
                          sx={{ fontWeight: 700, fontSize: 12 }}
                        />
                      </TableCell>
                      <TableCell sx={{ minWidth: 110 }}>
                        <Chip label={status.label} color={status.color} size="small" />
                      </TableCell>
                      <TableCell onClick={(e) => e.stopPropagation()} sx={{ minWidth: 120 }}>
                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                          <Tooltip title="Voir détails">
                            <IconButton size="small" onClick={() => onView(f)} sx={{ color: 'primary.main' }}>
                              <VisibilityOutlinedIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Modifier">
                            <IconButton size="small" onClick={() => onEdit(f)} sx={{ color: 'warning.main' }}>
                              <EditOutlinedIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Supprimer">
                            <IconButton size="small" onClick={() => onDelete(f)} sx={{ color: 'error.main' }}>
                              <DeleteOutlineIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
        {formations.length > 0 && (
          <TablePagination
            component="div"
            count={formations.length}
            page={page}
            onPageChange={(_, p) => setPage(p)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
            rowsPerPageOptions={ROWS_PER_PAGE_OPTIONS}
            labelRowsPerPage="Lignes par page"
            labelDisplayedRows={({ from, to, count }) => `${from}-${to} sur ${count}`}
            sx={{ borderTop: 1, borderColor: 'divider' }}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default FormationTable;
