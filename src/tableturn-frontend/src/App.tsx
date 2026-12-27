import { Box } from "@mui/material";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import CounterOrder from "./pages/orders/CounterOrder";
import Dropdown from "./components/Dropdown";

// const branches = [
//   { title: "T. Nagar", key: 1 },
//   { title: "Mylapore", key: 2 },
//   { title: "Adyar", key: 3 },
//   { title: "Velachery", key: 4 },
//   { title: "Anna Nagar", key: 5 },
//   { title: "OMR", key: 6 },
// ];

function App() {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar/>

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Header />
        {/* <Dropdown Branches={branches}/> */}

        <Box component="main" sx={{ p: 3 }}>
          <CounterOrder />
        </Box>
      </Box>
    </Box>
  );
}

export default App;
