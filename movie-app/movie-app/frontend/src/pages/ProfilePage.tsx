import { useEffect, useState } from "react";
import {
  Box,
  Avatar,
  Typography,
  Container,
  Button,
  CircularProgress,
  Alert,
  TextField,
  Paper,
  Stack,
  Card,
  CardContent,
  IconButton,
  Fade,
  useTheme,
  alpha,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import {
  Edit,
  Lock,
  Delete,
  Logout,
  Save,
  Visibility,
  VisibilityOff,
  Close,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { authApi } from "../services/api";
import { AxiosError } from "axios";

type User = {
  username: string;
  email: string;
};

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({ username: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" as "success" | "error" });
  const navigate = useNavigate();
  const theme = useTheme();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await authApi.get("/user/profile");
        // Check for user data in response.data.data, response.data.user, or response.data directly
        const userData = response.data?.data || response.data?.user || response.data;

        if (userData && userData.username) {
          setUser(userData);
          setFormData({ username: userData.username });
        } else {
          // This will be caught by the catch block below
          throw new Error("User data from the server was empty or invalid.");
        }
      } catch (err) {
        console.error(err);
        // If the token is invalid or expired (401/403), log the user out.
        // This aligns with behavior in other authenticated pages like FavoritesPage.
        if (err instanceof AxiosError && (err.response?.status === 401 || err.response?.status === 403)) {
          localStorage.removeItem("token");
          navigate("/login");
          // No need to set an error message as we are redirecting.
          return;
        }
        setError("Failed to fetch user profile. The server may be down or the data is invalid.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const getApiErrorMessage = (err: unknown, defaultMessage: string): string => {
    console.error("API call failed:", err);
  
    if (err instanceof AxiosError && err.response) {
      console.error("Server error response:", err.response.data);
  
      if (err.response.status === 401) {
        return "Your session has expired. Please log out and log in again.";
      }
      if (err.response.status === 404) {
        return "The API endpoint was not found (404).";
      }
      // For other errors (like 403), try to get the message from the server response
      return err.response.data?.message || defaultMessage;
    }
    return defaultMessage;
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleUpdateProfile = async () => {
    try {
      const response = await authApi.put("/user/profile", { username: formData.username });
      // If the server returns a new token (e.g. because username changed), save it to prevent session expiry
      const newToken = response.data.accessToken || response.data.token;
      if (newToken) {
        localStorage.setItem("token", newToken);
      }
      setSnackbar({ open: true, message: response.data.message || "Profile updated!", severity: "success" });
      if (user) setUser({ ...user, ...formData });
      setIsEditing(false);
    } catch (err) {
      const message = getApiErrorMessage(err, "Failed to update profile. The server may have rejected the change.");
      setSnackbar({ open: true, message, severity: "error" });
    }
  };

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword) {
      setSnackbar({ open: true, message: "Please fill in both password fields", severity: "error" });
      return;
    }
    
    try {
      const response = await authApi.put("/user/change-password", {
        currentPassword,
        newPassword,
      });
      // If the server returns a new token, save it
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
      }
      setSnackbar({ open: true, message: response.data.message || "Password changed!", severity: "success" });
      setCurrentPassword("");
      setNewPassword("");
    } catch (err) {
      // Handle specific 403 error for incorrect password
      if (err instanceof AxiosError && err.response?.status === 403) {
        const message = err.response.data?.message || "Incorrect current password.";
        setSnackbar({ open: true, message, severity: "error" });
      } else {
        // Use the generic handler for all other errors
        const message = getApiErrorMessage(err, "Failed to change password.");
        setSnackbar({ open: true, message, severity: "error" });
      }
    }
  };

  const handleDeleteAccount = () => {
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await authApi.delete("/user/profile", { data: { password: deletePassword } });
      localStorage.removeItem("token");
      navigate("/login");
    } catch (err) {
      const message = getApiErrorMessage(err, "Failed to delete account.");
      setSnackbar({ open: true, message, severity: "error" });
    } finally {
      setDeleteDialogOpen(false);
      setDeletePassword("");
    }
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ mt: 8 }}>
        <Box 
          sx={{ 
            display: "flex", 
            justifyContent: "center", 
            alignItems: "center",
            minHeight: "50vh",
            flexDirection: "column",
            gap: 2
          }}
        >
          <CircularProgress size={48} thickness={4} />
          <Typography variant="body1" color="text.secondary">
            Loading your profile...
          </Typography>
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ mt: 8 }}>
        <Fade in>
          <Alert 
            severity="error" 
            action={
              <Button color="inherit" size="small" onClick={handleLogout}>
                Logout
              </Button>
            }
            sx={{ 
              borderRadius: 2,
              boxShadow: theme.shadows[3]
            }}
          >
            {error}
          </Alert>
        </Fade>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 6 }}>
      <Fade in timeout={800}>
        <Box>
          {/* Header Section */}
          <Paper 
            elevation={0} 
            sx={{ 
              p: 4, 
              mb: 4,
              borderRadius: 3,
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
              }
            }}
          >
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Avatar 
                  sx={{ 
                    width: 80, 
                    height: 80, 
                    fontSize: '2rem',
                    bgcolor: 'rgba(255,255,255,0.2)',
                    border: '3px solid rgba(255,255,255,0.3)',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  {user?.username.charAt(0).toUpperCase()}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h4" fontWeight={700} gutterBottom>
                    Welcome back, {user?.username}!
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.9 }}>
                    {user?.email}
                  </Typography>
                </Box>
                <IconButton
                  onClick={handleLogout}
                  sx={{ 
                    color: 'white',
                    bgcolor: 'rgba(255,255,255,0.1)',
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.2)',
                    }
                  }}
                >
                  <Logout />
                </IconButton>
              </Box>
            </Box>
          </Paper>

          <Stack spacing={4}>
            {/* Profile Information Card */}
            <Card elevation={2} sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                  <Typography variant="h6" fontWeight={600} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Edit color="primary" />
                    Profile Information
                  </Typography>
                  <Button
                    variant={isEditing ? "contained" : "outlined"}
                    size="small"
                    onClick={() => {
                      if (isEditing && user) {
                        setFormData({ username: user.username });
                      }
                      setIsEditing(!isEditing);
                    }}
                    startIcon={isEditing ? <Close /> : <Edit />}
                  >
                    {isEditing ? "Cancel" : "Edit"}
                  </Button>
                </Box>
                
                <Stack spacing={3}>
                  <TextField
                    label="Username"
                    fullWidth
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    disabled={!isEditing}
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      }
                    }}
                  />
                  <TextField
                    label="Email"
                    fullWidth
                    value={user?.email || ''}
                    variant="outlined"
                    disabled
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      }
                    }}
                  />
                  {isEditing && (
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }} >
                      <Button
                        variant="contained"
                        onClick={handleUpdateProfile}
                        startIcon={<Save />}
                      >
                        Save Changes
                      </Button>
                    </Box>
                  )}
                </Stack>
              </CardContent>
            </Card>

            {/* Change Password Card */}
            <Card elevation={2} sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h6" fontWeight={600} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <Lock color="warning" />
                  Change Password
                </Typography>
                
                <Stack spacing={3}>
                  <TextField
                    label="Current Password"
                    type={showCurrentPassword ? "text" : "password"}
                    fullWidth
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      }
                    }}
                    InputProps={{
                      endAdornment: (
                        <IconButton
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          edge="end"
                        >
                          {showCurrentPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      ),
                    }}
                  />
                  <TextField
                    label="New Password"
                    type={showNewPassword ? "text" : "password"}
                    fullWidth
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      }
                    }}
                    InputProps={{
                      endAdornment: (
                        <IconButton
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          edge="end"
                        >
                          {showNewPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      ),
                    }}
                  />
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Button
                      variant="contained"
                      color="warning"
                      onClick={handleChangePassword}
                      startIcon={<Lock />}
                      disabled={!currentPassword || !newPassword}
                    >
                      Change Password
                    </Button>
                  </Box>
                </Stack>
              </CardContent>
            </Card>

            {/* Danger Zone Card */}
            <Card 
              elevation={2} 
              sx={{ 
                borderRadius: 3,
                border: `1px solid ${alpha(theme.palette.error.main, 0.3)}`,
                bgcolor: alpha(theme.palette.error.main, 0.02)
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography 
                  variant="h6" 
                  fontWeight={600} 
                  color="error"
                  sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}
                >
                  <Delete />
                  Danger Zone
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Once you delete your account, there is no going back. Please be certain.
                </Typography>
                <Button
                  variant="outlined"
                  color="error"
                  onClick={handleDeleteAccount}
                  startIcon={<Delete />}
                  sx={{
                    borderRadius: 2,
                    '&:hover': {
                      bgcolor: alpha(theme.palette.error.main, 0.1),
                    }
                  }}
                >
                  Delete My Account
                </Button>
              </CardContent>
            </Card>
          </Stack>
        </Box>
      </Fade>
      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Account</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete your account? This action cannot be undone.
            Please enter your password to confirm.
          </DialogContentText>
          <TextField
            autoFocus
            margin="dense"
            label="Password"
            type="password"
            fullWidth
            variant="outlined"
            value={deletePassword}
            onChange={(e) => setDeletePassword(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleConfirmDelete} color="error" variant="contained">
            Delete Permanently
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}