import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { fetchAndParseNotes } from './utils/markdownParser';

import StudyLayout from './layouts/StudyLayout';
import Dashboard from './pages/Dashboard';
import UnitPage from './pages/UnitPage';
import TopicPage from './pages/TopicPage';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const parsedData = await fetchAndParseNotes();
        if (parsedData) {
          setData(parsedData);
        } else {
          setError("Could not parse notes.md");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background text-white">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin mb-4"></div>
          <p>Loading Study Material...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-background text-white p-6">
        <div className="max-w-md p-8 glass-panel rounded-2xl text-center border border-red-500/30">
          <h2 className="text-2xl font-bold text-red-400 mb-4">Study content could not be loaded</h2>
          <p className="text-slate-400 mb-2">Please check that <code className="bg-slate-800 px-1 rounded">notes.md</code> exists in the public directory and contains valid formatting.</p>
          <p className="text-sm text-slate-500">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudyLayout data={data} />}>
          <Route index element={<Dashboard data={data} />} />
          <Route path="unit/:unitId" element={<UnitPage data={data} />} />
          <Route path="unit/:unitId/topic/:topicId" element={<TopicPage data={data} />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
