import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar.jsx';
import Footer from './components/Layout/Footer.jsx';
import ScrollToTop from './components/Layout/ScrollToTop.jsx';
import CozeChatWidget from './components/CozeChat/CozeChatWidget.jsx';
import IntroSplash from './components/IntroSplash/IntroSplash.jsx';
import Home from './pages/Home.jsx';
import Culture from './pages/Culture.jsx';
import Gallery from './pages/Gallery.jsx';
import Project from './pages/Project.jsx';
import About from './pages/About.jsx';

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <>
      {/* 入场动画 - 每次访问都播放 */}
      {!introDone && <IntroSplash onFinish={() => setIntroDone(true)} />}

      <div className="app-shell">
        <ScrollToTop />
        <Navbar />
        <main className="page-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/culture" element={<Culture />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/project" element={<Project />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        <CozeChatWidget />
      </div>
    </>
  );
}
