import NavigationBar from './component/Navbar';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Home from './component/home';
import Quiz from './component/Quiz';
import ManageQuestions from './component/ManageQuestions';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <NavigationBar />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/quizz" element={<Quiz />} />
          <Route path="/quizz/add" element={<ManageQuestions />} />
          <Route path="/question/add" element={<ManageQuestions />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
