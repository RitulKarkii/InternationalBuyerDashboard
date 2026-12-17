import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './Dashboard';
import AddBuyer from './AddBuyer';
import AllBuyer from './AllBuyer';
import './App.css'


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/addBuyer" element={<AddBuyer/>}/>
        <Route path="allBuyer" element={<AllBuyer/>}/>
      </Routes>
    </BrowserRouter>
  );

}

export default App
