export type PlayerRole = 'child' | 'parent';

export interface PlayerProfileDto {
  id: string;
  childName: string;
  parentName: string;
  childAvatar: string;
  parentAvatar: string;
  totalStars: number;
  createdAt: string;
  updatedAt: string;
}
