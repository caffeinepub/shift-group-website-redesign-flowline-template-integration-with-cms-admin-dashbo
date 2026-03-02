import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { 
  CaseStudy, 
  BlogPost, 
  PressRelease, 
  Announcement, 
  Testimonial, 
  CopyText,
  UserProfile,
  SimpleImage 
} from '../backend';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Admin Check
export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

// Blog Post Queries
export function useGetAllBlogPosts() {
  const { actor, isFetching } = useActor();

  return useQuery<BlogPost[]>({
    queryKey: ['blogPosts'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBlogPosts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPublishedBlogPosts() {
  const { actor, isFetching } = useActor();

  return useQuery<BlogPost[]>({
    queryKey: ['publishedBlogPosts'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPublishedBlogPosts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateBlogPost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { id: string; title: string; author: string; content: string; thumbnail: SimpleImage | null; date: bigint }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.createBlogPost(data.id, data.title, data.author, data.content, data.thumbnail, data.date);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogPosts'] });
    },
  });
}

export function useUpdateBlogPost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { id: string; title: string; author: string; content: string; thumbnail: SimpleImage | null; date: bigint; published: boolean }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updateBlogPost(data.id, data.title, data.author, data.content, data.thumbnail, data.date, data.published);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogPosts'] });
      queryClient.invalidateQueries({ queryKey: ['publishedBlogPosts'] });
    },
  });
}

export function useDeleteBlogPost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.deleteBlogPost(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogPosts'] });
    },
  });
}

export function usePublishBlogPost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.publishBlogPost(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogPosts'] });
      queryClient.invalidateQueries({ queryKey: ['publishedBlogPosts'] });
    },
  });
}

// Case Study Queries
export function useGetAllCaseStudies() {
  const { actor, isFetching } = useActor();

  return useQuery<CaseStudy[]>({
    queryKey: ['caseStudies'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCaseStudies();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPublishedCaseStudies() {
  const { actor, isFetching } = useActor();

  return useQuery<CaseStudy[]>({
    queryKey: ['publishedCaseStudies'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPublishedCaseStudies();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateCaseStudy() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      id: string;
      companyName: string;
      title: string;
      summary: string;
      challenge: string;
      solution: string;
      results: string;
      metrics: string[];
      testimonial: string | null;
      logo: SimpleImage | null;
      image: SimpleImage | null;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.createCaseStudy(
        data.id,
        data.companyName,
        data.title,
        data.summary,
        data.challenge,
        data.solution,
        data.results,
        data.metrics,
        data.testimonial,
        data.logo,
        data.image
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['caseStudies'] });
    },
  });
}

export function useUpdateCaseStudy() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      id: string;
      companyName: string;
      title: string;
      summary: string;
      challenge: string;
      solution: string;
      results: string;
      metrics: string[];
      testimonial: string | null;
      logo: SimpleImage | null;
      image: SimpleImage | null;
      published: boolean;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updateCaseStudy(
        data.id,
        data.companyName,
        data.title,
        data.summary,
        data.challenge,
        data.solution,
        data.results,
        data.metrics,
        data.testimonial,
        data.logo,
        data.image,
        data.published
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['caseStudies'] });
      queryClient.invalidateQueries({ queryKey: ['publishedCaseStudies'] });
    },
  });
}

export function useDeleteCaseStudy() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.deleteCaseStudy(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['caseStudies'] });
    },
  });
}

export function usePublishCaseStudy() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.publishCaseStudy(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['caseStudies'] });
      queryClient.invalidateQueries({ queryKey: ['publishedCaseStudies'] });
    },
  });
}

// Press Release Queries
export function useGetAllPressReleases() {
  const { actor, isFetching } = useActor();

  return useQuery<PressRelease[]>({
    queryKey: ['pressReleases'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPressReleases();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPublishedPressReleases() {
  const { actor, isFetching } = useActor();

  return useQuery<PressRelease[]>({
    queryKey: ['publishedPressReleases'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPublishedPressReleases();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreatePressRelease() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { id: string; title: string; content: string; image: SimpleImage | null; date: bigint }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.createPressRelease(data.id, data.title, data.content, data.image, data.date);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pressReleases'] });
    },
  });
}

export function useUpdatePressRelease() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { id: string; title: string; content: string; image: SimpleImage | null; date: bigint; published: boolean }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updatePressRelease(data.id, data.title, data.content, data.image, data.date, data.published);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pressReleases'] });
      queryClient.invalidateQueries({ queryKey: ['publishedPressReleases'] });
    },
  });
}

export function useDeletePressRelease() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.deletePressRelease(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pressReleases'] });
    },
  });
}

export function usePublishPressRelease() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.publishPressRelease(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pressReleases'] });
      queryClient.invalidateQueries({ queryKey: ['publishedPressReleases'] });
    },
  });
}

// Announcement Queries
export function useGetAllAnnouncements() {
  const { actor, isFetching } = useActor();

  return useQuery<Announcement[]>({
    queryKey: ['announcements'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllAnnouncements();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPublishedAnnouncements() {
  const { actor, isFetching } = useActor();

  return useQuery<Announcement[]>({
    queryKey: ['publishedAnnouncements'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPublishedAnnouncements();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateAnnouncement() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { id: string; title: string; content: string; image: SimpleImage | null; date: bigint }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.createAnnouncement(data.id, data.title, data.content, data.image, data.date);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['announcements'] });
    },
  });
}

export function useUpdateAnnouncement() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { id: string; title: string; content: string; image: SimpleImage | null; date: bigint; published: boolean }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updateAnnouncement(data.id, data.title, data.content, data.image, data.date, data.published);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['announcements'] });
      queryClient.invalidateQueries({ queryKey: ['publishedAnnouncements'] });
    },
  });
}

export function useDeleteAnnouncement() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.deleteAnnouncement(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['announcements'] });
    },
  });
}

export function usePublishAnnouncement() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.publishAnnouncement(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['announcements'] });
      queryClient.invalidateQueries({ queryKey: ['publishedAnnouncements'] });
    },
  });
}

// Testimonial Queries
export function useGetAllTestimonials() {
  const { actor, isFetching } = useActor();

  return useQuery<Testimonial[]>({
    queryKey: ['testimonials'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTestimonials();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPublishedTestimonials() {
  const { actor, isFetching } = useActor();

  return useQuery<Testimonial[]>({
    queryKey: ['publishedTestimonials'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPublishedTestimonials();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateTestimonial() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { id: string; client: string; content: string; image: SimpleImage | null }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.createTestimonial(data.id, data.client, data.content, data.image);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
    },
  });
}

export function useUpdateTestimonial() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { id: string; client: string; content: string; image: SimpleImage | null; published: boolean }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updateTestimonial(data.id, data.client, data.content, data.image, data.published);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
      queryClient.invalidateQueries({ queryKey: ['publishedTestimonials'] });
    },
  });
}

export function useDeleteTestimonial() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.deleteTestimonial(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
    },
  });
}

export function usePublishTestimonial() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.publishTestimonial(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
      queryClient.invalidateQueries({ queryKey: ['publishedTestimonials'] });
    },
  });
}

// Site Copy Queries
export function useGetAllSiteCopy() {
  const { actor, isFetching } = useActor();

  return useQuery<CopyText[]>({
    queryKey: ['siteCopy'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllSiteCopy();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateSiteCopy() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { id: string; content: string; lastUpdated: bigint; authorId: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      const principal = { toText: () => data.authorId } as any;
      await actor.updateSiteCopy(data.id, data.content, data.lastUpdated, principal);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['siteCopy'] });
    },
  });
}
