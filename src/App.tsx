import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Meditation from './pages/Meditation';
import Breathing from './pages/Breathing';
import Journal from './pages/Journal';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/meditation" element={<Meditation />} />
                <Route path="/breathing" element={<Breathing />} />
                <Route path="/journal" element={<Journal />} />
            </Routes>
        </Router>
    )
}

export default App
