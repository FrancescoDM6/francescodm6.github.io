// Optional headshot: drop src/assets/headshot.(jpg|jpeg|png|webp) in and it is
// used in the home hero and as the social link-preview image. A glob (instead
// of a static import) keeps the build working while the file doesn't exist.
const matches = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/headshot.{jpg,jpeg,png,webp}",
  { eager: true },
);

export const headshot: ImageMetadata | undefined =
  Object.values(matches)[0]?.default;
