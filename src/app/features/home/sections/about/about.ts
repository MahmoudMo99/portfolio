import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideCircleCheck, LucideGraduationCap } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';

import { ABOUT_DATA } from '../../../../core/constants/about.data';
import { LanguageService } from '../../../../core/services/language.service';

@Component({
  selector: 'app-about',
  imports: [TranslatePipe, LucideCircleCheck, LucideGraduationCap],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly lang = inject(LanguageService).language;

  protected readonly about = ABOUT_DATA;
}
