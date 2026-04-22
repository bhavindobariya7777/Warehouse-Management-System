import { useState } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
  Typography,
  Collapse,
  Badge,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  Dashboard,
  ExpandLess,
  ExpandMore,
  Assessment,
} from '@mui/icons-material';

const drawerWidth = 280;

const Sidebar = ({ onMenuClick, selectedItem }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState({});

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleExpandClick = (item) => {
    setExpandedItems(prev => ({
      ...prev,
      [item]: !prev[item]
    }));
  };

  const handleMenuItemClick = (path) => {
    onMenuClick(path);
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <Dashboard />,
      path: '/',
      badge: null
    },
     {
          id: 'inbound-sample',
          label: 'Inbound Sample Page',
          icon: <Assessment />,
          path: '/inbound/sample',
          description: 'Demo shared components'
        },
        {
          id: 'outbound-sample',
          label: 'Outbound Sample Page',
          icon: <Assessment />,
          path: '/outbound/sample',
          description: 'Demo shared components'
        }
  ];

  const renderMenuItem = (item, level = 0) => {
    const isSelected = selectedItem === item.path;
    const isExpanded = expandedItems[item.id];
    const hasChildren = item.children && item.children.length > 0;

    return (
      <Box key={item.id}>
        <ListItem disablePadding>
          <ListItemButton
            selected={isSelected}
            onClick={() => {
              if (hasChildren) {
                handleExpandClick(item.id);
              } else if (item.path) {
                handleMenuItemClick(item.path);
              }
            }}
            sx={{
              pl: 2 + level * 2,
              py: 1.5,
              borderRadius: 1,
              mx: 1,
              mb: 0.5,
              '&.Mui-selected': {
                backgroundColor: 'primary.main',
                color: 'white',
                '&:hover': {
                  backgroundColor: 'primary.dark',
                },
                '& .MuiListItemIcon-root': {
                  color: 'white',
                },
              },
              '&:hover': {
                backgroundColor: level === 0 ? 'action.hover' : 'action.selected',
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 40,
                color: isSelected ? 'inherit' : 'text.secondary',
              }}
            >
              {item.icon}
            </ListItemIcon>
            
            <ListItemText
              primary={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography
                    variant={level === 0 ? 'body1' : 'body2'}
                    sx={{
                      fontWeight: level === 0 ? 600 : 500,
                      fontSize: level === 0 ? '0.95rem' : '0.85rem'
                    }}
                  >
                    {item.label}
                  </Typography>
                  {item.badge && (
                    <Badge
                      badgeContent={item.badge.count}
                      color={item.badge.color}
                      sx={{ ml: 'auto' }}
                    />
                  )}
                </Box>
              }
              secondary={
                level > 0 && item.description ? (
                  <Typography variant="caption" color="textSecondary">
                    {item.description}
                  </Typography>
                ) : null
              }
            />
            
            {hasChildren && (
              <Box sx={{ ml: 1 }}>
                {isExpanded ? <ExpandLess /> : <ExpandMore />}
              </Box>
            )}
          </ListItemButton>
        </ListItem>

        {hasChildren && (
          <Collapse in={isExpanded} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {item.children.map((child) => renderMenuItem(child, level + 1))}
            </List>
          </Collapse>
        )}
      </Box>
    );
  };

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Toolbar />
      
      {/* Navigation Header */}
      <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Typography variant="overline" color="textSecondary" sx={{ fontWeight: 600 }}>
          Navigation
        </Typography>
      </Box>

      {/* Main Navigation */}
      <Box sx={{ flex: 1, overflow: 'auto', py: 1 }}>
        <List>
          {menuItems.map((item) => renderMenuItem(item))}
        </List>
      </Box>

    </Box>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
    >
      {/* Mobile drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
            borderRight: '1px solid',
            borderColor: 'divider',
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
};

export default Sidebar;