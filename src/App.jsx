import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import DataSiswa from "./pages/data_siswa";


function App() {
  return (
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="data_siswa" element={<DataSiswa />} />
        </Route>
      </Routes>
  );
}

export default App;
