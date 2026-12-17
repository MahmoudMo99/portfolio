import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideArrowUpRight, LucideQuote, LucideStar } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';

import { TESTIMONIALS } from '../../../../core/constants/testimonials.data';
import { LanguageService } from '../../../../core/services/language.service';

@Component({
  selector: 'app-testimonials',
  imports: [TranslatePipe, LucideArrowUpRight, LucideQuote, LucideStar],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Testimonials {
  protected readonly lang = inject(LanguageService).language;

  protected readonly testimonials = TESTIMONIALS;
}
