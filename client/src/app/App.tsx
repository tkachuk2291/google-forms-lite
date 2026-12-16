import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from '../components/Layout/Layout';
import { FormBuilderPage } from '../pages/FormBuilderPage/FormBuilderPage';
import { FormFillerPage } from '../pages/FormFillerPage/FormFillerPage';
import { FormResponsesPage } from '../pages/FormResponsesPage/FormResponsesPage';
import { HomePage } from '../pages/HomePage/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage/NotFoundPage';

export const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/forms/new" element={<FormBuilderPage />} />
        <Route path="/forms/:id/fill" element={<FormFillerPage />} />
        <Route path="/forms/:id/responses" element={<FormResponsesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
