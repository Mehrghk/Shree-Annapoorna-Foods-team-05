import { Box, FormControl, InputLabel, MenuItem, Select } from "@mui/material";
interface branch{
    key:number;
    title:string;
}
interface Props{
    Branches : branch[];
}
export default function Dropdown({Branches}:Props) {
    // const handleChange = (event: SelectChangeEvent) => {
    //     setAge(event.target.value);
    // };
    return (
        <FormControl sx={{ m: 1,}} required>
            <InputLabel id="demo-simple-select-label">Branch</InputLabel>
            <Select
                // defaultValue={this should be the value that the manager sets}
                // inputProps={{
                // name: 'branch',
                // }}
                defaultValue={Branches[0].title}
                label="branch"
                sx={{display:'flex',alignItems:'center',height:50, width: 150,}}
            >
                {Branches.map((branch)=>{
                    return(
                        <MenuItem 
                        key={branch.key} 
                        value={branch.title}
                        >
                        {branch.title}
                        </MenuItem>
                    )
                })}
            </Select>
        </FormControl>
    )
}
