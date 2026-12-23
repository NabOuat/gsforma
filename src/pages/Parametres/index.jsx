import React, { useState } from 'react';
import {
  Box, Card, CardContent, Typography, Grid, TextField,
  Button, Switch, FormControlLabel, Divider, Avatar, Chip,
  CardActionArea, Dialog, DialogTitle, DialogContent,
  DialogActions, IconButton, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, Tooltip,
} from '@mui/material';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined';
import PaletteOutlinedIcon from '@mui/icons-material/PaletteOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import PublicIcon from '@mui/icons-material/Public';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import HolidayVillageIcon from '@mui/icons-material/HolidayVillage';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import CloseIcon from '@mui/icons-material/Close';
import PageTitle from '../../components/common/PageTitle';
import { useThemeMode } from '../../context/ThemeContext';

/* ─── Données de configuration ─── */
const CONFIG_CATEGORIES = [
  {
    id: 'referentiel',
    label: 'Référentiels',
    color: '#2E8B57',
    bg: 'rgba(46,139,87,0.08)',
    border: 'rgba(46,139,87,0.2)',
    items: [
      { id: 'utilisateurs', label: 'Utilisateurs', icon: PeopleAltOutlinedIcon, count: 12 },
      { id: 'projets', label: 'Projets', icon: AccountBalanceIcon, count: 6 },
      { id: 'fonctions', label: 'Fonctions', icon: WorkOutlineIcon, count: 18 },
      { id: 'societes', label: 'Sociétés', icon: BusinessCenterIcon, count: 4 },
    ],
  },
  {
    id: 'geographie',
    label: 'Géographie',
    color: '#FF9800',
    bg: 'rgba(255,152,0,0.08)',
    border: 'rgba(255,152,0,0.2)',
    items: [
      { id: 'regions', label: 'Régions', icon: PublicIcon, count: 19 },
      { id: 'departements', label: 'Départements', icon: LocationCityIcon, count: 108 },
      { id: 'sous-prefectures', label: 'Sous-Préfectures', icon: MapOutlinedIcon, count: 510 },
      { id: 'villages', label: 'Villages', icon: HolidayVillageIcon, count: 8600 },
      { id: 'lieux', label: 'Lieux cérémonie', icon: PlaceOutlinedIcon, count: 245 },
    ],
  },
  {
    id: 'export',
    label: 'Export',
    color: '#34495E',
    bg: 'rgba(52,73,94,0.08)',
    border: 'rgba(52,73,94,0.15)',
    items: [
      { id: 'export-csv', label: 'Export CSV', icon: FileDownloadOutlinedIcon, count: null },
    ],
  },
];

/* ─── Mock data pour le dialog de gestion ─── */
const MOCK_DATA = {
  utilisateurs: [
    { id: 1, nom: 'BALLO Nounfou', code: 'ABJSTA11', role: 'Superviseur' },
    { id: 2, nom: 'SEKA Tracy', code: 'ABJSTA22', role: 'Animateur' },
    { id: 3, nom: 'KOUASSI Amani', code: 'BKE001', role: 'Formateur' },
  ],
  regions: [
    { id: 1, nom: 'Abidjan', code: 'ABJ' },
    { id: 2, nom: 'Bouaké', code: 'BKE' },
    { id: 3, nom: 'Yamoussoukro', code: 'YMK' },
  ],
  projets: [
    { id: 1, nom: 'PASA', description: 'Projet d\'appui au secteur agricole' },
    { id: 2, nom: 'FIDA', description: 'Fonds International pour le Dev. Agricole' },
    { id: 3, nom: 'GIZ', description: 'Coopération allemande' },
  ],
};

/* ─── Titre de section ─── */
const SectionTitle = ({ icon, title }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
    <Box sx={{ color: 'primary.main' }}>{icon}</Box>
    <Typography variant="h5" color="secondary.main">{title}</Typography>
  </Box>
);

/* ─── Carte de configuration ─── */
const ConfigCard = ({ item, color, bg, border, onClick }) => {
  const Icon = item.icon;
  return (
    <Card elevation={0} sx={{
      border: '1.5px solid', borderColor: border,
      transition: 'all 0.2s',
      '&:hover': { borderColor: color, boxShadow: `0 4px 16px ${color}20`, transform: 'translateY(-2px)' },
    }}>
      <CardActionArea onClick={() => onClick(item)} sx={{ p: 0 }}>
        <CardContent sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ width: 48, height: 48, borderRadius: 2.5, bgcolor: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon sx={{ fontSize: 24, color }} />
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography sx={{ fontWeight: 700, fontSize: 14, color: 'text.primary' }}>{item.label}</Typography>
            {item.count !== null && (
              <Typography variant="caption" color="text.secondary">
                {item.count.toLocaleString('fr-FR')} entrée{item.count > 1 ? 's' : ''}
              </Typography>
            )}
          </Box>
          <Box sx={{ width: 28, height: 28, borderRadius: '50%', bgcolor: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <EditOutlinedIcon sx={{ fontSize: 15, color }} />
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

/* ─── Dialog de gestion ─── */
const ManageDialog = ({ open, onClose, item }) => {
  if (!item) return null;
  const rows = MOCK_DATA[item.id] || [];
  const Icon = item.icon;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, py: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Icon sx={{ fontSize: 22, color: 'primary.main' }} />
          <Typography variant="h5">Gestion — {item.label}</Typography>
        </Box>
        <IconButton onClick={onClose} size="small"><CloseIcon /></IconButton>
      </DialogTitle>
      <DialogContent dividers sx={{ p: 3 }}>
        {rows.length > 0 ? (
          <TableContainer component={Paper} elevation={0} sx={{ border: 1, borderColor: 'divider' }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  {Object.keys(rows[0]).filter(k => k !== 'id').map(k => (
                    <TableCell key={k} sx={{ textTransform: 'capitalize', fontWeight: 700 }}>{k}</TableCell>
                  ))}
                  <TableCell align="center" sx={{ width: 80 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map(row => (
                  <TableRow key={row.id}>
                    {Object.entries(row).filter(([k]) => k !== 'id').map(([k, v]) => (
                      <TableCell key={k} sx={{ fontSize: 13 }}>{v}</TableCell>
                    ))}
                    <TableCell align="center">
                      <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center' }}>
                        <Tooltip title="Modifier">
                          <IconButton size="small" sx={{ color: 'warning.main' }}><EditOutlinedIcon fontSize="small" /></IconButton>
                        </Tooltip>
                        <Tooltip title="Supprimer">
                          <IconButton size="small" sx={{ color: 'error.main' }}><DeleteOutlineIcon fontSize="small" /></IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography color="text.secondary" sx={{ fontSize: 14 }}>
              Fonctionnalité disponible après connexion à l'API.
            </Typography>
          </Box>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
        <Button onClick={onClose} variant="outlined" color="secondary">Fermer</Button>
        <Button variant="contained" color="primary" startIcon={<AddIcon />}>Ajouter</Button>
      </DialogActions>
    </Dialog>
  );
};

/* ─── Page principale ─── */
const Parametres = () => {
  const [notifs, setNotifs] = useState({ email: true, sms: false, push: true });
  const { mode, setTheme } = useThemeMode();
  const [manageItem, setManageItem] = useState(null);
  const [manageOpen, setManageOpen] = useState(false);

  const handleConfigClick = (item) => {
    setManageItem(item);
    setManageOpen(true);
  };

  return (
    <Box>
      <PageTitle
        title="Paramètres"
        subtitle="Configuration des données et paramètres système"
        breadcrumbs={[{ label: 'Paramètres', path: '/parametres' }]}
      />

      {/* ── Section : Configuration des données ── */}
      <Box sx={{ mb: 5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
          <Box sx={{ height: 24, width: 4, borderRadius: 2, bgcolor: 'primary.main' }} />
          <Typography variant="h4" color="secondary.main">Configuration des données</Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
          {CONFIG_CATEGORIES.map((cat) => (
            <Box key={cat.id}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Typography variant="h6" sx={{ color: cat.color, fontWeight: 700 }}>{cat.label}</Typography>
                <Box sx={{ height: 1, flex: 1, bgcolor: cat.border }} />
              </Box>
              <Grid container spacing={2}>
                {cat.items.map((item, i) => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}
                    sx={{ animation: 'cardSlideIn 0.45s cubic-bezier(0.16,1,0.3,1) both', animationDelay: `${i * 60}ms` }}>
                    <ConfigCard item={item} color={cat.color} bg={cat.bg} border={cat.border} onClick={handleConfigClick} />
                  </Grid>
                ))}
              </Grid>
            </Box>
          ))}
        </Box>
      </Box>

      <Divider sx={{ mb: 4 }} />

      {/* ── Section : Paramètres système ── */}
      <Box sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
          <Box sx={{ height: 24, width: 4, borderRadius: 2, bgcolor: 'primary.main' }} />
          <Typography variant="h4" color="secondary.main">Paramètres système</Typography>
        </Box>

        <Grid container spacing={2.5}>
          {/* Profil */}
          <Grid item xs={12} md={8}>
            <Card elevation={0}>
              <CardContent sx={{ p: 3 }}>
                <SectionTitle icon={<PersonOutlineIcon />} title="Profil utilisateur" />
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5, mb: 3 }}>
                  <Avatar sx={{ width: 72, height: 72, bgcolor: 'primary.main', fontSize: '24px', fontWeight: 700 }}>A</Avatar>
                  <Box>
                    <Typography sx={{ fontWeight: 700, fontSize: '16px', color: 'secondary.main' }}>Administrateur AFOR</Typography>
                    <Typography variant="body2" color="text.secondary">admin@afor.ci</Typography>
                    <Chip label="Administrateur" size="small" sx={{ mt: 0.5, bgcolor: 'rgba(46,139,87,0.1)', color: 'primary.main', fontWeight: 600, fontSize: '11px' }} />
                  </Box>
                  <Button variant="outlined" size="small" sx={{ ml: 'auto' }}>Changer photo</Button>
                </Box>
                <Grid container spacing={2}>
                  {[
                    { label: 'Prénom', value: 'Administrateur', col: 6 },
                    { label: 'Nom', value: 'AFOR', col: 6 },
                    { label: 'Email', value: 'admin@afor.ci', col: 6 },
                    { label: 'Téléphone', value: '+225 07 00 00 00', col: 6 },
                    { label: 'Organisation', value: "AFOR — Côte d'Ivoire", col: 12 },
                  ].map((f) => (
                    <Grid item xs={12} sm={f.col} key={f.label}>
                      <TextField fullWidth label={f.label} defaultValue={f.value} size="small" />
                    </Grid>
                  ))}
                </Grid>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2.5 }}>
                  <Button variant="contained" color="primary" startIcon={<SaveOutlinedIcon />}>Enregistrer</Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Notifications + Sécurité */}
          <Grid item xs={12} md={4}>
            <Card elevation={0} sx={{ mb: 2.5 }}>
              <CardContent sx={{ p: 3 }}>
                <SectionTitle icon={<NotificationsNoneIcon />} title="Notifications" />
                {[
                  { key: 'email', label: 'Notifications par email' },
                  { key: 'sms', label: 'Notifications par SMS' },
                  { key: 'push', label: 'Notifications push' },
                ].map((n) => (
                  <Box key={n.key}>
                    <FormControlLabel
                      control={<Switch checked={notifs[n.key]} onChange={(e) => setNotifs(prev => ({ ...prev, [n.key]: e.target.checked }))} color="primary" />}
                      label={<Typography sx={{ fontSize: '14px', color: 'secondary.main' }}>{n.label}</Typography>}
                      sx={{ display: 'flex', justifyContent: 'space-between', ml: 0, mb: 0.5 }}
                      labelPlacement="start"
                    />
                    <Divider sx={{ my: 1 }} />
                  </Box>
                ))}
              </CardContent>
            </Card>

            <Card elevation={0}>
              <CardContent sx={{ p: 3 }}>
                <SectionTitle icon={<SecurityOutlinedIcon />} title="Sécurité" />
                <Button fullWidth variant="outlined" color="secondary" sx={{ mb: 1.5 }}>Changer le mot de passe</Button>
                <Button fullWidth variant="outlined" color="error">Déconnexion</Button>
              </CardContent>
            </Card>
          </Grid>

          {/* Apparence */}
          <Grid item xs={12}>
            <Card elevation={0}>
              <CardContent sx={{ p: 3 }}>
                <SectionTitle icon={<PaletteOutlinedIcon />} title="Apparence" />
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth select label="Langue" defaultValue="fr" size="small" SelectProps={{ native: true }}>
                      <option value="fr">Français</option>
                      <option value="en">English</option>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth select label="Thème" value={mode} onChange={(e) => setTheme(e.target.value)} size="small" SelectProps={{ native: true }}>
                      <option value="light">Clair</option>
                      <option value="dark">Sombre</option>
                    </TextField>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Dialog de gestion */}
      <ManageDialog open={manageOpen} onClose={() => setManageOpen(false)} item={manageItem} />
    </Box>
  );
};

export default Parametres;
