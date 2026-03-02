import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { 
  useIsCallerAdmin, 
  useGetAllPressReleases, 
  useCreatePressRelease, 
  useUpdatePressRelease, 
  useDeletePressRelease,
  usePublishPressRelease 
} from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Plus, Edit, Trash2, Eye, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { PressRelease, SimpleImage } from '../../backend';

export default function AdminPressReleasesPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: isAdmin } = useIsCallerAdmin();
  const { data: pressReleases = [], isLoading } = useGetAllPressReleases();
  const createMutation = useCreatePressRelease();
  const updateMutation = useUpdatePressRelease();
  const deleteMutation = useDeletePressRelease();
  const publishMutation = usePublishPressRelease();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRelease, setEditingRelease] = useState<PressRelease | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    imageUrl: '',
  });

  if (!identity || !isAdmin) {
    navigate({ to: '/admin' });
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      let image: SimpleImage | null = null;

      if (formData.imageUrl) {
        image = {
          id: `press-image-${Date.now()}`,
          url: formData.imageUrl,
          alt: formData.title,
        };
      }

      const releaseData = {
        id: editingRelease?.id || `press-${Date.now()}`,
        title: formData.title,
        content: formData.content,
        image: image || editingRelease?.image || null,
        date: BigInt(Date.now()),
        published: editingRelease?.published || false,
      };

      if (editingRelease) {
        await updateMutation.mutateAsync(releaseData);
        toast.success('Press release updated successfully');
      } else {
        await createMutation.mutateAsync(releaseData);
        toast.success('Press release created successfully');
      }

      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      toast.error('Failed to save press release');
      console.error(error);
    }
  };

  const handleEdit = (release: PressRelease) => {
    setEditingRelease(release);
    setFormData({
      title: release.title,
      content: release.content,
      imageUrl: release.image?.url || '',
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this press release?')) {
      try {
        await deleteMutation.mutateAsync(id);
        toast.success('Press release deleted');
      } catch (error) {
        toast.error('Failed to delete press release');
      }
    }
  };

  const handlePublish = async (id: string) => {
    try {
      await publishMutation.mutateAsync(id);
      toast.success('Press release published');
    } catch (error) {
      toast.error('Failed to publish press release');
    }
  };

  const resetForm = () => {
    setFormData({ title: '', content: '', imageUrl: '' });
    setEditingRelease(null);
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
              <h1 className="text-2xl font-bold">Press Releases Management</h1>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={resetForm}>
                  <Plus className="mr-2 h-4 w-4" />
                  New Press Release
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{editingRelease ? 'Edit Press Release' : 'Create New Press Release'}</DialogTitle>
                  <DialogDescription>
                    {editingRelease ? 'Update the press release details' : 'Fill in the details for your new press release'}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="content">Content</Label>
                    <Textarea
                      id="content"
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      rows={12}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="imageUrl">Featured Image URL</Label>
                    <Input
                      id="imageUrl"
                      value={formData.imageUrl}
                      onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                      placeholder="/assets/image.png"
                    />
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending}>
                      {(createMutation.isPending || updateMutation.isPending) && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      )}
                      {editingRelease ? 'Update' : 'Create'}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        ) : pressReleases.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No press releases yet. Create your first one!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {pressReleases.map((release) => (
              <Card key={release.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle>{release.title}</CardTitle>
                        <Badge variant={release.published ? 'default' : 'secondary'}>
                          {release.published ? 'Published' : 'Draft'}
                        </Badge>
                      </div>
                      <CardDescription>
                        {new Date(Number(release.date)).toLocaleDateString()}
                      </CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      {!release.published && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handlePublish(release.id)}
                          disabled={publishMutation.isPending}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Publish
                        </Button>
                      )}
                      <Button size="sm" variant="outline" onClick={() => handleEdit(release)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(release.id)}
                        disabled={deleteMutation.isPending}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-3">{release.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
