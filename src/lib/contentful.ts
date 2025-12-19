import { createClient } from "contentful";

export const contentfulClient = (preview = false) => createClient({
  space: process.env.CONTENTFUL_SPACE_ID!,
  environment: process.env.CONTENTFUL_ENVIRONMENT!,
  accessToken: preview
    ? process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN! 
    : process.env.CONTENTFUL_ACCESS_TOKEN!,
  host: preview ? "preview.contentful.com" : undefined,
});

