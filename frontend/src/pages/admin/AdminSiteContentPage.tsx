import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useIsCallerAdmin, useGetAllSiteCopy, useUpdateSiteCopy } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminSiteContentPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: isAdmin } = useIsCallerAdmin();
  const { data: siteCopy = [], isLoading } = useGetAllSiteCopy();
  const updateMutation = useUpdateSiteCopy();

  const [heroHeadline, setHeroHeadline] = useState('');
  const [heroSubheadline, setHeroSubheadline] = useState('');
  const [ctaPrimary, setCtaPrimary] = useState('');
  const [ctaSecondary, setCtaSecondary] = useState('');

  if (!identity || !isAdmin) {
    navigate({ to: '/admin' });
    return null;
  }

  const handleSave = async (id: string, content: string) => {
    try {
      await updateMutation.mutateAsync({
        id,
        content,
        lastUpdated: BigInt(Date.now()),
        authorId: identity.getPrincipal().toString(),
      });
      toast.success('Content updated successfully');
    } catch (error) {
      toast.error('Failed to update content');
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-background/95 backdrop-blur-md border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" onClick={() => navigate({ to: '/admin/dashboard' })}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <h1 className="text-2xl font-bold">Site Content Management</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        ) : (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Hero Section</CardTitle>
                <CardDescription>Update the main hero section content</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="heroHeadline">Hero Headline</Label>
                  <Input
                    id="heroHeadline"
                    value={heroHeadline}
                    onChange={(e) => setHeroHeadline(e.target.value)}
                    placeholder="The premier platform for building careers and high performing teams"
                  />
                  <Button
                    size="sm"
                    className="mt-2"
                    onClick={() => handleSave('hero-headline', heroHeadline)}
                    disabled={updateMutation.isPending || !heroHeadline}
                  >
                    <Save className="h-4 w-4 mr-1" />
                    Save Headline
                  </Button>
                </div>
                <div>
                  <Label htmlFor="heroSubheadline">Hero Subheadline</Label>
                  <Textarea
                    id="heroSubheadline"
                    value={heroSubheadline}
                    onChange={(e) => setHeroSubheadline(e.target.value)}
                    rows={3}
                    placeholder="Enter hero subheadline..."
                  />
                  <Button
                    size="sm"
                    className="mt-2"
                    onClick={() => handleSave('hero-subheadline', heroSubheadline)}
                    disabled={updateMutation.isPending || !heroSubheadline}
                  >
                    <Save className="h-4 w-4 mr-1" />
                    Save Subheadline
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Call-to-Action Buttons</CardTitle>
                <CardDescription>Update CTA button text across the site</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="ctaPrimary">Primary CTA Text</Label>
                  <Input
                    id="ctaPrimary"
                    value={ctaPrimary}
                    onChange={(e) => setCtaPrimary(e.target.value)}
                    placeholder="Find A Career"
                  />
                  <Button
                    size="sm"
                    className="mt-2"
                    onClick={() => handleSave('cta-primary', ctaPrimary)}
                    disabled={updateMutation.isPending || !ctaPrimary}
                  >
                    <Save className="h-4 w-4 mr-1" />
                    Save Primary CTA
                  </Button>
                </div>
                <div>
                  <Label htmlFor="ctaSecondary">Secondary CTA Text</Label>
                  <Input
                    id="ctaSecondary"
                    value={ctaSecondary}
                    onChange={(e) => setCtaSecondary(e.target.value)}
                    placeholder="Find Your Next Hire"
                  />
                  <Button
                    size="sm"
                    className="mt-2"
                    onClick={() => handleSave('cta-secondary', ctaSecondary)}
                    disabled={updateMutation.isPending || !ctaSecondary}
                  >
                    <Save className="h-4 w-4 mr-1" />
                    Save Secondary CTA
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Existing Site Copy</CardTitle>
                <CardDescription>View all saved site content</CardDescription>
              </CardHeader>
              <CardContent>
                {siteCopy.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No site copy saved yet.</p>
                ) : (
                  <div className="space-y-4">
                    {siteCopy.map((copy) => (
                      <div key={copy.id} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold">{copy.id}</h4>
                          {copy.lastUpdated && (
                            <span className="text-xs text-muted-foreground">
                              Updated: {new Date(Number(copy.lastUpdated)).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{copy.content}</p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
