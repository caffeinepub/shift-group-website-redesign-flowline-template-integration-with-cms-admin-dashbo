import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { 
  useIsCallerAdmin, 
  useGetAllCaseStudies, 
  useCreateCaseStudy, 
  useUpdateCaseStudy, 
  useDeleteCaseStudy,
  usePublishCaseStudy 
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
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Plus, Edit, Trash2, Eye, Loader2, Image as ImageIcon, Save, X, Briefcase } from 'lucide-react';
import { toast } from 'sonner';
import type { CaseStudy, SimpleImage } from '../../backend';

export default function AdminCaseStudiesPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: isAdmin } = useIsCallerAdmin();
  const { data: caseStudies = [], isLoading } = useGetAllCaseStudies();
  const createMutation = useCreateCaseStudy();
  const updateMutation = useUpdateCaseStudy();
  const deleteMutation = useDeleteCaseStudy();
  const publishMutation = usePublishCaseStudy();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCase, setEditingCase] = useState<CaseStudy | null>(null);
  const [formData, setFormData] = useState({
    companyName: '',
    title: '',
    summary: '',
    challenge: '',
    solution: '',
    results: '',
    metrics: [''],
    testimonial: '',
    logoUrl: '',
    imageUrl: '',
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
      let logo: SimpleImage | null = null;
      let image: SimpleImage | null = null;

      if (formData.logoUrl) {
        logo = {
          id: `case-logo-${Date.now()}`,
          url: formData.logoUrl,
          alt: `${formData.companyName} logo`,
        };
      }

      if (formData.imageUrl) {
        image = {
          id: `case-image-${Date.now()}`,
          url: formData.imageUrl,
          alt: formData.title,
        };
      }

      const caseData = {
        id: editingCase?.id || `case-${Date.now()}`,
        companyName: formData.companyName,
        title: formData.title,
        summary: formData.summary,
        challenge: formData.challenge,
        solution: formData.solution,
        results: formData.results,
        metrics: formData.metrics.filter(m => m.trim() !== ''),
        testimonial: formData.testimonial || null,
        logo: logo || editingCase?.logo || null,
        image: image || editingCase?.image || null,
        published: editingCase?.published || false,
      };

      if (editingCase) {
        await updateMutation.mutateAsync(caseData);
        toast.success('✓ Case study updated successfully', {
          description: 'Your changes have been saved.',
        });
      } else {
        await createMutation.mutateAsync(caseData);
        toast.success('✓ Case study created successfully', {
          description: 'Your new case study has been created as a draft.',
        });
      }

      setIsDialogOpen(false);
      resetForm();
    } catch (error: any) {
      toast.error('Failed to save case study', {
        description: error.message || 'Please try again.',
      });
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = (caseStudy: CaseStudy) => {
    setEditingCase(caseStudy);
    setFormData({
      companyName: caseStudy.companyName,
      title: caseStudy.title,
      summary: caseStudy.summary,
      challenge: caseStudy.challenge,
      solution: caseStudy.solution,
      results: caseStudy.results,
      metrics: caseStudy.metrics.length > 0 ? caseStudy.metrics : [''],
      testimonial: caseStudy.testimonial || '',
      logoUrl: caseStudy.logo?.url || '',
      imageUrl: caseStudy.image?.url || '',
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this case study? This action cannot be undone.')) {
      try {
        await deleteMutation.mutateAsync(id);
        toast.success('✓ Case study deleted', {
          description: 'The case study has been permanently removed.',
        });
      } catch (error: any) {
        toast.error('Failed to delete case study', {
          description: error.message || 'Please try again.',
        });
      }
    }
  };

  const handlePublish = async (id: string) => {
    try {
      await publishMutation.mutateAsync(id);
      toast.success('✓ Case study published', {
        description: 'The case study is now live on your website.',
      });
    } catch (error: any) {
      toast.error('Failed to publish case study', {
        description: error.message || 'Please try again.',
      });
    }
  };

  const resetForm = () => {
    setFormData({
      companyName: '',
      title: '',
      summary: '',
      challenge: '',
      solution: '',
      results: '',
      metrics: [''],
      testimonial: '',
      logoUrl: '',
      imageUrl: '',
    });
    setEditingCase(null);
  };

  const addMetric = () => {
    setFormData({ ...formData, metrics: [...formData.metrics, ''] });
  };

  const updateMetric = (index: number, value: string) => {
    const newMetrics = [...formData.metrics];
    newMetrics[index] = value;
    setFormData({ ...formData, metrics: newMetrics });
  };

  const removeMetric = (index: number) => {
    const newMetrics = formData.metrics.filter((_, i) => i !== index);
    setFormData({ ...formData, metrics: newMetrics.length > 0 ? newMetrics : [''] });
  };

  const handleDialogClose = (open: boolean) => {
    if (!open && !isSaving) {
      setIsDialogOpen(false);
      resetForm();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 dark:from-purple-950 dark:via-black dark:to-purple-900">
      <header className="bg-background/95 backdrop-blur-md border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" onClick={() => navigate({ to: '/admin/dashboard' })}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-black bg-clip-text text-transparent">
                  Case Studies Management
                </h1>
                <p className="text-sm text-muted-foreground">Manage client success stories</p>
              </div>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
              <DialogTrigger asChild>
                <Button onClick={resetForm} className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800">
                  <Plus className="mr-2 h-4 w-4" />
                  New Case Study
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden">
                <DialogHeader>
                  <DialogTitle className="text-2xl">
                    {editingCase ? 'Edit Case Study' : 'Create New Case Study'}
                  </DialogTitle>
                  <DialogDescription>
                    {editingCase ? 'Update the case study details and preview your changes' : 'Fill in the details for your new case study'}
                  </DialogDescription>
                </DialogHeader>
                <Tabs defaultValue="edit" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="edit">Edit</TabsTrigger>
                    <TabsTrigger value="preview">Live Preview</TabsTrigger>
                  </TabsList>
                  <TabsContent value="edit" className="mt-4">
                    <ScrollArea className="h-[65vh] pr-4">
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="companyName" className="text-base font-semibold">Company Name *</Label>
                            <Input
                              id="companyName"
                              value={formData.companyName}
                              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                              placeholder="e.g., Acme Corporation"
                              className="mt-1.5"
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="title" className="text-base font-semibold">Case Study Title *</Label>
                            <Input
                              id="title"
                              value={formData.title}
                              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                              placeholder="e.g., Transforming Sales Performance"
                              className="mt-1.5"
                              required
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="summary" className="text-base font-semibold">Summary *</Label>
                          <Textarea
                            id="summary"
                            value={formData.summary}
                            onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                            rows={3}
                            placeholder="Brief overview of the case study..."
                            className="mt-1.5"
                            required
                          />
                        </div>
                        <Separator />
                        <div>
                          <Label htmlFor="challenge" className="text-base font-semibold">Challenge *</Label>
                          <Textarea
                            id="challenge"
                            value={formData.challenge}
                            onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                            rows={4}
                            placeholder="Describe the client's challenge or problem..."
                            className="mt-1.5"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="solution" className="text-base font-semibold">Solution *</Label>
                          <Textarea
                            id="solution"
                            value={formData.solution}
                            onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                            rows={4}
                            placeholder="Explain how Shift Group solved the problem..."
                            className="mt-1.5"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="results" className="text-base font-semibold">Results *</Label>
                          <Textarea
                            id="results"
                            value={formData.results}
                            onChange={(e) => setFormData({ ...formData, results: e.target.value })}
                            rows={4}
                            placeholder="Describe the outcomes and impact..."
                            className="mt-1.5"
                            required
                          />
                        </div>
                        <div>
                          <Label className="text-base font-semibold">Key Metrics</Label>
                          <p className="text-xs text-muted-foreground mb-2">Add measurable results and statistics</p>
                          {formData.metrics.map((metric, index) => (
                            <div key={index} className="flex gap-2 mt-2">
                              <Input
                                value={metric}
                                onChange={(e) => updateMetric(index, e.target.value)}
                                placeholder="e.g., 50% increase in sales revenue"
                              />
                              <Button 
                                type="button" 
                                variant="outline" 
                                size="icon" 
                                onClick={() => removeMetric(index)}
                                disabled={formData.metrics.length === 1}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          ))}
                          <Button type="button" variant="outline" size="sm" onClick={addMetric} className="mt-2">
                            <Plus className="h-4 w-4 mr-1" />
                            Add Metric
                          </Button>
                        </div>
                        <div>
                          <Label htmlFor="testimonial" className="text-base font-semibold">Client Testimonial (Optional)</Label>
                          <Textarea
                            id="testimonial"
                            value={formData.testimonial}
                            onChange={(e) => setFormData({ ...formData, testimonial: e.target.value })}
                            rows={3}
                            placeholder="Add a quote from the client..."
                            className="mt-1.5"
                          />
                        </div>
                        <Separator />
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="logoUrl" className="text-base font-semibold flex items-center gap-2">
                              <ImageIcon className="h-4 w-4" />
                              Company Logo URL
                            </Label>
                            <Input
                              id="logoUrl"
                              value={formData.logoUrl}
                              onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                              placeholder="/assets/logo.png"
                              className="mt-1.5"
                            />
                            {formData.logoUrl && (
                              <div className="mt-2 p-2 border rounded bg-muted/30">
                                <img 
                                  src={formData.logoUrl} 
                                  alt="Logo preview" 
                                  className="h-16 object-contain"
                                  onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                  }}
                                />
                              </div>
                            )}
                          </div>
                          <div>
                            <Label htmlFor="imageUrl" className="text-base font-semibold flex items-center gap-2">
                              <ImageIcon className="h-4 w-4" />
                              Featured Image URL
                            </Label>
                            <Input
                              id="imageUrl"
                              value={formData.imageUrl}
                              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                              placeholder="/assets/case-study.png"
                              className="mt-1.5"
                            />
                            {formData.imageUrl && (
                              <div className="mt-2 p-2 border rounded bg-muted/30">
                                <img 
                                  src={formData.imageUrl} 
                                  alt="Image preview" 
                                  className="w-full h-24 object-cover rounded"
                                  onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                  }}
                                />
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex justify-end space-x-2 pt-4 border-t">
                          <Button type="button" variant="outline" onClick={() => handleDialogClose(false)} disabled={isSaving}>
                            <X className="mr-2 h-4 w-4" />
                            Cancel
                          </Button>
                          <Button type="submit" disabled={isSaving} className="bg-gradient-to-r from-purple-600 to-purple-700">
                            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            <Save className="mr-2 h-4 w-4" />
                            {editingCase ? 'Update Case Study' : 'Create Case Study'}
                          </Button>
                        </div>
                      </form>
                    </ScrollArea>
                  </TabsContent>
                  <TabsContent value="preview" className="mt-4">
                    <ScrollArea className="h-[65vh] pr-4">
                      <div className="space-y-6">
                        <div className="flex items-start gap-4">
                          {formData.logoUrl && (
                            <img 
                              src={formData.logoUrl} 
                              alt={formData.companyName} 
                              className="h-16 object-contain"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                          )}
                          <div>
                            <h2 className="text-2xl font-bold">{formData.title || 'Case Study Title'}</h2>
                            <p className="text-muted-foreground">{formData.companyName || 'Company Name'}</p>
                          </div>
                        </div>
                        {formData.imageUrl && (
                          <img 
                            src={formData.imageUrl} 
                            alt={formData.title} 
                            className="w-full h-64 object-cover rounded-lg"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        )}
                        <div>
                          <p className="text-muted-foreground">{formData.summary || 'Case study summary will appear here...'}</p>
                        </div>
                        <Separator />
                        <div>
                          <h3 className="text-xl font-bold mb-2">Challenge</h3>
                          <p className="whitespace-pre-wrap">{formData.challenge || 'Challenge description will appear here...'}</p>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">Solution</h3>
                          <p className="whitespace-pre-wrap">{formData.solution || 'Solution description will appear here...'}</p>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">Results</h3>
                          <p className="whitespace-pre-wrap">{formData.results || 'Results description will appear here...'}</p>
                        </div>
                        {formData.metrics.filter(m => m.trim()).length > 0 && (
                          <div>
                            <h3 className="text-xl font-bold mb-3">Key Metrics</h3>
                            <div className="grid grid-cols-2 gap-3">
                              {formData.metrics.filter(m => m.trim()).map((metric, idx) => (
                                <div key={idx} className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                                  <p className="font-semibold text-purple-900 dark:text-purple-100">{metric}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        {formData.testimonial && (
                          <div className="p-4 bg-muted rounded-lg border-l-4 border-purple-600">
                            <p className="italic">"{formData.testimonial}"</p>
                          </div>
                        )}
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
            <Loader2 className="h-8 w-8 animate-spin text-purple-600 mb-4" />
            <p className="text-muted-foreground">Loading case studies...</p>
          </div>
        ) : caseStudies.length === 0 ? (
          <Card className="border-2 border-dashed">
            <CardContent className="py-12 text-center">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No case studies yet</h3>
              <p className="text-muted-foreground mb-4">Create your first case study to showcase client success</p>
              <Button onClick={() => setIsDialogOpen(true)} className="bg-gradient-to-r from-purple-600 to-purple-700">
                <Plus className="mr-2 h-4 w-4" />
                Create First Case Study
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {caseStudies.map((caseStudy) => (
              <Card key={caseStudy.id} className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-purple-500/30">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <CardTitle className="text-xl truncate">{caseStudy.title}</CardTitle>
                        <Badge variant={caseStudy.published ? 'default' : 'secondary'} className="shrink-0">
                          {caseStudy.published ? '✓ Published' : 'Draft'}
                        </Badge>
                      </div>
                      <CardDescription>{caseStudy.companyName}</CardDescription>
                    </div>
                    <div className="flex items-center space-x-2 shrink-0">
                      {!caseStudy.published && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handlePublish(caseStudy.id)}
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
                      <Button size="sm" variant="outline" onClick={() => handleEdit(caseStudy)} className="hover:bg-purple-50 hover:text-purple-700 hover:border-purple-300">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(caseStudy.id)}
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
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{caseStudy.summary}</p>
                  {caseStudy.metrics.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {caseStudy.metrics.map((metric, idx) => (
                        <Badge key={idx} variant="outline" className="bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800">
                          {metric}
                        </Badge>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
