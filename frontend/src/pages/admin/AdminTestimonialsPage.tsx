import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { 
  useIsCallerAdmin, 
  useGetAllTestimonials, 
  useCreateTestimonial, 
  useUpdateTestimonial, 
  useDeleteTestimonial,
  usePublishTestimonial 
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
import type { Testimonial, SimpleImage } from '../../backend';

export default function AdminTestimonialsPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: isAdmin } = useIsCallerAdmin();
  const { data: testimonials = [], isLoading } = useGetAllTestimonials();
  const createMutation = useCreateTestimonial();
  const updateMutation = useUpdateTestimonial();
  const deleteMutation = useDeleteTestimonial();
  const publishMutation = usePublishTestimonial();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [formData, setFormData] = useState({
    client: '',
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
          id: `testimonial-image-${Date.now()}`,
          url: formData.imageUrl,
          alt: formData.client,
        };
      }

      const testimonialData = {
        id: editingTestimonial?.id || `testimonial-${Date.now()}`,
        client: formData.client,
        content: formData.content,
        image: image || editingTestimonial?.image || null,
        published: editingTestimonial?.published || false,
      };

      if (editingTestimonial) {
        await updateMutation.mutateAsync(testimonialData);
        toast.success('Testimonial updated successfully');
      } else {
        await createMutation.mutateAsync(testimonialData);
        toast.success('Testimonial created successfully');
      }

      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      toast.error('Failed to save testimonial');
      console.error(error);
    }
  };

  const handleEdit = (testimonial: Testimonial) => {
    setEditingTestimonial(testimonial);
    setFormData({
      client: testimonial.client,
      content: testimonial.content,
      imageUrl: testimonial.image?.url || '',
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this testimonial?')) {
      try {
        await deleteMutation.mutateAsync(id);
        toast.success('Testimonial deleted');
      } catch (error) {
        toast.error('Failed to delete testimonial');
      }
    }
  };

  const handlePublish = async (id: string) => {
    try {
      await publishMutation.mutateAsync(id);
      toast.success('Testimonial published');
    } catch (error) {
      toast.error('Failed to publish testimonial');
    }
  };

  const resetForm = () => {
    setFormData({ client: '', content: '', imageUrl: '' });
    setEditingTestimonial(null);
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
              <h1 className="text-2xl font-bold">Testimonials Management</h1>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={resetForm}>
                  <Plus className="mr-2 h-4 w-4" />
                  New Testimonial
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{editingTestimonial ? 'Edit Testimonial' : 'Create New Testimonial'}</DialogTitle>
                  <DialogDescription>
                    {editingTestimonial ? 'Update the testimonial details' : 'Fill in the details for your new testimonial'}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="client">Client Name</Label>
                    <Input
                      id="client"
                      value={formData.client}
                      onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                      placeholder="e.g., John Doe, CEO at Company"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="content">Testimonial Content</Label>
                    <Textarea
                      id="content"
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      rows={6}
                      placeholder="Enter the client's testimonial..."
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="imageUrl">Client Photo or Logo URL (Optional)</Label>
                    <Input
                      id="imageUrl"
                      value={formData.imageUrl}
                      onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                      placeholder="/assets/client-photo.png"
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
                      {editingTestimonial ? 'Update' : 'Create'}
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
        ) : testimonials.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No testimonials yet. Create your first one!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle>{testimonial.client}</CardTitle>
                        <Badge variant={testimonial.published ? 'default' : 'secondary'}>
                          {testimonial.published ? 'Published' : 'Draft'}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {!testimonial.published && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handlePublish(testimonial.id)}
                          disabled={publishMutation.isPending}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Publish
                        </Button>
                      )}
                      <Button size="sm" variant="outline" onClick={() => handleEdit(testimonial)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(testimonial.id)}
                        disabled={deleteMutation.isPending}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground italic">"{testimonial.content}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
