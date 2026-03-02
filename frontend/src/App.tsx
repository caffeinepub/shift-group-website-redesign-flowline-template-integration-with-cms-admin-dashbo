import { RouterProvider, createRouter, createRootRoute, createRoute, Outlet } from '@tanstack/react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from './components/ui/sonner';
import { useEffect } from 'react';
import { ThemeProvider } from 'next-themes';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import GrowYourCareerPage from './pages/GrowYourCareerPage';
import CompaniesPage from './pages/CompaniesPage';
import AboutPage from './pages/AboutPage';
import BookDemoPage from './pages/BookDemoPage';
import PartnershipsPage from './pages/PartnershipsPage';
import HallOfFamePage from './pages/HallOfFamePage';
import CaseStudiesPage from './pages/CaseStudiesPage';
import BlogPage from './pages/BlogPage';
import PressReleasesPage from './pages/PressReleasesPage';
import AnnouncementsPage from './pages/AnnouncementsPage';
import ROICalculatorPage from './pages/ROICalculatorPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminBlogPage from './pages/admin/AdminBlogPage';
import AdminCaseStudiesPage from './pages/admin/AdminCaseStudiesPage';
import AdminPressReleasesPage from './pages/admin/AdminPressReleasesPage';
import AdminAnnouncementsPage from './pages/admin/AdminAnnouncementsPage';
import AdminTestimonialsPage from './pages/admin/AdminTestimonialsPage';
import AdminSiteContentPage from './pages/admin/AdminSiteContentPage';

const queryClient = new QueryClient();

// Layout component with Header and Footer
function Layout() {
  useEffect(() => {
    // Smooth page transitions
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <main className="relative">
        <Outlet />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

// Admin Layout without Header/Footer
function AdminLayout() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Outlet />
      <Toaster />
    </div>
  );
}

// Define routes
const rootRoute = createRootRoute({
  component: Layout,
});

const adminRootRoute = createRootRoute({
  component: AdminLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const careerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/candidates',
  component: GrowYourCareerPage,
});

const companiesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/companies',
  component: CompaniesPage,
});

const partnershipsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/partnerships',
  component: PartnershipsPage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about-us',
  component: AboutPage,
});

const hallOfFameRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/hall-of-fame',
  component: HallOfFamePage,
});

const caseStudiesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/case-studies',
  component: CaseStudiesPage,
});

const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/blog',
  component: BlogPage,
});

const pressReleasesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/press-releases',
  component: PressReleasesPage,
});

const announcementsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/announcements',
  component: AnnouncementsPage,
});

const roiCalculatorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/roi-calculator',
  component: ROICalculatorPage,
});

const bookDemoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/book-demo',
  component: BookDemoPage,
});

const adminLoginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminLoginPage,
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/dashboard',
  component: AdminDashboardPage,
});

const adminBlogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/blog',
  component: AdminBlogPage,
});

const adminCaseStudiesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/case-studies',
  component: AdminCaseStudiesPage,
});

const adminPressReleasesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/press-releases',
  component: AdminPressReleasesPage,
});

const adminAnnouncementsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/announcements',
  component: AdminAnnouncementsPage,
});

const adminTestimonialsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/testimonials',
  component: AdminTestimonialsPage,
});

const adminSiteContentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/site-content',
  component: AdminSiteContentPage,
});

// Create router
const routeTree = rootRoute.addChildren([
  indexRoute,
  careerRoute,
  companiesRoute,
  partnershipsRoute,
  aboutRoute,
  hallOfFameRoute,
  caseStudiesRoute,
  blogRoute,
  pressReleasesRoute,
  announcementsRoute,
  roiCalculatorRoute,
  bookDemoRoute,
  adminLoginRoute,
  adminDashboardRoute,
  adminBlogRoute,
  adminCaseStudiesRoute,
  adminPressReleasesRoute,
  adminAnnouncementsRoute,
  adminTestimonialsRoute,
  adminSiteContentRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
