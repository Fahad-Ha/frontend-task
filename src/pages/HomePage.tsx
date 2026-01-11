import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import AddBusinessIcon from '@mui/icons-material/AddBusiness';
import ListAltIcon from '@mui/icons-material/ListAlt';

export function HomePage() {
  const navigate = useNavigate();

  return (
    <Box sx={{ textAlign: 'center', py: { xs: 2, sm: 4 } }}>
      <Typography
        variant="h3"
        component="h1"
        gutterBottom
        sx={{ fontSize: { xs: '1.75rem', sm: '3rem' } }}
      >
        Business Registry
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ mb: { xs: 4, sm: 6 } }}>
        Register and manage your businesses in one place
      </Typography>

      <Box
        sx={{
          display: 'flex',
          gap: { xs: 2, sm: 4 },
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}
      >
        <Paper
          sx={{
            p: { xs: 3, sm: 4 },
            textAlign: 'center',
            width: { xs: '100%', sm: 'auto' },
            minWidth: { sm: 280 },
            maxWidth: 340,
            cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: 6,
            },
          }}
          onClick={() => navigate('/register')}
        >
          <AddBusinessIcon sx={{ fontSize: { xs: 48, sm: 64 }, color: 'primary.main', mb: 2 }} />
          <Typography variant="h5" gutterBottom>
            Register Business
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Add a new business to the registry with our easy step-by-step form
          </Typography>
          <Button variant="contained" size="large" fullWidth>
            Get Started
          </Button>
        </Paper>

        <Paper
          sx={{
            p: { xs: 3, sm: 4 },
            textAlign: 'center',
            width: { xs: '100%', sm: 'auto' },
            minWidth: { sm: 280 },
            maxWidth: 340,
            cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: 6,
            },
          }}
          onClick={() => navigate('/businesses')}
        >
          <ListAltIcon sx={{ fontSize: { xs: 48, sm: 64 }, color: 'primary.main', mb: 2 }} />
          <Typography variant="h5" gutterBottom>
            View Businesses
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Browse all registered businesses in a convenient table view
          </Typography>
          <Button variant="outlined" size="large" fullWidth>
            View List
          </Button>
        </Paper>
      </Box>
    </Box>
  );
}
