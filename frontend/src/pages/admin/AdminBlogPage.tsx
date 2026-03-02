import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { 
  useIsCallerAdmin, 
  useGetAllBlogPosts, 
  useCreateBlogPost, 
  useUpdateBlogPost, 
  useDeleteBlogPost,
  usePublishBlogPost 
} from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ArrowLeft, Plus, Edit, Trash2, Eye, Loader2, Upload, Image as ImageIcon, Save, X } from 'lucide-react';
import { toast } from 'sonner';
import type { BlogPost, SimpleImage } from '../../backend';

export default function AdminBlogPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: isAdmin } = useIsCallerAdmin();
  const { data: blogPosts = [], isLoading } = useGetAllBlogPosts();
  const createMutation = useCreateBlogPost();
  const updateMutation = useUpdateBlogPost();
  const deleteMutation = useDeleteBlogPost();
  const publishMutation = usePublishBlogPost();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    content: '',
    thumbnailUrl: '',
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!identity || !isAdmin) {
      navigate({ to: '/admin' });
    }
  }, [identity, isAdmin, navigate]);

  if (!identity || !isAdmin) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      let thumbnail: SimpleImage | null = null;

      if (formData.thumbnailUrl) {
        thumbnail = {
          id: `blog-thumb-${Date.now()}`,
          url: formData.thumbnailUrl,
          alt: formData.title,
        };
      }

      const postData = {
        id: editingPost?.id || `blog-${Date.now()}`,
        title: formData.title,
        author: formData.author,
        content: formData.content,
        thumbnail,
        date: BigInt(Date.now()),
        published: editingPost?.published || false,
      };

      if (editingPost) {
        await updateMutation.mutateAsync(postData);
        toast.success('✓ Blog post updated successfully', {
          description: 'Your changes have been saved.',
        });
      } else {
        await createMutation.mutateAsync(postData);
        toast.success('✓ Blog post created successfully', {
          description: 'Your new blog post has been created as a draft.',
        });
      }

      setIsDialogOpen(false);
      resetForm();
    } catch (error: any) {
      toast.error('Failed to save blog post', {
        description: error.message || 'Please try again.',
      });
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = (post: BlogPost) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      author: post.author,
      content: post.content,
      thumbnailUrl: post.thumbnail?.url || '',
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this blog post? This action cannot be undone.')) {
      try {
        await deleteMutation.mutateAsync(id);
        toast.success('✓ Blog post deleted', {
          description: 'The blog post has been permanently removed.',
        });
      } catch (error: any) {
        toast.error('Failed to delete blog post', {
          description: error.message || 'Please try again.',
        });
      }
    }
  };

  const handlePublish = async (id: string) => {
    try {
      await publishMutation.mutateAsync(id);
      toast.success('✓ Blog post published', {
        description: 'The blog post is now live on your website.',
      });
    } catch (error: any) {
      toast.error('Failed to publish blog post', {
        description: error.message || 'Please try again.',
      });
    }
  };

  const resetForm = () => {
    setFormData({ title: '', author: '', content: '', thumbnailUrl: '' });
    setEditingPost(null);
  };

  const handleDialogClose = (open: boolean) => {
    if (!open && !isSaving) {
      setIsDialogOpen(false);
      resetForm();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-blue-950 dark:via-black dark:to-blue-900">
      <header className="bg-background/95 backdrop-blur-md border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" onClick={() => navigate({ to: '/admin/dashboard' })}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">
                  Blog Management
                </h1>
                <p className="text-sm text-muted-foreground">Create and manage blog articles</p>
              </div>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
              <DialogTrigger asChild>
                <Button onClick={resetForm} className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
                  <Plus className="mr-2 h-4 w-4" />
                  New Blog Post
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden">
                <DialogHeader>
                  <DialogTitle className="text-2xl">
                    {editingPost ? 'Edit Blog Post' : 'Create New Blog Post'}
                  </DialogTitle>
                  <DialogDescription>
                    {editingPost ? 'Update the blog post details and preview your changes' : 'Fill in the details for your new blog post'}
                  </DialogDescription>
                </DialogHeader>
                <Tabs defaultValue="edit" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="edit">Edit</TabsTrigger>
                    <TabsTrigger value="preview">Live Preview</TabsTrigger>
                  </TabsList>
                  <TabsContent value="edit" className="mt-4">
                    <ScrollArea className="h-[60vh] pr-4">
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                          <Label htmlFor="title" className="text-base font-semibold">Title *</Label>
                          <Input
                            id="title"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            placeholder="Enter an engaging blog post title..."
                            className="mt-1.5"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="author" className="text-base font-semibold">Author *</Label>
                          <Input
                            id="author"
                            value={formData.author}
                            onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                            placeholder="Author name"
                            className="mt-1.5"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="content" className="text-base font-semibold">Content *</Label>
                          <Textarea
                            id="content"
                            value={formData.content}
                            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                            rows={12}
                            placeholder="Write your blog post content here..."
                            className="mt-1.5 font-mono text-sm"
                            required
                          />
                          <p className="text-xs text-muted-foreground mt-1">
                            {formData.content.length} characters
                          </p>
                        </div>
                        <div>
                          <Label htmlFor="thumbnailUrl" className="text-base font-semibold flex items-center gap-2">
                            <ImageIcon className="h-4 w-4" />
                            Thumbnail Image URL
                          </Label>
                          <Input
                            id="thumbnailUrl"
                            value={formData.thumbnailUrl}
                            onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
                            placeholder="https://example.com/image.jpg or /assets/image.png"
                            className="mt-1.5"
                          />
                          <p className="text-xs text-muted-foreground mt-1">
                            Enter a URL to an image (external or from /assets/). Recommended size: 1200x630px
                          </p>
                          {formData.thumbnailUrl && (
                            <div className="mt-3 p-2 border rounded-lg bg-muted/30">
                              <img 
                                src={formData.thumbnailUrl} 
                                alt="Thumbnail preview" 
                                className="w-full h-48 object-cover rounded"
                                onError={(e) => {
                                  e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23ddd" width="100" height="100"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EImage not found%3C/text%3E%3C/svg%3E';
                                }}
                              />
                            </div>
                          )}
                        </div>
                        <div className="flex justify-end space-x-2 pt-4 border-t">
                          <Button type="button" variant="outline" onClick={() => handleDialogClose(false)} disabled={isSaving}>
                            <X className="mr-2 h-4 w-4" />
                            Cancel
                          </Button>
                          <Button type="submit" disabled={isSaving} className="bg-gradient-to-r from-blue-600 to-blue-700">
                            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            <Save className="mr-2 h-4 w-4" />
                            {editingPost ? 'Update Post' : 'Create Post'}
                          </Button>
                        </div>
                      </form>
                    </ScrollArea>
                  </TabsContent>
                  <TabsContent value="preview" className="mt-4">
                    <ScrollArea className="h-[60vh] pr-4">
                      <div className="prose prose-blue max-w-none">
                        {formData.thumbnailUrl && (
                          <img 
                            src={formData.thumbnailUrl} 
                            alt={formData.title || 'Preview'} 
                            className="w-full h-64 object-cover rounded-lg mb-6"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        )}
                        <h1 className="text-3xl font-bold mb-2">{formData.title || 'Blog Post Title'}</h1>
                        <p className="text-sm text-muted-foreground mb-6">
                          By {formData.author || 'Author Name'} • {new Date().toLocaleDateString()}
                        </p>
                        <div className="whitespace-pre-wrap">
                          {formData.content || 'Your blog post content will appear here...'}
                        </div>
                      </div>
                    </ScrollArea>
                  </TabsContent>
                </Tabs>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
            <p className="text-muted-foreground">Loading blog posts...</p>
          </div>
        ) : blogPosts.length === 0 ? (
          <Card className="border-2 border-dashed">
            <CardContent className="py-12 text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <ImageIcon className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No blog posts yet</h3>
              <p className="text-muted-foreground mb-4">Create your first blog post to get started</p>
              <Button onClick={() => setIsDialogOpen(true)} className="bg-gradient-to-r from-blue-600 to-blue-700">
                <Plus className="mr-2 h-4 w-4" />
                Create First Post
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {blogPosts.map((post) => (
              <Card key={post.id} className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-blue-500/30">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <CardTitle className="text-xl truncate">{post.title}</CardTitle>
                        <Badge variant={post.published ? 'default' : 'secondary'} className="shrink-0">
                          {post.published ? '✓ Published' : 'Draft'}
                        </Badge>
                      </div>
                      <CardDescription>
                        By {post.author} • {new Date(Number(post.date)).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </CardDescription>
                    </div>
                    <div className="flex items-center space-x-2 shrink-0">
                      {!post.published && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handlePublish(post.id)}
                          disabled={publishMutation.isPending}
                          className="hover:bg-green-50 hover:text-green-700 hover:border-green-300"
                        >
                          {publishMutation.isPending ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <>
                              <Eye className="h-4 w-4 mr-1" />
                              Publish
                            </>
                          )}
                        </Button>
                      )}
                      <Button size="sm" variant="outline" onClick={() => handleEdit(post)} className="hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(post.id)}
                        disabled={deleteMutation.isPending}
                      >
                        {deleteMutation.isPending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {post.thumbnail && (
                    <img 
                      src={post.thumbnail.url} 
                      alt={post.thumbnail.alt} 
                      className="w-full h-48 object-cover rounded-lg mb-4"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  )}
                  <p className="text-sm text-muted-foreground line-clamp-3">{post.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
