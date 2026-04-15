export type Service = {
  slug: string;
  categoryKey: string;
  titleFa: string;
  summaryFa: string;
  bodyFa: string;
  tags: string[];
};

export type ServiceCategory = {
  key: string;
  titleFa: string;
  descriptionFa: string;
};

export type SolutionIndustry = {
  slug: string;
  titleFa: string;
  summaryFa: string;
  challengesFa: string;
  offeringsFa: string;
  relatedServiceSlugs: string[];
};

export type ProjectCase = {
  slug: string;
  titleFa: string;
  regionFa: string;
  sectorFa: string;
  summaryFa: string;
  problemFa: string;
  approachFa: string;
  outcomeFa: string;
  tags: string[];
};

export type BlogPost = {
  slug: string;
  titleFa: string;
  date: string;
  excerptFa: string;
  authorFa: string;
  coverImage: string;
  coverAltFa: string;
  bodyMd: string;
};
