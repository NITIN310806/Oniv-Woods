export interface FurniturePiece {
  id: string;
  name: string;
  woodType: string;
  madeByHand: string;
  sourceForest: string;
  imageUrl: string;
  story: string;
}

export interface ProjectPortfolio {
  title: string;
  place: string;
  woodUsed: string;
  description: string;
  imageUrl: string;
  acousticRating?: string;
  timberGrade?: string;
  lifeGuarantee?: string;
}

export interface TreeHouseProject {
  id: string;
  title: string;
  woodType: string;
  elevation: string;
  features: string;
  description: string;
  imageUrl: string;
  structuralHighlight: string;
  dimensions?: string;
  insulationValue?: string;
  windTolerance?: string;
}

export interface VerifiedTag {
  code: string;
  woodType: string;
  leadCraftsman: string;
  completionDate: string;
  originalOwner: string;
  locationAssembled: string;
  geotagCoordinates?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}
