import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LucideArrowDown, LucideMail } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-hero',
  imports: [TranslatePipe, LucideArrowDown, LucideMail],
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
}
