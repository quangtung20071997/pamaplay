import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { MatchResultDto, PlayerProfileDto } from '../../models';
import { ProgressRepository } from '../progress.repository';

/**
 * Future-proof ASP.NET Core Web API repository.
 * Activated automatically when environment.dataMode === 'api'.
 */
@Injectable()
export class HttpProgressRepository extends ProgressRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;

  override getProfile(): Observable<PlayerProfileDto> {
    return this.http.get<PlayerProfileDto>(`${this.baseUrl}/profile`);
  }

  override updateProfileNames(childName: string, parentName: string): Observable<PlayerProfileDto> {
    return this.http.put<PlayerProfileDto>(`${this.baseUrl}/profile`, { childName, parentName });
  }

  override getMatchHistory(): Observable<MatchResultDto[]> {
    return this.http.get<MatchResultDto[]>(`${this.baseUrl}/matches`);
  }

  override recordMatchResult(result: MatchResultDto): Observable<PlayerProfileDto> {
    return this.http.post<PlayerProfileDto>(`${this.baseUrl}/matches`, result);
  }
}
