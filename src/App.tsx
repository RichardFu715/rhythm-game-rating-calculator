import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import './App.css'
import Home from "./pages/home.tsx"
import About from "./pages/about.tsx"
import NotFound from "./pages/notfound.tsx";

import Phigros from "./pages/phigros.tsx";
import MaimaiDX from "./pages/maimai-dx.tsx";

function App() {

    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/phigros" element={<Phigros />} />
                <Route path="/maimai-dx" element={<MaimaiDX />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    )
}

export default App
