import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { childAges, ChildAge } from '../../../../core/models/child-age';
import { availableAt, games, gameIds } from '../../../../core/models/game-library';
import { AgePreferenceService } from '../../../../core/services/age-preference.service';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {
  private readonly preferences = inject(AgePreferenceService);
  protected readonly ages = childAges;
  protected readonly age = toSignal(this.preferences.getSelectedAge(), { requireSync: true });
  protected readonly games = games;
  protected readonly visible = computed(() =>
    gameIds.filter((id) => availableAt(id, this.age() ?? 3)),
  );
  protected readonly error = signal('');

  select(age: ChildAge): void {
    this.error.set('');
    this.preferences.setSelectedAge(age).subscribe({
      error: () =>
        this.error.set(
          'Chưa lưu được tuổi. Hãy cho phép trình duyệt lưu dữ liệu rồi chọn lại nhé.',
        ),
    });
  }
}
