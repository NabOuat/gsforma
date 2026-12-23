import React, { useState } from 'react';
import {
  Box, Typography, Grid, Card, CardActionArea, CardContent,
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, IconButton, LinearProgress,
  Autocomplete, Snackbar, Alert,
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import GroupsIcon from '@mui/icons-material/Groups';
import SchoolIcon from '@mui/icons-material/School';
import CampaignIcon from '@mui/icons-material/Campaign';
import CloseIcon from '@mui/icons-material/Close';
import PageTitle from '../../components/common/PageTitle';

/* ── Mock data ──────────────────────────────────────────────── */
const MOCK_ANIMATEURS = [
  'KONAN Jean-Pierre', 'KOUASSI Marie', 'BAMBA Seydou',
  'DIABATÉ Aminata', 'TOURÉ Ibrahima', 'YAO Françoise',
];
const MOCK_FORMATIONS = [
  'Formation PASA — Abidjan (Jan 2026)',
  'Formation PADDD — Bouaké (Fév 2026)',
  'Formation GIZ — San-Pédro (Mar 2026)',
  'Formation FIDA — Yamoussoukro (Mar 2026)',
];
const MOCK_SENSIBILISATIONS = [
  'Campagne Abengourou — 12/01/2026',
  'Sensibilisation Daloa — 20/02/2026',
  'Campagne Korhogo — 05/03/2026',
];

/* ── Action definitions ─────────────────────────────────────── */
const ACTION_CATEGORIES = [
  {
    id: 'formation',
    label: 'Formation',
    color: '#2E8B57',
    bgColor: 'rgba(46,139,87,0.06)',
    borderColor: 'rgba(46,139,87,0.2)',
    actions: [
      {
        id: 'del-animateur',
        title: 'Supprimer un animateur',
        description: 'Rechercher et supprimer définitivement un animateur du système.',
        icon: DeleteOutlineIcon,
        type: 'delete',
        dataKey: 'animateurs',
        label: 'Animateur',
      },
      {
        id: 'del-formation',
        title: 'Supprimer une formation',
        description: 'Rechercher et supprimer une séance de formation enregistrée.',
        icon: DeleteOutlineIcon,
        type: 'delete',
        dataKey: 'formations',
        label: 'Formation',
      },
      {
        id: 'edit-formation',
        title: 'Modifier une formation',
        description: 'Rechercher et mettre à jour les informations d\'une formation.',
        icon: EditOutlinedIcon,
        type: 'edit',
        dataKey: 'formations',
        label: 'Formation',
      },
    ],
  },
  {
    id: 'sensibilisation',
    label: 'Sensibilisation',
    color: '#FF9800',
    bgColor: 'rgba(255,152,0,0.06)',
    borderColor: 'rgba(255,152,0,0.2)',
    actions: [
      {
        id: 'edit-sensibilisation',
        title: 'Mise à jour Sensibilisation',
        description: 'Rechercher et mettre à jour les données d\'une campagne de sensibilisation.',
        icon: EditOutlinedIcon,
        type: 'edit',
        dataKey: 'sensibilisations',
        label: 'Sensibilisation',
      },
    ],
  },
];

const DATA_MAP = {
  animateurs: MOCK_ANIMATEURS,
  formations: MOCK_FORMATIONS,
  sensibilisations: MOCK_SENSIBILISATIONS,
};

const CATEGORY_ICONS = {
  formation: SchoolIcon,
  sensibilisation: CampaignIcon,
};

/* ── Action Card ────────────────────────────────────────────── */
const ActionCard = ({ action, color, bgColor, borderColor, onClick }) => {
  const Icon = action.icon;
  const isDelete = action.type === 'delete';
  const iconColor = isDelete ? '#E53935' : color;
  const iconBg = isDelete ? 'rgba(229,57,53,0.08)' : bgColor;

  return (
    <Card
      elevation={0}
      sx={{
        border: '1.5px solid',
        borderColor,
        transition: 'all 0.2s ease',
        '&:hover': {
          borderColor: isDelete ? '#E53935' : color,
          boxShadow: `0 4px 20px ${isDelete ? '#E5395320' : color + '20'}`,
          transform: 'translateY(-2px)',
        },
      }}
    >
      <CardActionArea onClick={() => onClick(action)} sx={{ height: '100%' }}>
        <CardContent sx={{ p: 2.5, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Box sx={{
            width: 44, height: 44, borderRadius: 2.5,
            bgcolor: iconBg,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <Icon sx={{ fontSize: 22, color: iconColor }} />
          </Box>
          <Typography sx={{ fontSize: 13, fontWeight: 700, color: 'text.primary', lineHeight: 1.4 }}>
            {action.title}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.5 }}>
            {action.description}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 'auto' }}>
            <Icon sx={{ fontSize: 13, color: iconColor }} />
            <Typography variant="caption" sx={{ color: iconColor, fontWeight: 600 }}>
              {action.type === 'delete' ? 'Supprimer' : 'Modifier'}
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

/* ── Action Dialog ──────────────────────────────────────────── */
const ActionDialog = ({ open, onClose, action, color, onSuccess }) => {
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  const isDelete = action?.type === 'delete';
  const options = action ? DATA_MAP[action.dataKey] : [];
  const actionColor = isDelete ? '#E53935' : color;

  const handleConfirm = () => {
    if (!selected) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSelected(null);
      onClose();
      onSuccess(isDelete
        ? `${action.label} supprimé(e) avec succès`
        : `${action.label} mis(e) à jour avec succès`
      );
    }, 1600);
  };

  const handleClose = () => {
    if (loading) return;
    setSelected(null);
    onClose();
  };

  if (!action) return null;
  const Icon = action.icon;

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', px: 3.5, py: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: `${actionColor}14`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon sx={{ fontSize: 20, color: actionColor }} />
          </Box>
          <Box>
            <Typography variant="h5" sx={{ color: 'text.primary' }}>{action.title}</Typography>
            <Typography variant="caption" color="text.secondary">
              Sélectionnez {action.label.toLowerCase()} à {isDelete ? 'supprimer' : 'modifier'}
            </Typography>
          </Box>
        </Box>
        <IconButton onClick={handleClose} size="small" disabled={loading}><CloseIcon /></IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ px: 3.5, py: 3 }}>
        {loading && <LinearProgress sx={{ mb: 2, borderRadius: 1 }} />}

        <Typography variant="caption" color="text.secondary"
          sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, display: 'block', mb: 2 }}>
          Rechercher {action.label.toLowerCase()}
        </Typography>

        <Autocomplete
          options={options}
          value={selected}
          onChange={(_, v) => setSelected(v)}
          renderInput={(params) => (
            <TextField {...params} label={action.label} size="small" fullWidth
              placeholder={`Rechercher un(e) ${action.label.toLowerCase()}...`} />
          )}
        />

        {isDelete && selected && (
          <Alert severity="warning" sx={{ mt: 2, fontSize: 13 }}>
            Cette action est <strong>irréversible</strong>. L'enregistrement sera définitivement supprimé.
          </Alert>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3.5, py: 2.5, gap: 1.5 }}>
        <Button onClick={handleClose} variant="outlined" color="secondary" sx={{ px: 2.5 }} disabled={loading}>
          Annuler
        </Button>
        <Button
          onClick={handleConfirm}
          variant="contained"
          disabled={!selected || loading}
          startIcon={<Icon />}
          sx={{
            px: 2.5,
            bgcolor: actionColor,
            '&:hover': { bgcolor: actionColor, filter: 'brightness(0.9)' },
            '&.Mui-disabled': { bgcolor: `${actionColor}60` },
          }}
        >
          {loading ? 'En cours...' : (isDelete ? 'Supprimer' : 'Confirmer')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

/* ── Page ───────────────────────────────────────────────────── */
const MiseAJour = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [activeAction, setActiveAction] = useState(null);
  const [activeColor, setActiveColor] = useState('#2E8B57');
  const [snack, setSnack] = useState({ open: false, message: '' });

  const totalActions = ACTION_CATEGORIES.reduce((s, c) => s + c.actions.length, 0);

  const handleActionClick = (action, color) => {
    setActiveAction(action);
    setActiveColor(color);
    setDialogOpen(true);
  };

  return (
    <Box>
      <PageTitle
        title="Mise à jour"
        subtitle={`${totalActions} opérations disponibles — Formation, Sensibilisation`}
        breadcrumbs={[{ label: 'Mise à jour', path: '/mise-a-jour' }]}
      />

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {ACTION_CATEGORIES.map((category) => {
          const CatIcon = CATEGORY_ICONS[category.id];
          return (
            <Box key={category.id}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2.5 }}>
                <Box sx={{ height: 28, width: 4, borderRadius: 2, bgcolor: category.color }} />
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {CatIcon && <CatIcon sx={{ fontSize: 20, color: category.color }} />}
                  <Typography variant="h5" sx={{ color: category.color, fontWeight: 700 }}>
                    {category.label}
                  </Typography>
                </Box>
                <Box sx={{
                  ml: 1, px: 1.5, py: 0.25, borderRadius: 10,
                  bgcolor: category.bgColor,
                  border: `1px solid ${category.borderColor}`,
                }}>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: category.color }}>
                    {category.actions.length} opération{category.actions.length > 1 ? 's' : ''}
                  </Typography>
                </Box>
              </Box>

              <Grid container spacing={2.5}>
                {category.actions.map((action, i) => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={action.id}
                    sx={{ animation: 'cardSlideIn 0.45s cubic-bezier(0.16,1,0.3,1) both', animationDelay: `${i * 80}ms` }}>
                    <ActionCard
                      action={action}
                      color={category.color}
                      bgColor={category.bgColor}
                      borderColor={category.borderColor}
                      onClick={(a) => handleActionClick(a, category.color)}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          );
        })}
      </Box>

      <ActionDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        action={activeAction}
        color={activeColor}
        onSuccess={(msg) => setSnack({ open: true, message: msg })}
      />

      <Snackbar open={snack.open} autoHideDuration={3000}
        onClose={() => setSnack({ open: false, message: '' })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" variant="filled"
          onClose={() => setSnack({ open: false, message: '' })}>
          {snack.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default MiseAJour;
