import React, { useState, useEffect } from 'react';
import {
  Card, CardContent, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Chip, IconButton, Tooltip, Box,
  TablePagination, Typography, Skeleton,
} from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import { ROWS_PER_PAGE_OPTIONS, STATUS_CONFIG } from '../data/sensibilisationData';

const HEAD = [
  'Intitulé', 'Région', 'Animateur', 'Date', 'Participants',
  'Statut', 'Rapport', 'Actions',
];

const SKEL_W = [200, 100, 130, 80, 60, 80, 40, 90];

const SensibilisationTable = ({ sensibilisations, onView, onEdit, onDelete }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(ROWS_PER_PAGE_OPTIONS[1]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 750);
    return () => clearTimeout(t);
  }, []);

  const paginated = sensibilisations.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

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
                      Aucune sensibilisation trouvée
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                paginated.map((s, ri) => {
                  const status = STATUS_CONFIG[s.statut] || STATUS_CONFIG['Planifiée'];
                  return (
                    <TableRow key={s.id}
                      sx={{ cursor: 'pointer', '&:hover': { bgcolor: 'action.hover' },
                        animation: 'rowFadeIn 0.3s ease both', animationDelay: `${ri * 40}ms` }}
                      onClick={() => onView(s)}>
                      <TableCell sx={{ minWidth: 220, maxWidth: 300 }}>
                        <Typography sx={{ fontWeight: 600, fontSize: 13, color: 'text.primary', mb: 0.25 }} noWrap>
                          {s.intitule}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">{s.lieuCeremonie}</Typography>
                      </TableCell>
                      <TableCell sx={{ minWidth: 120 }}>
                        <Typography sx={{ fontSize: 13 }}>{s.region}</Typography>
                        <Typography variant="caption" color="text.secondary">{s.sousPrefecture}</Typography>
                      </TableCell>
                      <TableCell sx={{ minWidth: 140 }}>
                        <Typography sx={{ fontSize: 13, fontWeight: 500 }}>{s.nomAnimateur}</Typography>
                        <Typography variant="caption" color="text.secondary">{s.fonction}</Typography>
                      </TableCell>
                      <TableCell sx={{ fontSize: 13, whiteSpace: 'nowrap', minWidth: 100 }}>
                        {s.dateCeremonie ? new Date(s.dateCeremonie).toLocaleDateString('fr-FR') : '—'}
                      </TableCell>
                      <TableCell sx={{ minWidth: 100 }}>
                        <Chip
                          icon={<PeopleOutlineIcon sx={{ fontSize: 14 }} />}
                          label={s.nombreParticipants || 0}
                          size="small"
                          variant="outlined"
                          sx={{ fontWeight: 700, fontSize: 12 }}
                        />
                      </TableCell>
                      <TableCell sx={{ minWidth: 110 }}>
                        <Chip label={status.label} color={status.color} size="small" />
                      </TableCell>
                      <TableCell sx={{ minWidth: 70 }}>
                        {s.fichierJoint ? (
                          <Tooltip title={s.fichierJoint}>
                            <AttachFileIcon sx={{ fontSize: 18, color: 'primary.main' }} />
                          </Tooltip>
                        ) : (
                          <Typography variant="caption" color="text.disabled">—</Typography>
                        )}
                      </TableCell>
                      <TableCell onClick={(e) => e.stopPropagation()} sx={{ minWidth: 120 }}>
                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                          <Tooltip title="Voir détails">
                            <IconButton size="small" onClick={() => onView(s)} sx={{ color: 'primary.main' }}>
                              <VisibilityOutlinedIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Modifier">
                            <IconButton size="small" onClick={() => onEdit(s)} sx={{ color: 'warning.main' }}>
                              <EditOutlinedIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Supprimer">
                            <IconButton size="small" onClick={() => onDelete(s)} sx={{ color: 'error.main' }}>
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
        {sensibilisations.length > 0 && (
          <TablePagination
            component="div"
            count={sensibilisations.length}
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

export default SensibilisationTable;
