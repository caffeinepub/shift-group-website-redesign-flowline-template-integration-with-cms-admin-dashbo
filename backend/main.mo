import Text "mo:core/Text";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();

  include MixinAuthorization(accessControlState);
  include MixinStorage();

  public type SimpleImage = {
    id : Text;
    url : Text;
    alt : Text;
  };

  public type CopyText = {
    id : Text;
    content : Text;
    lastUpdated : ?Int;
    authorId : ?Principal;
  };

  public type UserProfile = {
    name : Text;
    email : Text;
    profileImage : ?SimpleImage;
  };

  public type BlogPost = {
    id : Text;
    title : Text;
    author : Text;
    content : Text;
    thumbnail : ?SimpleImage;
    date : Int;
    published : Bool;
  };

  public type CaseStudy = {
    id : Text;
    companyName : Text;
    title : Text;
    summary : Text;
    challenge : Text;
    solution : Text;
    results : Text;
    metrics : [Text];
    testimonial : ?Text;
    logo : ?SimpleImage;
    image : ?SimpleImage;
    published : Bool;
  };

  public type PressRelease = {
    id : Text;
    title : Text;
    content : Text;
    image : ?SimpleImage;
    date : Int;
    published : Bool;
  };

  public type Announcement = {
    id : Text;
    title : Text;
    content : Text;
    image : ?SimpleImage;
    date : Int;
    published : Bool;
  };

  public type Testimonial = {
    id : Text;
    client : Text;
    content : Text;
    image : ?SimpleImage;
    published : Bool;
  };

  public type ContentTemplate = {
    id : Text;
    section : Text;
    content : Text;
    author : Text;
    created : Int;
    lastUpdated : Int;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let blogPosts = Map.empty<Text, BlogPost>();
  let caseStudies = Map.empty<Text, CaseStudy>();
  let pressReleases = Map.empty<Text, PressRelease>();
  let announcements = Map.empty<Text, Announcement>();
  let testimonials = Map.empty<Text, Testimonial>();
  let siteCopy = Map.empty<Text, CopyText>();
  let templates = Map.empty<Text, ContentTemplate>();

  // User Profile Management (required by frontend)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Blog Post Management - Admin Only
  public shared ({ caller }) func createBlogPost(
    id : Text,
    title : Text,
    author : Text,
    content : Text,
    thumbnail : ?SimpleImage,
    date : Int,
  ) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create blog posts");
    };
    let blogPost : BlogPost = {
      id;
      title;
      author;
      content;
      thumbnail;
      date;
      published = false;
    };
    blogPosts.add(id, blogPost);
  };

  public query ({ caller }) func getBlogPost(id : Text) : async BlogPost {
    switch (blogPosts.get(id)) {
      case (null) { Runtime.trap("Blog post not found!") };
      case (?post) {
        // Allow public access to published posts, admin-only for unpublished
        if (not post.published and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only admins can view unpublished blog posts");
        };
        post;
      };
    };
  };

  public query ({ caller }) func getAllBlogPosts() : async [BlogPost] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all blog posts");
    };
    blogPosts.toArray().map(func((_, post)) { post });
  };

  public shared ({ caller }) func updateBlogPost(
    id : Text,
    title : Text,
    author : Text,
    content : Text,
    thumbnail : ?SimpleImage,
    date : Int,
    published : Bool,
  ) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update blog posts");
    };
    switch (blogPosts.get(id)) {
      case (null) { Runtime.trap("Blog post not found!") };
      case (?_) {
        let updatedBlogPost : BlogPost = {
          id;
          title;
          author;
          content;
          thumbnail;
          date;
          published;
        };
        blogPosts.add(id, updatedBlogPost);
      };
    };
  };

  public shared ({ caller }) func deleteBlogPost(id : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete blog posts");
    };
    if (not blogPosts.containsKey(id)) {
      Runtime.trap("Blog post not found!");
    };
    blogPosts.remove(id);
  };

  public shared ({ caller }) func publishBlogPost(id : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can publish blog posts");
    };
    switch (blogPosts.get(id)) {
      case (null) { Runtime.trap("Blog post not found!") };
      case (?post) {
        let publishedPost : BlogPost = {
          id = post.id;
          title = post.title;
          author = post.author;
          content = post.content;
          thumbnail = post.thumbnail;
          date = post.date;
          published = true;
        };
        blogPosts.add(id, publishedPost);
      };
    };
  };

  // Case Study Management - Admin Only
  public shared ({ caller }) func createCaseStudy(
    id : Text,
    companyName : Text,
    title : Text,
    summary : Text,
    challenge : Text,
    solution : Text,
    results : Text,
    metrics : [Text],
    testimonial : ?Text,
    logo : ?SimpleImage,
    image : ?SimpleImage,
  ) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create case studies");
    };
    let caseStudy : CaseStudy = {
      id;
      companyName;
      title;
      summary;
      challenge;
      solution;
      results;
      metrics;
      testimonial;
      logo;
      image;
      published = false;
    };
    caseStudies.add(id, caseStudy);
  };

  public query ({ caller }) func getCaseStudy(id : Text) : async CaseStudy {
    switch (caseStudies.get(id)) {
      case (null) { Runtime.trap("Case study not found!") };
      case (?caseStudy) {
        // Allow public access to published case studies, admin-only for unpublished
        if (not caseStudy.published and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only admins can view unpublished case studies");
        };
        caseStudy;
      };
    };
  };

  public query ({ caller }) func getAllCaseStudies() : async [CaseStudy] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all case studies");
    };
    caseStudies.toArray().map(func((_, cs)) { cs });
  };

  public shared ({ caller }) func updateCaseStudy(
    id : Text,
    companyName : Text,
    title : Text,
    summary : Text,
    challenge : Text,
    solution : Text,
    results : Text,
    metrics : [Text],
    testimonial : ?Text,
    logo : ?SimpleImage,
    image : ?SimpleImage,
    published : Bool,
  ) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update case studies");
    };
    switch (caseStudies.get(id)) {
      case (null) { Runtime.trap("Case study not found!") };
      case (?_) {
        let updatedCaseStudy : CaseStudy = {
          id;
          companyName;
          title;
          summary;
          challenge;
          solution;
          results;
          metrics;
          testimonial;
          logo;
          image;
          published;
        };
        caseStudies.add(id, updatedCaseStudy);
      };
    };
  };

  public shared ({ caller }) func deleteCaseStudy(id : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete case studies");
    };
    if (not caseStudies.containsKey(id)) {
      Runtime.trap("Case study not found!");
    };
    caseStudies.remove(id);
  };

  public shared ({ caller }) func publishCaseStudy(id : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can publish case studies");
    };
    switch (caseStudies.get(id)) {
      case (null) { Runtime.trap("Case study not found!") };
      case (?cs) {
        let publishedCaseStudy : CaseStudy = {
          id = cs.id;
          companyName = cs.companyName;
          title = cs.title;
          summary = cs.summary;
          challenge = cs.challenge;
          solution = cs.solution;
          results = cs.results;
          metrics = cs.metrics;
          testimonial = cs.testimonial;
          logo = cs.logo;
          image = cs.image;
          published = true;
        };
        caseStudies.add(id, publishedCaseStudy);
      };
    };
  };

  // Press Release Management - Admin Only
  public shared ({ caller }) func createPressRelease(
    id : Text,
    title : Text,
    content : Text,
    image : ?SimpleImage,
    date : Int,
  ) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create press releases");
    };
    let pressRelease : PressRelease = {
      id;
      title;
      content;
      image;
      date;
      published = false;
    };
    pressReleases.add(id, pressRelease);
  };

  public query ({ caller }) func getPressRelease(id : Text) : async PressRelease {
    switch (pressReleases.get(id)) {
      case (null) { Runtime.trap("Press release not found!") };
      case (?release) {
        // Allow public access to published press releases, admin-only for unpublished
        if (not release.published and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only admins can view unpublished press releases");
        };
        release;
      };
    };
  };

  public query ({ caller }) func getAllPressReleases() : async [PressRelease] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all press releases");
    };
    pressReleases.toArray().map(func((_, r)) { r });
  };

  public shared ({ caller }) func updatePressRelease(
    id : Text,
    title : Text,
    content : Text,
    image : ?SimpleImage,
    date : Int,
    published : Bool,
  ) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update press releases");
    };
    switch (pressReleases.get(id)) {
      case (null) { Runtime.trap("Press release not found!") };
      case (?_) {
        let updatedPressRelease : PressRelease = {
          id;
          title;
          content;
          image;
          date;
          published;
        };
        pressReleases.add(id, updatedPressRelease);
      };
    };
  };

  public shared ({ caller }) func deletePressRelease(id : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete press releases");
    };
    if (not pressReleases.containsKey(id)) {
      Runtime.trap("Press release not found!");
    };
    pressReleases.remove(id);
  };

  public shared ({ caller }) func publishPressRelease(id : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can publish press releases");
    };
    switch (pressReleases.get(id)) {
      case (null) { Runtime.trap("Press release not found!") };
      case (?r) {
        let publishedRelease : PressRelease = {
          id = r.id;
          title = r.title;
          content = r.content;
          image = r.image;
          date = r.date;
          published = true;
        };
        pressReleases.add(id, publishedRelease);
      };
    };
  };

  // Announcement Management - Admin Only
  public shared ({ caller }) func createAnnouncement(
    id : Text,
    title : Text,
    content : Text,
    image : ?SimpleImage,
    date : Int,
  ) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create announcements");
    };
    let announcement : Announcement = {
      id;
      title;
      content;
      image;
      date;
      published = false;
    };
    announcements.add(id, announcement);
  };

  public query ({ caller }) func getAnnouncement(id : Text) : async Announcement {
    switch (announcements.get(id)) {
      case (null) { Runtime.trap("Announcement not found!") };
      case (?a) {
        // Allow public access to published announcements, admin-only for unpublished
        if (not a.published and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only admins can view unpublished announcements");
        };
        a;
      };
    };
  };

  public query ({ caller }) func getAllAnnouncements() : async [Announcement] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all announcements");
    };
    announcements.toArray().map(func((_, a)) { a });
  };

  public shared ({ caller }) func updateAnnouncement(
    id : Text,
    title : Text,
    content : Text,
    image : ?SimpleImage,
    date : Int,
    published : Bool,
  ) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update announcements");
    };
    switch (announcements.get(id)) {
      case (null) { Runtime.trap("Announcement not found!") };
      case (?_) {
        let updatedAnnouncement : Announcement = {
          id;
          title;
          content;
          image;
          date;
          published;
        };
        announcements.add(id, updatedAnnouncement);
      };
    };
  };

  public shared ({ caller }) func deleteAnnouncement(id : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete announcements");
    };
    if (not announcements.containsKey(id)) {
      Runtime.trap("Announcement not found!");
    };
    announcements.remove(id);
  };

  public shared ({ caller }) func publishAnnouncement(id : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can publish announcements");
    };
    switch (announcements.get(id)) {
      case (null) { Runtime.trap("Announcement not found!") };
      case (?a) {
        let publishedAnnouncement : Announcement = {
          id = a.id;
          title = a.title;
          content = a.content;
          image = a.image;
          date = a.date;
          published = true;
        };
        announcements.add(id, publishedAnnouncement);
      };
    };
  };

  // Testimonial Management - Admin Only
  public shared ({ caller }) func createTestimonial(
    id : Text,
    client : Text,
    content : Text,
    image : ?SimpleImage,
  ) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create testimonials");
    };
    let testimonial : Testimonial = {
      id;
      client;
      content;
      image;
      published = false;
    };
    testimonials.add(id, testimonial);
  };

  public query ({ caller }) func getTestimonial(id : Text) : async Testimonial {
    switch (testimonials.get(id)) {
      case (null) { Runtime.trap("Testimonial not found!") };
      case (?t) {
        // Allow public access to published testimonials, admin-only for unpublished
        if (not t.published and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only admins can view unpublished testimonials");
        };
        t;
      };
    };
  };

  public query ({ caller }) func getAllTestimonials() : async [Testimonial] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all testimonials");
    };
    testimonials.toArray().map(func((_, t)) { t });
  };

  public shared ({ caller }) func updateTestimonial(
    id : Text,
    client : Text,
    content : Text,
    image : ?SimpleImage,
    published : Bool,
  ) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update testimonials");
    };
    switch (testimonials.get(id)) {
      case (null) { Runtime.trap("Testimonial not found!") };
      case (?_) {
        let updatedTestimonial : Testimonial = {
          id;
          client;
          content;
          image;
          published;
        };
        testimonials.add(id, updatedTestimonial);
      };
    };
  };

  public shared ({ caller }) func deleteTestimonial(id : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete testimonials");
    };
    if (not testimonials.containsKey(id)) {
      Runtime.trap("Testimonial not found!");
    };
    testimonials.remove(id);
  };

  public shared ({ caller }) func publishTestimonial(id : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can publish testimonials");
    };
    switch (testimonials.get(id)) {
      case (null) { Runtime.trap("Testimonial not found!") };
      case (?t) {
        let publishedTestimonial : Testimonial = {
          id = t.id;
          client = t.client;
          content = t.content;
          image = t.image;
          published = true;
        };
        testimonials.add(id, publishedTestimonial);
      };
    };
  };

  // Site Copy Management - Admin Only
  public shared ({ caller }) func updateSiteCopy(
    id : Text,
    content : Text,
    lastUpdated : Int,
    authorId : Principal,
  ) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update site copy");
    };
    let copy : CopyText = {
      id;
      content;
      lastUpdated = ?lastUpdated;
      authorId = ?authorId;
    };
    siteCopy.add(id, copy);
  };

  public query ({ caller }) func getSiteCopy(id : Text) : async CopyText {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view site copy");
    };
    switch (siteCopy.get(id)) {
      case (null) { Runtime.trap("Copy not found!") };
      case (?c) { c };
    };
  };

  public query ({ caller }) func getAllSiteCopy() : async [CopyText] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all site copy");
    };
    siteCopy.toArray().map(func((_, c)) { c });
  };

  // Content Template Management - Admin Only
  public shared ({ caller }) func createContentTemplate(
    id : Text,
    section : Text,
    content : Text,
    author : Text,
    created : Int,
    lastUpdated : Int,
  ) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create content templates");
    };
    let template : ContentTemplate = {
      id;
      section;
      content;
      author;
      created;
      lastUpdated;
    };
    templates.add(id, template);
  };

  public query ({ caller }) func getContentTemplate(id : Text) : async ContentTemplate {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view content templates");
    };
    switch (templates.get(id)) {
      case (null) { Runtime.trap("Template not found!") };
      case (?t) { t };
    };
  };

  public query ({ caller }) func getAllContentTemplates() : async [ContentTemplate] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all content templates");
    };
    templates.toArray().map(func((_, t)) { t });
  };

  public shared ({ caller }) func updateContentTemplate(
    id : Text,
    section : Text,
    content : Text,
    author : Text,
    lastUpdated : Int,
  ) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update content templates");
    };
    switch (templates.get(id)) {
      case (null) { Runtime.trap("Template not found!") };
      case (?_) {
        let template : ContentTemplate = {
          id;
          section;
          content;
          author;
          created = lastUpdated;
          lastUpdated;
        };
        templates.add(id, template);
      };
    };
  };

  public shared ({ caller }) func deleteContentTemplate(id : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete content templates");
    };
    if (not templates.containsKey(id)) {
      Runtime.trap("Template not found!");
    };
    templates.remove(id);
  };

  // Public Query Functions - No Authentication Required (Published Content Only)
  public query func getAllPublishedBlogPosts() : async [BlogPost] {
    blogPosts.values().toArray().filter(func(p) { p.published });
  };

  public query func getAllPublishedCaseStudies() : async [CaseStudy] {
    caseStudies.values().toArray().filter(func(cs) { cs.published });
  };

  public query func getAllPublishedPressReleases() : async [PressRelease] {
    pressReleases.values().toArray().filter(func(r) { r.published });
  };

  public query func getAllPublishedAnnouncements() : async [Announcement] {
    announcements.values().toArray().filter(func(a) { a.published });
  };

  public query func getAllPublishedTestimonials() : async [Testimonial] {
    testimonials.values().toArray().filter(func(t) { t.published });
  };
};
