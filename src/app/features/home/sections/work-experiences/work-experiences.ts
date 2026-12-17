import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideArrowUpRight, LucideCalendarDays } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';

import { EXPERIENCES } from '../../../../core/constants/experiences.data';
import { LanguageService } from '../../../../core/services/language.service';

@Component({
  selector: 'app-work-experiences',
  imports: [TranslatePipe, LucideArrowUpRight, LucideCalendarDays],
  templateUrl: './work-experiences.html',
  styleUrl: './work-experiences.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkExperiences {
  protected readonly lang = inject(LanguageService).language;

  protected readonly experiences = EXPERIENCES;
}
