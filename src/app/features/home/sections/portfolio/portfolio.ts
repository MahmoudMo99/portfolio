import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideArrowUpRight } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';

import { CONTACT_DATA } from '../../../../core/constants/contact.data';
import { PROJECTS } from '../../../../core/constants/projects.data';
import { LanguageService } from '../../../../core/services/language.service';
@Component({
  selector: 'app-portfolio',
  imports: [TranslatePipe, LucideArrowUpRight],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Portfolio {
  protected readonly lang = inject(LanguageService).language;

  protected readonly projects = PROJECTS;

  protected readonly githubUrl = CONTACT_DATA.github;
}
