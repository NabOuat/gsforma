import React, { useState } from 'react';
import {
  Box, Typography, Grid, Card, CardContent, CardActionArea,
  Button, TextField, IconButton, LinearProgress,
  Dialog, DialogTitle, DialogContent, DialogActions,
  Snackbar, Alert, Tooltip, Chip, FormControl,
  InputLabel, Select, MenuItem,
} from '@mui/material';
import FolderOpenOutlinedIcon from '@mui/icons-material/FolderOpenOutlined';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CloseIcon from '@mui/icons-material/Close';
import SyncIcon from '@mui/icons-material/Sync';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import CloudDownloadOutlinedIcon from '@mui/icons-material/CloudDownloadOutlined';
import StorageOutlinedIcon from '@mui/icons-material/StorageOutlined';
import EditNoteOutlinedIcon from '@mui/icons-material/EditNoteOutlined';
import TableViewOutlinedIcon from '@mui/icons-material/TableViewOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import TuneOutlinedIcon from '@mui/icons-material/TuneOutlined';
import WcOutlinedIcon from '@mui/icons-material/WcOutlined';
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import NumbersOutlinedIcon from '@mui/icons-material/NumbersOutlined';
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined';
import PageTitle from '../../components/common/PageTitle';

/* ── Colors ─────────────────────────────────────────────────── */
const GREEN = '#2E8B57';
const ORANGE = '#FF9800';
const DARK = '#34495E';
const BLUE = '#1565C0';

/* ── GEO imports ─────────────────────────────────────────────── */
const GEO_IMPORTS = [
  { id: 'regions',         label: 'Importation des Régions' },
  { id: 'departements',    label: 'Importation des Départements' },
  { id: 'sous-prefectures',label: 'Importation des Sous-Préfectures' },
  { id: 'villages',        label: 'Importation des Villages' },
];

/* ── Batch operations ─────────────────────────────────────────── */
const BATCH_OPERATIONS = [
  { id: 'num-groupe',     label: 'Modification du numéro de groupe',  icon: NumbersOutlinedIcon,    color: DARK },
  { id: 'import-excel',   label: 'Importer depuis fichier Excel',      icon: TableViewOutlinedIcon,  color: BLUE },
  { id: 'maj-fonctionid', label: 'Mise à jour fonctionID',             icon: TuneOutlinedIcon,       color: DARK },
  { id: 'maj-sexe',       label: 'Mise à jour Sexe format texte',      icon: WcOutlinedIcon,         color: DARK },
  { id: 'uni-entite',     label: 'Uniformise nom Entité',              icon: BusinessOutlinedIcon,   color: DARK },
  { id: 'maj-village',    label: 'Mise à jour nom village',            icon: PlaceOutlinedIcon,      color: DARK },
  { id: 'export-excel',   label: 'Exporter en Excel',                  icon: FileDownloadOutlinedIcon, color: GREEN },
  { id: 'import-presfor', label: 'Importer fichier Excel PRESFOR',     icon: TableViewOutlinedIcon,  color: BLUE },
  { id: 'maj-fct-entite', label: 'Mise à jour fonction et Entité',     icon: TuneOutlinedIcon,       color: DARK },
  { id: 'uni-fonction',   label: 'Uniformise Fonction',                icon: TuneOutlinedIcon,       color: DARK },
  { id: 'export-csv',     label: 'Exporter en CSV',                    icon: FileDownloadOutlinedIcon, color: GREEN },
  { id: 'num-terroir',    label: 'Numérotation Terroir',               icon: NumbersOutlinedIcon,    color: DARK },
  { id: 'maj-sensi',      label: 'Mise à jour Sensibilisation',        icon: CampaignOutlinedIcon,   color: ORANGE },
  { id: 'import-presfor2',label: 'Importer fichier Excel PRESFOR 2',   icon: TableViewOutlinedIcon,  color: BLUE },
  { id: 'maj-entite-fct', label: 'Mise à Jour Entité et Fonction',     icon: EditNoteOutlinedIcon,   color: DARK },
];

/* ── Sync operations ─────────────────────────────────────────── */
const SYNC_OPS = [
  {
    id: 'sync-autre',
    label: 'Synchronisation autre base',
    desc: 'Synchroniser avec une autre base de données locale.',
    icon: SyncIcon,
    color: ORANGE,
    bgColor: 'rgba(255,152,0,0.06)',
    borderColor: 'rgba(255,152,0,0.25)',
  },
  {
    id: 'replique-central',
    label: 'Réplique vers serveur central',
    desc: 'Envoyer les données locales vers le serveur central.',
    icon: CloudUploadOutlinedIcon,
    color: DARK,
    bgColor: 'rgba(52,73,94,0.06)',
    borderColor: 'rgba(52,73,94,0.18)',
  },
  {
    id: 'recuperer-central',
    label: 'Récupérer depuis serveur central',
    desc: 'Télécharger les données du serveur central en local.',
    icon: CloudDownloadOutlinedIcon,
    color: DARK,
    bgColor: 'rgba(52,73,94,0.06)',
    borderColor: 'rgba(52,73,94,0.18)',
  },
];

/* ── FileImportRow ───────────────────────────────────────────── */
const FileImportRow = ({ item, onImport }) => {
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleFile = (e) => {
    const f = e.target.files?.[0];
    if (f) { setFileName(f.name); setDone(false); }
  };

  const handleImport = () => {
    if (!fileName) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
      onImport(item.label);
    }, 1800);
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1.25,
      borderBottom: '1px solid', borderColor: 'divider', '&:last-child': { borderBottom: 'none' } }}>
      <TextField
        size="small"
        value={fileName}
        placeholder="Chemin du fichier..."
        InputProps={{ readOnly: true, sx: { fontSize: 13 } }}
        sx={{ flex: 1 }}
      />
      <Tooltip title="Parcourir">
        <IconButton component="label" size="small" sx={{ border: '1px solid', borderColor: 'divider' }}>
          <FolderOpenOutlinedIcon fontSize="small" />
          <input type="file" hidden accept=".xlsx,.xls,.csv" onChange={handleFile} />
        </IconButton>
      </Tooltip>
      {loading
        ? <Box sx={{ minWidth: 180 }}><LinearProgress sx={{ borderRadius: 1 }} /></Box>
        : (
          <Button
            size="small"
            variant={done ? 'outlined' : 'contained'}
            onClick={handleImport}
            disabled={!fileName}
            startIcon={done ? <CheckCircleOutlineIcon /> : <FileUploadOutlinedIcon />}
            sx={{
              minWidth: 200, fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap',
              bgcolor: done ? 'transparent' : GREEN,
              color: done ? GREEN : '#fff',
              borderColor: GREEN,
              '&:hover': { bgcolor: done ? 'rgba(46,139,87,0.08)' : '#246b44' },
            }}
          >
            {item.label}
          </Button>
        )
      }
    </Box>
  );
};

/* ── BatchOpCard ─────────────────────────────────────────────── */
const BatchOpCard = ({ op, onClick }) => {
  const Icon = op.icon;
  return (
    <Card elevation={0} sx={{
      border: '1.5px solid', borderColor: `${op.color}25`,
      transition: 'all 0.2s',
      '&:hover': { borderColor: op.color, boxShadow: `0 3px 14px ${op.color}18`, transform: 'translateY(-2px)' },
    }}>
      <CardActionArea onClick={() => onClick(op)} sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box sx={{ width: 36, height: 36, borderRadius: 2, bgcolor: `${op.color}10`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon sx={{ fontSize: 18, color: op.color }} />
        </Box>
        <Typography sx={{ fontSize: 12, fontWeight: 600, color: 'text.primary', lineHeight: 1.35 }}>
          {op.label}
        </Typography>
      </CardActionArea>
    </Card>
  );
};

/* ── SyncCard ────────────────────────────────────────────────── */
const SyncCard = ({ op, onClick }) => {
  const Icon = op.icon;
  return (
    <Card elevation={0} sx={{
      border: '1.5px solid', borderColor: op.borderColor,
      transition: 'all 0.2s',
      '&:hover': { borderColor: op.color, boxShadow: `0 4px 20px ${op.color}20`, transform: 'translateY(-2px)' },
    }}>
      <CardActionArea onClick={() => onClick(op)}>
        <CardContent sx={{ p: 2.5, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Box sx={{ width: 44, height: 44, borderRadius: 2.5, bgcolor: op.bgColor,
            display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon sx={{ fontSize: 22, color: op.color }} />
          </Box>
          <Typography sx={{ fontSize: 13, fontWeight: 700, color: 'text.primary', lineHeight: 1.4 }}>
            {op.label}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.5 }}>
            {op.desc}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 'auto' }}>
            <Icon sx={{ fontSize: 13, color: op.color }} />
            <Typography variant="caption" sx={{ color: op.color, fontWeight: 600 }}>Exécuter</Typography>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

/* ── Operation confirm dialog ────────────────────────────────── */
const OpDialog = ({ open, onClose, op, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const needsFile = op?.id && ['import-excel', 'import-presfor', 'import-presfor2', 'maj-entite-fct'].includes(op.id);
  const [fileName, setFileName] = useState('');
  const Icon = op?.icon;

  const handleRun = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setFileName('');
      onClose();
      onSuccess(`${op.label} — opération effectuée avec succès`);
    }, 2000);
  };

  const handleClose = () => { if (!loading) { setFileName(''); onClose(); } };

  if (!op) return null;

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3.5, py: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{ width: 38, height: 38, borderRadius: 2, bgcolor: `${op.color}14`,
            display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon sx={{ fontSize: 20, color: op.color }} />
          </Box>
          <Typography variant="h5">{op.label}</Typography>
        </Box>
        <IconButton size="small" onClick={handleClose} disabled={loading}><CloseIcon /></IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ px: 3.5, py: 3 }}>
        {loading && <LinearProgress sx={{ mb: 2, borderRadius: 1 }} />}
        {needsFile ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <TextField size="small" value={fileName} placeholder="Chemin du fichier..."
              InputProps={{ readOnly: true, sx: { fontSize: 13 } }} sx={{ flex: 1 }} />
            <IconButton component="label" size="small" sx={{ border: '1px solid', borderColor: 'divider' }}>
              <FolderOpenOutlinedIcon fontSize="small" />
              <input type="file" hidden accept=".xlsx,.xls,.csv"
                onChange={(e) => setFileName(e.target.files?.[0]?.name || '')} />
            </IconButton>
          </Box>
        ) : (
          <Typography variant="body2" color="text.secondary">
            Confirmer l'exécution de l'opération <strong>"{op.label}"</strong> ?
          </Typography>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3.5, py: 2.5, gap: 1.5 }}>
        <Button onClick={handleClose} variant="outlined" color="secondary" disabled={loading} sx={{ px: 2.5 }}>
          Annuler
        </Button>
        <Button onClick={handleRun} variant="contained" disabled={loading || (needsFile && !fileName)}
          startIcon={<Icon />}
          sx={{ px: 2.5, bgcolor: op.color, '&:hover': { bgcolor: op.color, filter: 'brightness(0.9)' } }}>
          {loading ? 'En cours...' : 'Exécuter'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

/* ── Formation import sub-section ────────────────────────────── */
const LIEUX = ['Abidjan', 'Bouaké', 'Daloa', 'Korhogo', 'San-Pédro', 'Yamoussoukro'];
const PROJETS = ['PASA', 'PADDD', 'FIDA', 'Banque Mondiale', 'GIZ', 'PNIA-2'];

const FormationImportCard = ({ onSuccess }) => {
  const [intitule, setIntitule] = useState('');
  const [lieu, setLieu] = useState('');
  const [projet, setProjet] = useState('');
  const [dateDebut, setDateDebut] = useState('');
  const [dateFin, setDateFin] = useState('');
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleImport = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onSuccess('Importation animateurs effectuée avec succès'); }, 1800);
  };

  return (
    <Card elevation={0} sx={{ border: `1.5px solid rgba(46,139,87,0.2)` }}>
      <CardContent sx={{ p: 3 }}>
        <SectionHeader color={GREEN} label="Importation Formation" icon={StorageOutlinedIcon} />
        {loading && <LinearProgress sx={{ mb: 2, borderRadius: 1 }} />}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField fullWidth label="Intitulé de la formation" value={intitule}
            onChange={(e) => setIntitule(e.target.value)} size="small" />
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <FormControl size="small" sx={{ flex: 1 }}>
              <InputLabel>Lieu</InputLabel>
              <Select value={lieu} onChange={(e) => setLieu(e.target.value)} label="Lieu">
                {LIEUX.map((l) => <MenuItem key={l} value={l}>{l}</MenuItem>)}
              </Select>
            </FormControl>
            <TextField label="Du" type="date" size="small" value={dateDebut}
              onChange={(e) => setDateDebut(e.target.value)} InputLabelProps={{ shrink: true }} sx={{ flex: 1 }} />
            <TextField label="Au" type="date" size="small" value={dateFin}
              onChange={(e) => setDateFin(e.target.value)} InputLabelProps={{ shrink: true }} sx={{ flex: 1 }} />
          </Box>
          <FormControl size="small" fullWidth>
            <InputLabel>Projet de financement</InputLabel>
            <Select value={projet} onChange={(e) => setProjet(e.target.value)} label="Projet de financement">
              {PROJETS.map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}
            </Select>
          </FormControl>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <TextField size="small" value={fileName} placeholder="Chemin du fichier..."
              InputProps={{ readOnly: true, sx: { fontSize: 13 } }} sx={{ flex: 1 }} />
            <Tooltip title="Parcourir">
              <IconButton component="label" size="small" sx={{ border: '1px solid', borderColor: 'divider' }}>
                <FolderOpenOutlinedIcon fontSize="small" />
                <input type="file" hidden accept=".xlsx,.xls,.csv"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name || '')} />
              </IconButton>
            </Tooltip>
            <Button variant="contained" size="small" disabled={!fileName || loading}
              startIcon={<FileUploadOutlinedIcon />} onClick={handleImport}
              sx={{ whiteSpace: 'nowrap', bgcolor: GREEN, '&:hover': { bgcolor: '#246b44' }, fontSize: 12, fontWeight: 600 }}>
              Importer animateurs
            </Button>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

/* ── Maj Formation sub-section ──────────────────────────────── */
const MajFormationCard = ({ onSuccess }) => {
  const [lieu, setLieu] = useState('');
  const [projet, setProjet] = useState('');
  const [dateDebut, setDateDebut] = useState('');
  const [dateFin, setDateFin] = useState('');
  const [numFormation, setNumFormation] = useState('');
  const [loading, setLoading] = useState(false);

  const handleMaj = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onSuccess('Numéro formation mis à jour'); }, 1600);
  };

  return (
    <Card elevation={0} sx={{ border: `1.5px solid rgba(46,139,87,0.2)` }}>
      <CardContent sx={{ p: 3 }}>
        <SectionHeader color={GREEN} label="Mise à jour Formation" icon={EditNoteOutlinedIcon} />
        {loading && <LinearProgress sx={{ mb: 2, borderRadius: 1 }} />}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <FormControl size="small" sx={{ flex: 1 }}>
              <InputLabel>Lieu</InputLabel>
              <Select value={lieu} onChange={(e) => setLieu(e.target.value)} label="Lieu">
                {LIEUX.map((l) => <MenuItem key={l} value={l}>{l}</MenuItem>)}
              </Select>
            </FormControl>
            <TextField label="Du" type="date" size="small" value={dateDebut}
              onChange={(e) => setDateDebut(e.target.value)} InputLabelProps={{ shrink: true }} sx={{ flex: 1 }} />
            <TextField label="Au" type="date" size="small" value={dateFin}
              onChange={(e) => setDateFin(e.target.value)} InputLabelProps={{ shrink: true }} sx={{ flex: 1 }} />
          </Box>
          <FormControl size="small" fullWidth>
            <InputLabel>Projet de financement</InputLabel>
            <Select value={projet} onChange={(e) => setProjet(e.target.value)} label="Projet de financement">
              {PROJETS.map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}
            </Select>
          </FormControl>
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <TextField fullWidth label="Numéro Formation" value={numFormation}
              onChange={(e) => setNumFormation(e.target.value)} size="small" />
            <Button variant="contained" size="small"
              startIcon={<SyncIcon />} onClick={handleMaj} disabled={loading}
              sx={{ whiteSpace: 'nowrap', bgcolor: GREEN, '&:hover': { bgcolor: '#246b44' }, fontSize: 12, fontWeight: 600, px: 2 }}>
              Mettre à jour
            </Button>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

/* ── Section header helper ───────────────────────────────────── */
const SectionHeader = ({ color, label, icon: Icon, count, countLabel }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2.5 }}>
    <Box sx={{ height: 28, width: 4, borderRadius: 2, bgcolor: color }} />
    {Icon && <Icon sx={{ fontSize: 20, color }} />}
    <Typography variant="h5" sx={{ color, fontWeight: 700 }}>{label}</Typography>
    {count !== undefined && (
      <Box sx={{ ml: 1, px: 1.5, py: 0.25, borderRadius: 10,
        bgcolor: `${color}10`, border: `1px solid ${color}30` }}>
        <Typography variant="caption" sx={{ fontWeight: 700, color }}>
          {count} {countLabel}
        </Typography>
      </Box>
    )}
  </Box>
);

/* ── Main Page ───────────────────────────────────────────────── */
const Maintenance = () => {
  const [opDialogOpen, setOpDialogOpen] = useState(false);
  const [activeOp, setActiveOp] = useState(null);
  const [snack, setSnack] = useState({ open: false, message: '' });

  const success = (msg) => setSnack({ open: true, message: msg });

  const handleBatchClick = (op) => { setActiveOp(op); setOpDialogOpen(true); };

  return (
    <Box>
      <PageTitle
        title="Maintenance"
        subtitle="Importation des données, opérations de maintenance et synchronisation"
        breadcrumbs={[{ label: 'Maintenance', path: '/maintenance' }]}
      />

      {/* ── 1. Importation géographique ── */}
      <Box sx={{ mb: 4 }}>
        <SectionHeader color={GREEN} label="Importation géographique" icon={StorageOutlinedIcon}
          count={GEO_IMPORTS.length} countLabel="imports" />
        <Card elevation={0} sx={{ border: `1.5px solid rgba(46,139,87,0.2)` }}>
          <CardContent sx={{ p: 3 }}>
            {GEO_IMPORTS.map((item) => (
              <FileImportRow key={item.id} item={item} onImport={success} />
            ))}
          </CardContent>
        </Card>
      </Box>

      {/* ── 2. Formation : import + mise à jour ── */}
      <Box sx={{ mb: 4 }}>
        <SectionHeader color={GREEN} label="Formation" icon={EditNoteOutlinedIcon} />
        <Grid container spacing={2.5}>
          <Grid item xs={12} md={6}>
            <FormationImportCard onSuccess={success} />
          </Grid>
          <Grid item xs={12} md={6}>
            <MajFormationCard onSuccess={success} />
          </Grid>
        </Grid>
      </Box>

      {/* ── 3. Opérations de maintenance ── */}
      <Box sx={{ mb: 4 }}>
        <SectionHeader color={DARK} label="Opérations de maintenance"
          count={BATCH_OPERATIONS.length} countLabel="opérations" />
        <Grid container spacing={2}>
          {BATCH_OPERATIONS.map((op, i) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={op.id}
              sx={{ animation: 'cardSlideIn 0.4s cubic-bezier(0.16,1,0.3,1) both', animationDelay: `${i * 40}ms` }}>
              <BatchOpCard op={op} onClick={handleBatchClick} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* ── 4. Synchronisation ── */}
      <Box>
        <SectionHeader color={ORANGE} label="Synchronisation" count={SYNC_OPS.length} countLabel="opérations" />
        <Grid container spacing={2.5}>
          {SYNC_OPS.map((op, i) => (
            <Grid item xs={12} sm={6} md={4} key={op.id}
              sx={{ animation: 'cardSlideIn 0.45s cubic-bezier(0.16,1,0.3,1) both', animationDelay: `${i * 80}ms` }}>
              <SyncCard op={op} onClick={(o) => { setActiveOp(o); setOpDialogOpen(true); }} />
            </Grid>
          ))}
        </Grid>
      </Box>

      <OpDialog
        open={opDialogOpen}
        onClose={() => setOpDialogOpen(false)}
        op={activeOp}
        onSuccess={success}
      />

      <Snackbar open={snack.open} autoHideDuration={3500}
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

export default Maintenance;
