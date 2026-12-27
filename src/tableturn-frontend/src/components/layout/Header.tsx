import { AppBar, Box, Toolbar, Typography } from '@mui/material';
import Dropdown from "../Dropdown";
import PersonIcon from '@mui/icons-material/Person';
import React from 'react'

const branches = [
  { title: "T. Nagar", key: 1 },
  { title: "Mylapore", key: 2 },
  { title: "Adyar", key: 3 },
  { title: "Velachery", key: 4 },
  { title: "Anna Nagar", key: 5 },
  { title: "OMR", key: 6 },
];

export default function Header() {
  // const theme = useTheme();
  return (
    <AppBar
      position="static"
      elevation={0}
      color="transparent"
      sx={{
        // borderBottom: "1px solid #E5E7EB",
        backgroundColor: "#FFFFFF",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", minHeight: "76px" }}>
        <Typography variant="h5" color="text.primary">New Counter Order</Typography>
        <Box sx={{display:'flex', gap:2}}>
          <Box sx={{gap:1}}>
            <Dropdown Branches={branches}/>
          </Box>
          {/* <Divider orientation="vertical" flexItem  /> */}
          <Box sx={{display:'flex', alignItems:'center', gap:.5, ml:4}}>
            <PersonIcon/>
            {/* <Avatar sx={{ width: 34, height: 34 }}>
              A
            </Avatar> */}
            <Typography color="text.primary">
              Staff: Alex
            </Typography>
          </Box>
        </Box>

      </Toolbar>
    </AppBar>
    // <div>
    //   <Box sx={{
    //       display: 'flex',
    //       backgroundColor: "#ff7b00df",
    //       padding: 1,
    //       height: headerWidth,
    //       boxSizing: "border-box",
    //   }}>
    //     <Typography variant="h5" sx={{ mb: 5 }}>New Counter Order</Typography>
        
    //     <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
    //       {/* <InputLabel id="demo-simple-select-label">Branch</InputLabel> */}
          
    //       <Select
    //         // displayEmpty
    //         id="branches"
    //         value="Placeholder"
    //         IconComponent={LocationPinIcon}
    //         renderValue={(selected) => {
    //           if (selected.length === 0) {
    //             return <em>Placeholder</em>;
    //           }
    //         }}
    //       >
    //         <LocationPinIcon/>
    //         <MenuItem disabled value="">
    //           <em>Placeholder</em>
    //         </MenuItem>
    //         {branches.map((branch)=>{
    //           return(
    //             <MenuItem 
    //             key={branch.key} 
    //             value={branch.title}>
    //               {branch.title}
    //             </MenuItem>
    //           )
    //         })}
    //       </Select>
    //     </FormControl>
    //   </Box>
      
    // </div>
  )
}
