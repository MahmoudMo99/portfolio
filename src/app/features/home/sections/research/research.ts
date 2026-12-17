import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  LucideArrowUpRight,
  LucideBookOpen,
  LucideGraduationCap,
} from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';

import { RESEARCH_DATA } from '../../../../core/constants/research.data';
import { LanguageService } from '../../../../core/services/language.service';

@Component({
  selector: 'app-research',
  imports: [
    TranslatePipe,
    LucideArrowUpRight,
    LucideGraduationCap,
    LucideBookOpen,
  ],
  templateUrl: './research.html',
  styleUrl: './research.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Research {
  protected readonly lang = inject(LanguageService).language;

  protected readonly research = RESEARCH_DATA;
}
