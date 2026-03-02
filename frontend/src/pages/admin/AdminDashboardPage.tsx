import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { 
  useIsCallerAdmin, 
  useGetCallerUserProfile,
  useGetAllBlogPosts,
  useGetAllCaseStudies,
  useGetAllPressReleases,
  useGetAllTestimonials 
} from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  LayoutDashboard, 
  FileText, 
  Briefcase, 
  Newspaper, 
  Megaphone, 
  MessageSquare, 
  Settings,
  LogOut,
  Loader2,
  TrendingUp
} from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { identity, clear } = useInternetIdentity();
  const { data: isAdmin, isLoading: isCheckingAdmin } = useIsCallerAdmin();
  const { data: userProfile } = useGetCallerUserProfile();
  const { data: blogPosts = [] } = useGetAllBlogPosts();
  const { data: caseStudies = [] } = useGetAllCaseStudies();
  const { data: pressReleases = [] } = useGetAllPressReleases();
  const { data: testimonials = [] } = useGetAllTestimonials();

  const isAuthenticated = !!identity;

  useEffect(() => {
    if (!isAuthenticated || (isAdmin === false && !isCheckingAdmin)) {
      navigate({ to: '/admin' });
    }
  }, [isAuthenticated, isAdmin, isCheckingAdmin, navigate]);

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
    navigate({ to: '/admin' });
  };

  if (isCheckingAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-blue-950 dark:via-black dark:to-blue-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const sections = [
    {
      title: 'Blog Posts',
      description: 'Create and manage blog articles',
      icon: FileText,
      path: '/admin/blog',
      color: 'from-blue-600 to-blue-700',
      count: blogPosts.length,
    },
    {
      title: 'Case Studies',
      description: 'Manage client success stories',
      icon: Briefcase,
      path: '/admin/case-studies',
      color: 'from-purple-600 to-purple-700',
      count: caseStudies.length,
    },
    {
      title: 'Press Releases',
      description: 'Publish company news',
      icon: Newspaper,
      path: '/admin/press-releases',
      color: 'from-green-600 to-green-700',
      count: pressReleases.length,
    },
    {
      title: 'Announcements',
      description: 'Share important updates',
      icon: Megaphone,
      path: '/admin/announcements',
      color: 'from-orange-600 to-orange-700',
      count: 0,
    },
    {
      title: 'Testimonials',
      description: 'Manage client testimonials',
      icon: MessageSquare,
      path: '/admin/testimonials',
      color: 'from-pink-600 to-pink-700',
      count: testimonials.length,
    },
    {
      title: 'Site Content',
      description: 'Update global site content',
      icon: Settings,
      path: '/admin/site-content',
      color: 'from-gray-600 to-gray-700',
      count: null,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-blue-950 dark:via-black dark:to-blue-900">
      {/* Header */}
      <header className="bg-background/95 backdrop-blur-md border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-lg">
                <LayoutDashboard className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  Admin Dashboard
                </h1>
                <p className="text-sm text-muted-foreground">
                  Welcome back, {userProfile?.name || 'Admin'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => navigate({ to: '/' })} className="hover:bg-blue-50 hover:border-blue-300">
                <TrendingUp className="mr-2 h-4 w-4" />
                View Website
              </Button>
              <Button variant="destructive" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Content Management System</h2>
          <p className="text-muted-foreground">
            Manage all aspects of your website content from this visual CMS dashboard
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="border-2 hover:border-blue-500/30 transition-colors">
            <CardHeader className="pb-3">
              <CardDescription className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Total Blog Posts
              </CardDescription>
              <CardTitle className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                {blogPosts.length}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card className="border-2 hover:border-purple-500/30 transition-colors">
            <CardHeader className="pb-3">
              <CardDescription className="flex items-center gap-2">
                <Briefcase className="h-4 w-4" />
                Case Studies
              </CardDescription>
              <CardTitle className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                {caseStudies.length}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card className="border-2 hover:border-green-500/30 transition-colors">
            <CardHeader className="pb-3">
              <CardDescription className="flex items-center gap-2">
                <Newspaper className="h-4 w-4" />
                Press Releases
              </CardDescription>
              <CardTitle className="text-4xl font-bold bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
                {pressReleases.length}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card className="border-2 hover:border-pink-500/30 transition-colors">
            <CardHeader className="pb-3">
              <CardDescription className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Testimonials
              </CardDescription>
              <CardTitle className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-pink-800 bg-clip-text text-transparent">
                {testimonials.length}
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Content Management Sections */}
        <div>
          <h3 className="text-2xl font-bold mb-6">Content Sections</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <Card
                  key={section.path}
                  className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-blue-500/50 hover:scale-[1.02]"
                  onClick={() => navigate({ to: section.path })}
                >
                  <CardHeader>
                    <div className={`w-14 h-14 bg-gradient-to-br ${section.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">{section.title}</CardTitle>
                      {section.count !== null && (
                        <Badge variant="secondary" className="text-lg px-3 py-1">
                          {section.count}
                        </Badge>
                      )}
                    </div>
                    <CardDescription>{section.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full group-hover:bg-blue-50 dark:group-hover:bg-blue-950/30 group-hover:text-blue-700">
                      Manage →
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
