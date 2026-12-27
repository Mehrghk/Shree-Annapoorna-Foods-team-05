import { styled, alpha } from '@mui/material/styles';
import SearchIcon from '@mui/icons-material/Search';
import { Box, Chip, Typography } from '@mui/material'
import React from 'react'

// const Search = styled('div')(({ theme }) => ({
//   position: 'relative',
//   borderRadius: theme.shape.borderRadius,
//   backgroundColor: alpha(theme.palette.common.white, 0.15),
//   '&:hover': {
//     backgroundColor: alpha(theme.palette.common.white, 0.25),
//   },
//   marginRight: theme.spacing(2),
//   marginLeft: 0,
//   width: '100%',
//   [theme.breakpoints.up('sm')]: {
//     marginLeft: theme.spacing(3),
//     width: 'auto',
//   },
// }));
// const SearchIconWrapper = styled('div')(({ theme }) => ({
//   padding: theme.spacing(0, 2),
//   height: '100%',
//   position: 'absolute',
//   pointerEvents: 'none',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
// }));
// const StyledInputBase = styled(InputBase)(({ theme }) => ({
//   color: 'inherit',
//   '& .MuiInputBase-input': {
//     padding: theme.spacing(1, 1, 1, 0),
//     // vertical padding + font size from searchIcon
//     paddingLeft: `calc(1em + ${theme.spacing(4)})`,
//     transition: theme.transitions.create('width'),
//     width: '100%',
//     [theme.breakpoints.up('md')]: {
//       width: '20ch',
//     },
//   },
// }));

export default function CounterOrder() {
  return (
    <Box>
      <Box sx={{display:'flex',alignItems:'center', gap:2, mb:3}}>
        <Chip
          label="COUNTER ORDER"
          color="primary"
          sx={{ fontWeight: 700 }}
        />

        <Chip label="Draft" />
      </Box>

      <Typography variant="body1" color="text.secondary">
        Select menu items to create a new counter order.
      </Typography>

      {/* Menu and Cart will be added here */}
    </Box>
  );
}
    // <Box>
    //   <Box>
    //     <Search 
    //       sx={{
    //         borderRadius: 2,
    //         mb: 1,
    //         "&.Mui-selected": {
    //         backgroundColor: "#ffddc5",
    //         color: "primary.main",
            
    //         },
    //         "&.Mui-selected:hover": {
    //         backgroundColor: "#ffc9a3",
    //         },
    //       }}>
    //       {/* <SearchIconWrapper>
    //         <SearchIcon />
    //       </SearchIconWrapper> */}
    //       <StyledInputBase
    //         placeholder="Search…"
    //         // inputProps={{ 'aria-label': 'search' }}
    //       />
    //     </Search>
    //   </Box>
    //   <Box></Box>
    // </Box>