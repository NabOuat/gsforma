import React, { useState } from 'react';
import { Box, Typography, Grid, Snackbar, Alert } from '@mui/material';
import PageTitle from '../../components/common/PageTitle';
import ReportCard from './components/ReportCard';
import ReportGenerateDialog from './components/ReportGenerateDialog';
import { REPORT_CATEGORIES } from './data/editionData';

const Edition = () => {
  const [selected, setSelected] = useState(null);
  const [selectedColor, setSelectedColor] = useState('#2E8B57');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [snack, setSnack] = useState({ open: false, message: '' });

  const handleReportClick = (report, color) => {
    setSelected(report);
    setSelectedColor(color);
    setDialogOpen(true);
  };

  const totalReports = REPORT_CATEGORIES.reduce((sum, c) => sum + c.reports.length, 0);

  return (
    <Box>
      <PageTitle
        title="Édition d'état"
        subtitle={`${totalReports} rapports disponibles — Formation, Sensibilisation, Acteurs`}
        breadcrumbs={[{ label: "Édition d'état", path: '/edition' }]}
      />

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {REPORT_CATEGORIES.map((category) => (
          <Box key={category.id}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2.5 }}>
              <Box sx={{ height: 28, width: 4, borderRadius: 2, bgcolor: category.color }} />
              <Typography variant="h5" sx={{ color: category.color, fontWeight: 700 }}>
                {category.label}
              </Typography>
              <Box sx={{
                ml: 1, px: 1.5, py: 0.25, borderRadius: 10,
                bgcolor: category.bgColor,
                border: `1px solid ${category.borderColor}`,
              }}>
                <Typography variant="caption" sx={{ fontWeight: 700, color: category.color }}>
                  {category.reports.length} rapport{category.reports.length > 1 ? 's' : ''}
                </Typography>
              </Box>
            </Box>

            <Grid container spacing={2.5}>
              {category.reports.map((report, i) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={report.id}
                  sx={{ animation: 'cardSlideIn 0.45s cubic-bezier(0.16,1,0.3,1) both', animationDelay: `${i * 60}ms` }}>
                  <ReportCard
                    report={report}
                    color={category.color}
                    bgColor={category.bgColor}
                    borderColor={category.borderColor}
                    onClick={(r) => handleReportClick(r, category.color)}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
        ))}
      </Box>

      <ReportGenerateDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        report={selected}
        color={selectedColor}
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

export default Edition;
