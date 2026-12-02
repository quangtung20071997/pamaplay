import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { childAges, ChildAge, levelForAge } from '../../../../core/models/child-age';
import { examplePattern } from '../../../../core/engines/child-pattern.generator';
import { AgePreferenceService } from '../../../../core/services/age-preference.service';
import { VisualRendererComponent } from '../../../../shared/components/visual-renderer/visual-renderer.component';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, VisualRendererComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {
  private readonly preferences = inject(AgePreferenceService);
  protected readonly ages = childAges;
  protected readonly age = toSignal(this.preferences.getSelectedAge(), { requireSync: true });
  protected readonly preview = computed(() => examplePattern(levelForAge(this.age() ?? 5)));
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
