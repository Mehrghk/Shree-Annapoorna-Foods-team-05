import { Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material';
import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import SettingsIcon from "@mui/icons-material/Settings";
import { useState } from 'react';
import { useTheme } from '@mui/material/styles';

const sidebarItems = [
  { title: "Dashboard", icon: <DashboardIcon /> },
  { title: "New Order", icon: <ShoppingCartIcon /> },
  { title: "Orders", icon: <ReceiptLongIcon /> },
  { title: "Menu", icon: <RestaurantMenuIcon /> },
  { title: "Settings", icon: <SettingsIcon /> },
];

const drawerWidth = 230;
const Sidebar = () => {
    const [isSelected,setSelected] = useState("");
    const theme = useTheme();
    return (
        <div>
            <Drawer
                variant="permanent"
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    "& .MuiDrawer-paper": {
                    width: drawerWidth,
                    boxSizing: "border-box",
                    borderRight: "1px solid #E5E7EB",
                    backgroundColor: "#170c020c",
                    padding: 2,
                    },
            }}>
                <Typography variant="h5" sx={{ mb: 5, mt: 1, }}>
                    Table<Box component="span" sx={{ color: "primary.main" }}>Turn</Box>
                </Typography>
                <List>
                    {sidebarItems.map((item) => {
                        const selected = item.title === isSelected;

                        return (
                            <ListItemButton
                                key={item.title}
                                selected={selected}
                                onClick={()=>setSelected(item.title)}
                                sx={{
                                    borderRadius: 2,
                                    mb: 1,
                                    "&.Mui-selected": {
                                    backgroundColor: "#ffddc5",
                                    color: "primary.main",
                                    
                                    },
                                    "&.Mui-selected:hover": {
                                    backgroundColor: "#ffc9a3",
                                    },
                                }}
                            >
                            <ListItemIcon
                                sx={{
                                minWidth: 40,
                                color: selected ? "primary.main" : "text.secondary",
                                }}
                            >
                                {item.icon}
                            </ListItemIcon>

                            <ListItemText primary={item.title} />
                            </ListItemButton>
                        );
                    })}
                </List>
                {/* <Box sx={{ flexGrow: 1 }} /> */}
            </Drawer>
        </div>
    )
}

export default Sidebar;
