export interface Resource {
  slug: string;
  title: string;
  description: string;
  author: string;
  reviewedOn: string;
  sections: { heading: string; body: string }[];
  sources: { label: string; url: string }[];
  relatedDesignIds: string[];
  approved: boolean;
}
// Publish only reviewed guides with named authors and traceable sources.
export const resources: Resource[] = [];
export const publishedResources = resources.filter(
  (article) => article.approved,
);
