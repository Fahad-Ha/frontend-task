import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { useNavigate, useLocation } from 'react-router-dom';

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          variant="h6"
          component="div"
          sx={{ cursor: 'pointer' }}
          onClick={() => navigate('/')}
        >
          Business Registry
        </Typography>
        <Box sx={{ flexGrow: 1 }} />
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            color="inherit"
            onClick={() => navigate('/register')}
            sx={{
              borderBottom: location.pathname === '/register' ? '2px solid white' : '2px solid transparent',
              borderRadius: 0,
              '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' },
            }}
          >
            Register
          </Button>
          <Button
            color="inherit"
            onClick={() => navigate('/businesses')}
            sx={{
              borderBottom: location.pathname === '/businesses' ? '2px solid white' : '2px solid transparent',
              borderRadius: 0,
              '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' },
            }}
          >
            Businesses
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
