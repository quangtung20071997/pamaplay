import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { CreateFamilyRewardRequest, FamilyRewardDto, UpdateFamilyRewardRequest } from '../../models';
import { RewardRepository } from '../reward.repository';

function createUuid(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `00000000-0000-4000-8000-${Date.now().toString(16).padStart(12, '0')}`;
}

@Injectable()
export class LocalRewardRepository extends RewardRepository {
  private readonly nowIso = new Date().toISOString();

  private readonly rewardsSubject = new BehaviorSubject<FamilyRewardDto[]>([
    {
      id: createUuid(),
      title: 'Chọn truyện đọc trước khi ngủ',
      description: 'Bé được chọn 2 cuốn truyện yêu thích tối nay',
      icon: '📚',
      starCost: 20,
      isRedeemed: false,
      redeemedAt: null,
      createdAt: this.nowIso,
      updatedAt: this.nowIso,
    },
    {
      id: createUuid(),
      title: 'Đi ăn kem cuối tuần',
      description: 'Cả nhà cùng ra tiệm kem vị yêu thích',
      icon: '🍦',
      starCost: 50,
      isRedeemed: false,
      redeemedAt: null,
      createdAt: this.nowIso,
      updatedAt: this.nowIso,
    },
    {
      id: createUuid(),
      title: 'Đi công viên thả diều',
      description: 'Buổi chiều cuối tuần vui chơi ngoài trời',
      icon: '🪁',
      starCost: 80,
      isRedeemed: false,
      redeemedAt: null,
      createdAt: this.nowIso,
      updatedAt: this.nowIso,
    },
  ]);

  override getRewards(): Observable<FamilyRewardDto[]> {
    return this.rewardsSubject.asObservable();
  }

  override createReward(request: CreateFamilyRewardRequest): Observable<FamilyRewardDto> {
    const now = new Date().toISOString();
    const reward: FamilyRewardDto = {
      id: createUuid(),
      title: request.title.trim(),
      description: request.description?.trim() || null,
      icon: request.icon || '🎁',
      starCost: request.starCost,
      isRedeemed: false,
      redeemedAt: null,
      createdAt: now,
      updatedAt: now,
    };
    this.rewardsSubject.next([...this.rewardsSubject.value, reward]);
    return of(reward);
  }

  override updateReward(id: string, request: UpdateFamilyRewardRequest): Observable<FamilyRewardDto> {
    const list = this.rewardsSubject.value;
    const existing = list.find((item) => item.id === id);
    if (!existing) {
      return throwError(() => new Error(`Không tìm thấy phần thưởng với id ${id}`));
    }

    const updated: FamilyRewardDto = {
      ...existing,
      title: request.title !== undefined ? request.title.trim() : existing.title,
      description: request.description !== undefined ? request.description : existing.description,
      icon: request.icon !== undefined ? request.icon : existing.icon,
      starCost: request.starCost !== undefined ? request.starCost : existing.starCost,
      updatedAt: new Date().toISOString(),
    };

    this.rewardsSubject.next(list.map((item) => (item.id === id ? updated : item)));
    return of(updated);
  }

  override deleteReward(id: string): Observable<void> {
    this.rewardsSubject.next(this.rewardsSubject.value.filter((item) => item.id !== id));
    return of(undefined);
  }

  override redeemReward(id: string): Observable<FamilyRewardDto> {
    const list = this.rewardsSubject.value;
    const existing = list.find((item) => item.id === id);
    if (!existing) {
      return throwError(() => new Error(`Không tìm thấy phần thưởng với id ${id}`));
    }

    const now = new Date().toISOString();
    const updated: FamilyRewardDto = {
      ...existing,
      isRedeemed: true,
      redeemedAt: now,
      updatedAt: now,
    };
    this.rewardsSubject.next(list.map((item) => (item.id === id ? updated : item)));
    return of(updated);
  }
}
