import { styled, alpha } from '@mui/material/styles';
import { Box, Chip, Typography } from '@mui/material';
import SearchBox from '../../components/SearchBox';

export default function CounterOrder() {
  return (
    <Box>
      <SearchBox/>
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