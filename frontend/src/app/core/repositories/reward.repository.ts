import { Observable } from 'rxjs';
import { CreateFamilyRewardRequest, FamilyRewardDto, UpdateFamilyRewardRequest } from '../models';

export abstract class RewardRepository {
  abstract getRewards(): Observable<FamilyRewardDto[]>;
  abstract createReward(request: CreateFamilyRewardRequest): Observable<FamilyRewardDto>;
  abstract updateReward(id: string, request: UpdateFamilyRewardRequest): Observable<FamilyRewardDto>;
  abstract deleteReward(id: string): Observable<void>;
  abstract redeemReward(id: string): Observable<FamilyRewardDto>;
}
