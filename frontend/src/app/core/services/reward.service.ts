import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateFamilyRewardRequest, FamilyRewardDto, UpdateFamilyRewardRequest } from '../models';
import { RewardRepository } from '../repositories/reward.repository';

@Injectable({ providedIn: 'root' })
export class RewardService {
  private readonly repository = inject(RewardRepository);

  getRewards(): Observable<FamilyRewardDto[]> {
    return this.repository.getRewards();
  }

  createReward(request: CreateFamilyRewardRequest): Observable<FamilyRewardDto> {
    return this.repository.createReward(request);
  }

  updateReward(id: string, request: UpdateFamilyRewardRequest): Observable<FamilyRewardDto> {
    return this.repository.updateReward(id, request);
  }

  deleteReward(id: string): Observable<void> {
    return this.repository.deleteReward(id);
  }

  redeemReward(id: string): Observable<FamilyRewardDto> {
    return this.repository.redeemReward(id);
  }
}
