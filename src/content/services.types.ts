export interface StudioService {
  slug: string;
  name: string;
  description: string;
  sections: { title: string; text: string }[];
  contactPrompt: string;
  guideSlug: string;
  artworkId?: string;
}
