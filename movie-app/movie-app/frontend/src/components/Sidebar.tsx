import {
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Tooltip,
    Box,
    useTheme,       // ◀ Added for responsive theme matching
    useMediaQuery,  // ◀ Added for viewport breakpoint detection
} from "@mui/material";
import { Link } from "react-router-dom";
import { useState } from "react";

import HomeIcon from "@mui/icons-material/Home";
import StarIcon from "@mui/icons-material/Star";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import EventIcon from "@mui/icons-material/Event";

// 1. Explicitly declare incoming properties for TypeScript compiler
type SidebarProps = {
    mobileOpen: boolean;
    onClose: () => void;
};

const Sidebar = ({ mobileOpen, onClose }: SidebarProps) => {
    const theme = useTheme();

    // 2. Automatically matches desktop width setups (medium breakpoint/md and up)
    const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
    const [hoverOpen, setHoverOpen] = useState(false);

    const menuItems = [
        { label: "Home", icon: <HomeIcon />, path: "/" },
        { label: "Top Rated", icon: <StarIcon />, path: "/top-rated" },
        { label: "Trending", icon: <WhatshotIcon />, path: "/trending" },
        { label: "Now Playing", icon: <PlayArrowIcon />, path: "/now-playing" },
        { label: "Popular", icon: <ThumbUpIcon />, path: "/popular" },
        { label: "Upcoming", icon: <EventIcon />, path: "/upcoming" },
    ];

    // Hover animations govern scaling on Desktop; Mobile slides out static full-width items
    const isExpanded = isDesktop ? hoverOpen : true;

    // Reusable core lists for menu navigation rendering
    const drawerContent = (
        <List>
            {menuItems.map(({ label, icon, path }) => (
                <Tooltip key={label} title={!isExpanded ? label : ""} placement="right">
                    <ListItem disablePadding>
                        <ListItemButton
                            component={Link}
                            to={path}
                            onClick={() => {
                                // 3. Automatically slides drawer shut when a user selects a menu option on mobile
                                if (!isDesktop) onClose();
                            }}
                            sx={{
                                minHeight: 48,
                                px: 2.5,
                                justifyContent: isExpanded ? "initial" : "center",
                            }}
                        >
                            <ListItemIcon
                                sx={{
                                    minWidth: 0,
                                    mr: isExpanded ? 2 : "auto",
                                    justifyContent: "center",
                                }}
                            >
                                {icon}
                            </ListItemIcon>
                            <ListItemText
                                primary={label}
                                sx={{ opacity: isExpanded ? 1 : 0, transition: "opacity 0.2s ease-in-out" }}
                            />
                        </ListItemButton>
                    </ListItem>
                </Tooltip>
            ))}
        </List>
    );

    // ─── DESKTOP VIEW ───
    // Inline permanent layout frame that fluidly shrinks and expands on sidebar hover triggers
    if (isDesktop) {
        return (
            <Box
                onMouseEnter={() => setHoverOpen(true)}
                onMouseLeave={() => setHoverOpen(false)}
                sx={{
                    height: "100%",
                    width: isExpanded ? 200 : 60,
                    transition: "width 0.3s ease-in-out",
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <Drawer
                    variant="permanent"
                    sx={{
                        height: "100%",
                        width: isExpanded ? 200 : 60,
                        transition: "width 0.3s ease-in-out",
                    }}
                    PaperProps={{
                        sx: {
                            position: "static",
                            height: "100%",
                            transition: "width 0.3s ease-in-out",
                            overflowX: "hidden",
                            whiteSpace: "nowrap",
                            width: isExpanded ? 200 : 60,
                            bgcolor: "background.default",
                            borderRight: "1px solid #333",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "flex-start",
                        },
                    }}
                >
                    {drawerContent}
                </Drawer>
            </Box>
        );
    }

    // ─── MOBILE VIEW ───
    // Temporary floating popup modal overlay controlled by the Top Navbar hamburger icon button
    return (
        <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={onClose}
            ModalProps={{
                keepMounted: true, // Speeds up dynamic touchscreen rendering cycles
            }}
            PaperProps={{
                sx: {
                    width: 200,
                    bgcolor: "background.default",
                    borderRight: "1px solid #333",
                },
            }}
        >
            {drawerContent}
        </Drawer>
    );
};

export default Sidebar;