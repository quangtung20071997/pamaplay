import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { CreateFamilyRewardRequest, FamilyRewardDto, UpdateFamilyRewardRequest } from '../../models';
import { RewardRepository } from '../reward.repository';

/**
 * Future-proof ASP.NET Core Web API repository.
 * Activated automatically when environment.dataMode === 'api'.
 */
@Injectable()
export class HttpRewardRepository extends RewardRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/rewards`;

  override getRewards(): Observable<FamilyRewardDto[]> {
    return this.http.get<FamilyRewardDto[]>(this.baseUrl);
  }

  override createReward(request: CreateFamilyRewardRequest): Observable<FamilyRewardDto> {
    return this.http.post<FamilyRewardDto>(this.baseUrl, request);
  }

  override updateReward(id: string, request: UpdateFamilyRewardRequest): Observable<FamilyRewardDto> {
    return this.http.put<FamilyRewardDto>(`${this.baseUrl}/${id}`, request);
  }

  override deleteReward(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  override redeemReward(id: string): Observable<FamilyRewardDto> {
    return this.http.post<FamilyRewardDto>(`${this.baseUrl}/${id}/redeem`, {});
  }
}
