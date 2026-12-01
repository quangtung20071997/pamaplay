export interface FamilyRewardDto {
  id: string;
  title: string;
  description: string | null;
  icon: string;
  starCost: number;
  isRedeemed: boolean;
  redeemedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateFamilyRewardRequest {
  title: string;
  description?: string | null;
  icon: string;
  starCost: number;
}

export type UpdateFamilyRewardRequest = Partial<CreateFamilyRewardRequest>;
