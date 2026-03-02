import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PressRelease {
    id: string;
    title: string;
    content: string;
    date: bigint;
    published: boolean;
    image?: SimpleImage;
}
export interface CopyText {
    id: string;
    content: string;
    authorId?: Principal;
    lastUpdated?: bigint;
}
export interface BlogPost {
    id: string;
    title: string;
    content: string;
    thumbnail?: SimpleImage;
    date: bigint;
    published: boolean;
    author: string;
}
export interface SimpleImage {
    id: string;
    alt: string;
    url: string;
}
export interface ContentTemplate {
    id: string;
    created: bigint;
    content: string;
    lastUpdated: bigint;
    section: string;
    author: string;
}
export interface CaseStudy {
    id: string;
    title: string;
    metrics: Array<string>;
    challenge: string;
    logo?: SimpleImage;
    published: boolean;
    results: string;
    summary: string;
    solution: string;
    companyName: string;
    image?: SimpleImage;
    testimonial?: string;
}
export interface Announcement {
    id: string;
    title: string;
    content: string;
    date: bigint;
    published: boolean;
    image?: SimpleImage;
}
export interface UserProfile {
    profileImage?: SimpleImage;
    name: string;
    email: string;
}
export interface Testimonial {
    id: string;
    client: string;
    content: string;
    published: boolean;
    image?: SimpleImage;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createAnnouncement(id: string, title: string, content: string, image: SimpleImage | null, date: bigint): Promise<void>;
    createBlogPost(id: string, title: string, author: string, content: string, thumbnail: SimpleImage | null, date: bigint): Promise<void>;
    createCaseStudy(id: string, companyName: string, title: string, summary: string, challenge: string, solution: string, results: string, metrics: Array<string>, testimonial: string | null, logo: SimpleImage | null, image: SimpleImage | null): Promise<void>;
    createContentTemplate(id: string, section: string, content: string, author: string, created: bigint, lastUpdated: bigint): Promise<void>;
    createPressRelease(id: string, title: string, content: string, image: SimpleImage | null, date: bigint): Promise<void>;
    createTestimonial(id: string, client: string, content: string, image: SimpleImage | null): Promise<void>;
    deleteAnnouncement(id: string): Promise<void>;
    deleteBlogPost(id: string): Promise<void>;
    deleteCaseStudy(id: string): Promise<void>;
    deleteContentTemplate(id: string): Promise<void>;
    deletePressRelease(id: string): Promise<void>;
    deleteTestimonial(id: string): Promise<void>;
    getAllAnnouncements(): Promise<Array<Announcement>>;
    getAllBlogPosts(): Promise<Array<BlogPost>>;
    getAllCaseStudies(): Promise<Array<CaseStudy>>;
    getAllContentTemplates(): Promise<Array<ContentTemplate>>;
    getAllPressReleases(): Promise<Array<PressRelease>>;
    getAllPublishedAnnouncements(): Promise<Array<Announcement>>;
    getAllPublishedBlogPosts(): Promise<Array<BlogPost>>;
    getAllPublishedCaseStudies(): Promise<Array<CaseStudy>>;
    getAllPublishedPressReleases(): Promise<Array<PressRelease>>;
    getAllPublishedTestimonials(): Promise<Array<Testimonial>>;
    getAllSiteCopy(): Promise<Array<CopyText>>;
    getAllTestimonials(): Promise<Array<Testimonial>>;
    getAnnouncement(id: string): Promise<Announcement>;
    getBlogPost(id: string): Promise<BlogPost>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCaseStudy(id: string): Promise<CaseStudy>;
    getContentTemplate(id: string): Promise<ContentTemplate>;
    getPressRelease(id: string): Promise<PressRelease>;
    getSiteCopy(id: string): Promise<CopyText>;
    getTestimonial(id: string): Promise<Testimonial>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    publishAnnouncement(id: string): Promise<void>;
    publishBlogPost(id: string): Promise<void>;
    publishCaseStudy(id: string): Promise<void>;
    publishPressRelease(id: string): Promise<void>;
    publishTestimonial(id: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateAnnouncement(id: string, title: string, content: string, image: SimpleImage | null, date: bigint, published: boolean): Promise<void>;
    updateBlogPost(id: string, title: string, author: string, content: string, thumbnail: SimpleImage | null, date: bigint, published: boolean): Promise<void>;
    updateCaseStudy(id: string, companyName: string, title: string, summary: string, challenge: string, solution: string, results: string, metrics: Array<string>, testimonial: string | null, logo: SimpleImage | null, image: SimpleImage | null, published: boolean): Promise<void>;
    updateContentTemplate(id: string, section: string, content: string, author: string, lastUpdated: bigint): Promise<void>;
    updatePressRelease(id: string, title: string, content: string, image: SimpleImage | null, date: bigint, published: boolean): Promise<void>;
    updateSiteCopy(id: string, content: string, lastUpdated: bigint, authorId: Principal): Promise<void>;
    updateTestimonial(id: string, client: string, content: string, image: SimpleImage | null, published: boolean): Promise<void>;
}
