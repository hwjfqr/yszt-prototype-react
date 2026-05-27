import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import LiveRoomList from './pages/LiveRoomList';
import LiveSessionList from './pages/LiveSessionList';
import ArticleList from './pages/ArticleList';
import ArticleEdit from './pages/ArticleEdit';
import MaterialCenter from './pages/MaterialCenter';
import CourseList from './pages/CourseList';
import ReviewWorkbench from './pages/ReviewWorkbench';
import ReviewDetail from './pages/ReviewDetail';
import ProductConfig from './pages/ProductConfig';
import LeadManagement from './pages/LeadManagement';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="live-room-list" element={<LiveRoomList />} />
          <Route path="live-session-list" element={<LiveSessionList />} />
          <Route path="article-list" element={<ArticleList />} />
          <Route path="article-edit" element={<ArticleEdit />} />
          <Route path="material-center" element={<MaterialCenter />} />
          <Route path="course-list" element={<CourseList />} />
          <Route path="review-workbench" element={<ReviewWorkbench />} />
          <Route path="review-detail" element={<ReviewDetail />} />
          <Route path="product-config" element={<ProductConfig />} />
          <Route path="lead-management" element={<LeadManagement />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
