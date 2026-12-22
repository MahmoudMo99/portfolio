import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LucideArrowUpRight, LucideMail } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';

import { CONTACT_DATA } from '../../core/constants/contact.data';
import { NAVIGATION } from '../../core/constants/navigation.data';
import { RESEARCH_DATA } from '../../core/constants/research.data';

@Component({
  selector: 'app-footer',
  imports: [TranslatePipe, LucideArrowUpRight, LucideMail],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly currentYear = new Date().getFullYear();

  protected readonly contact = CONTACT_DATA;

  protected readonly navigation = NAVIGATION;

  protected readonly researchUrl = RESEARCH_DATA.website;
}
