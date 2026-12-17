import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  LucideArrowDown,
  LucideArrowUpRight,
  LucideGraduationCap,
  LucideMail,
} from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { RESEARCH_DATA } from '../../../../core/constants/research.data';
@Component({
  selector: 'app-hero',
  imports: [
    TranslatePipe,
    LucideArrowDown,
    LucideArrowUpRight,
    LucideMail,
    LucideGraduationCap,
  ],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly techs = [
    'Angular',
    'TypeScript',
    'RxJS',
    'REST APIs',
  ] as const;

  protected readonly researchUrl = RESEARCH_DATA.website;
}
