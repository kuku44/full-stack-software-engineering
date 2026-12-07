export type CommunityType = 'public' | 'private' | 'interest' | 'support' | string;

export interface Community {
  id: string;
  name: string;
  description: string;
  type: CommunityType;
  createdAt: string;
}
