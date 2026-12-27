import { Box, Button, FormControl, Input, InputAdornment, InputLabel, TextField } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search';


export default function SearchBox() {
  return (
    <Box sx={{display:'flex', gap:1, alignItems:'center', mb:2}}>
        <TextField variant='outlined' id='Search' size="small"  placeholder="Search menu items ..." fullWidth autoComplete='' 
            slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon/>
              </InputAdornment>
            ),
          },
        }}
        sx={{boxShadow:'0 0 10px 1px lightgrey'}}
        />
        <Button variant='contained' size='small' sx={{height:40}}>Search</Button>
    </Box>
  )
}
