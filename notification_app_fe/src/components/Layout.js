'use client';

import React, { useState } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Container, 
  Box, 
  Tabs, 
  Tab, 
  IconButton,
  CssBaseline,
  ThemeProvider,
  createTheme,
  useMediaQuery
} from '@mui/material';
import { 
  Notifications as NotificationsIcon,
  Star as StarIcon,
  List as ListIcon,
  VpnKey as KeyIcon,
  Save as SaveIcon
} from '@mui/icons-material';
import { useRouter, usePathname } from 'next/navigation';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1a237e', // Deep Blue
    },
    secondary: {
      main: '#f50057',
    },
    background: {
      default: '#f8f9fa',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h5: {
      fontWeight: 700,
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        },
      },
    },
  },
});

import { 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  TextField, 
  Button,
  Snackbar,
  Alert as MuiAlert
} from '@mui/material';
import { registerUser, authenticateUser } from '../services/api';

const Layout = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [token, setToken] = useState('');
  const [showTokenInput, setShowTokenInput] = useState(false);
  
  // Registration state
  const [showRegister, setShowRegister] = useState(false);
  const [dialogMode, setDialogMode] = useState('register'); // 'register' or 'login'
  const [regData, setRegData] = useState({
    name: '',
    email: '',
    mobileNo: '',
    githubUsername: '',
    rollNo: '',
    accessCode: ''
  });
  const [loginData, setLoginData] = useState({
    clientID: '',
    clientSecret: '',
    rollNo: '',
    name: '',
    email: ''
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

  React.useEffect(() => {
    const saved = localStorage.getItem('campus_api_token');
    if (saved) setToken(saved);
  }, []);

  const handleSaveToken = () => {
    localStorage.setItem('campus_api_token', token);
    setShowTokenInput(false);
    window.location.reload();
  };

  const handleLogout = () => {
    localStorage.removeItem('campus_api_token');
    setToken('');
    window.location.reload();
  };

  const handleRegister = async () => {
    try {
      setSnackbar({ open: true, message: 'Registering with evaluation service...', severity: 'info' });
      const response = await registerUser(regData);
      
      // External API returns clientID, clientSecret, etc.
      // Now we need to authenticate to get the token
      if (response.clientID && response.clientSecret) {
        setSnackbar({ open: true, message: 'Registration successful! Obtaining access token...', severity: 'info' });
        
        const authData = {
          companyName: 'Campus Connect', // Usually required for the auth step
          clientID: response.clientID,
          clientSecret: response.clientSecret,
          ownerName: regData.name,
          ownerEmail: regData.email,
          rollNo: regData.rollNo
        };
        
        const authResponse = await authenticateUser(authData);
        
        if (authResponse.access_token) {
          localStorage.setItem('campus_api_token', authResponse.access_token);
          setToken(authResponse.access_token);
          setSnackbar({ open: true, message: 'Authentication successful! Refreshing...', severity: 'success' });
          setShowRegister(false);
          setTimeout(() => window.location.reload(), 1500);
        } else {
          setSnackbar({ open: true, message: 'Registered, but failed to get token. Please check your email.', severity: 'warning' });
          setShowRegister(false);
        }
      } else {
        setSnackbar({ open: true, message: 'Registration successful! Please check your credentials.', severity: 'success' });
        setShowRegister(false);
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.response?.data?.error || err.message;
      if (err.response?.status === 409) {
        setSnackbar({ 
          open: true, 
          message: 'Already registered! Please use the Login tab with your credentials.', 
          severity: 'warning' 
        });
        setDialogMode('login');
      } else {
        setSnackbar({ open: true, message: 'Registration failed: ' + errorMsg, severity: 'error' });
      }
    }
  };

  const handleLogin = async () => {
    try {
      setSnackbar({ open: true, message: 'Authenticating...', severity: 'info' });
      
      const authData = {
        companyName: 'Campus Connect',
        clientID: loginData.clientID,
        clientSecret: loginData.clientSecret,
        ownerName: loginData.name,
        ownerEmail: loginData.email, 
        rollNo: loginData.rollNo
      };
      
      const authResponse = await authenticateUser(authData);
      
      if (authResponse.access_token) {
        localStorage.setItem('campus_api_token', authResponse.access_token);
        setToken(authResponse.access_token);
        setSnackbar({ open: true, message: 'Login successful!', severity: 'success' });
        setShowRegister(false);
        setTimeout(() => window.location.reload(), 1000);
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.response?.data?.error || err.message;
      setSnackbar({ open: true, message: 'Login failed: ' + errorMsg, severity: 'error' });
    }
  };

  const currentTab = pathname === '/priority' ? 1 : 0;

  const handleTabChange = (event, newValue) => {
    if (newValue === 0) router.push('/all');
    else router.push('/priority');
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="sticky" elevation={0} sx={{ borderBottom: '1px solid rgba(0,0,0,0.12)', bgcolor: '#fff', color: '#000' }}>
          <Container maxWidth="lg">
            <Toolbar disableGutters>
              <NotificationsIcon sx={{ mr: 2, color: 'primary.main' }} />
              <Typography
                variant="h6"
                noWrap
                component="div"
                sx={{ flexGrow: 1, fontWeight: 800, letterSpacing: '-0.5px' }}
              >
                CAMPUS CONNECT
              </Typography>
              {!isMobile && (
                <Tabs value={currentTab} onChange={handleTabChange}>
                  <Tab label="All Notifications" icon={<ListIcon />} iconPosition="start" />
                  <Tab label="Priority" icon={<StarIcon />} iconPosition="start" />
                </Tabs>
              )}
              
              <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 1 }}>
                {!token && (
                  <Button 
                    variant="outlined" 
                    size="small" 
                    onClick={() => setShowRegister(true)}
                    sx={{ mr: 1 }}
                  >
                    Register
                  </Button>
                )}
                {showTokenInput ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: '#f0f2f5', borderRadius: 1, px: 1 }}>
                    <input 
                      type="text" 
                      placeholder="Enter API Token"
                      value={token}
                      onChange={(e) => setToken(e.target.value)}
                      style={{ 
                        border: 'none', 
                        background: 'transparent', 
                        padding: '8px', 
                        outline: 'none',
                        width: isMobile ? '100px' : '200px'
                      }}
                    />
                    <IconButton size="small" onClick={handleSaveToken} color="primary">
                      <SaveIcon fontSize="small" />
                    </IconButton>
                  </Box>
                ) : (
                  <>
                    {token && (
                      <Button size="small" color="inherit" onClick={handleLogout} sx={{ opacity: 0.6 }}>
                        Logout
                      </Button>
                    )}
                    <IconButton onClick={() => setShowTokenInput(true)} color="primary">
                      <KeyIcon />
                    </IconButton>
                  </>
                )}
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
        
        {isMobile && (
          <Box sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: '#fff' }}>
            <Tabs value={currentTab} onChange={handleTabChange} variant="fullWidth">
              <Tab label="All" icon={<ListIcon />} />
              <Tab label="Priority" icon={<StarIcon />} />
            </Tabs>
          </Box>
        )}

        <Container maxWidth="md" sx={{ mt: 4, pb: 8 }}>
          {children}
        </Container>
      </Box>

      {/* Registration/Login Dialog */}
      <Dialog open={showRegister} onClose={() => setShowRegister(false)} fullWidth maxWidth="xs">
        <DialogTitle sx={{ pb: 0 }}>
          <Tabs value={dialogMode === 'register' ? 0 : 1} onChange={(e, v) => setDialogMode(v === 0 ? 'register' : 'login')}>
            <Tab label="Register" />
            <Tab label="Login" />
          </Tabs>
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          {dialogMode === 'register' ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
              <TextField
                label="Full Name"
                fullWidth
                size="small"
                value={regData.name}
                onChange={(e) => setRegData({...regData, name: e.target.value})}
              />
              <TextField
                label="Email"
                type="email"
                fullWidth
                size="small"
                value={regData.email}
                onChange={(e) => setRegData({...regData, email: e.target.value})}
              />
              <TextField
                label="Mobile Number"
                fullWidth
                size="small"
                value={regData.mobileNo}
                onChange={(e) => setRegData({...regData, mobileNo: e.target.value})}
              />
              <TextField
                label="GitHub Username"
                fullWidth
                size="small"
                value={regData.githubUsername}
                onChange={(e) => setRegData({...regData, githubUsername: e.target.value})}
              />
              <TextField
                label="Roll Number"
                fullWidth
                size="small"
                value={regData.rollNo}
                onChange={(e) => setRegData({...regData, rollNo: e.target.value})}
              />
              <TextField
                label="Access Code"
                fullWidth
                size="small"
                value={regData.accessCode}
                onChange={(e) => setRegData({...regData, accessCode: e.target.value})}
              />
            </Box>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
              <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                Enter the credentials you received during your initial registration.
              </Typography>
              <TextField
                label="Full Name"
                fullWidth
                size="small"
                value={loginData.name}
                onChange={(e) => setLoginData({...loginData, name: e.target.value})}
              />
              <TextField
                label="Email"
                fullWidth
                size="small"
                value={loginData.email}
                onChange={(e) => setLoginData({...loginData, email: e.target.value})}
              />
              <TextField
                label="Roll Number"
                fullWidth
                size="small"
                value={loginData.rollNo}
                onChange={(e) => setLoginData({...loginData, rollNo: e.target.value})}
              />
              <TextField
                label="Client ID"
                fullWidth
                size="small"
                value={loginData.clientID}
                onChange={(e) => setLoginData({...loginData, clientID: e.target.value})}
              />
              <TextField
                label="Client Secret"
                type="password"
                fullWidth
                size="small"
                value={loginData.clientSecret}
                onChange={(e) => setLoginData({...loginData, clientSecret: e.target.value})}
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setShowRegister(false)}>Cancel</Button>
          {dialogMode === 'register' ? (
            <Button onClick={handleRegister} variant="contained" color="primary">Register</Button>
          ) : (
            <Button onClick={handleLogin} variant="contained" color="primary">Login</Button>
          )}
        </DialogActions>
      </Dialog>

      <Snackbar 
        open={snackbar.open} 
        autoHideDuration={6000} 
        onClose={() => setSnackbar({...snackbar, open: false})}
      >
        <MuiAlert severity={snackbar.severity} sx={{ width: '100%' }} elevation={6} variant="filled">
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </ThemeProvider>
  );
};

export default Layout;
