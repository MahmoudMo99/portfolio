import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LucideArrowUpRight, LucideMail } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';

import { CONTACT_DATA } from '../../../../core/constants/contact.data';

@Component({
  selector: 'app-contact-cta',
  imports: [TranslatePipe, LucideArrowUpRight, LucideMail],
  templateUrl: './contact-cta.html',
  styleUrl: './contact-cta.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactCta {
  protected readonly contact = CONTACT_DATA;

  protected readonly socialLinks = [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: CONTACT_DATA.linkedin,
    },
    {
      id: 'github',
      label: 'GitHub',
      href: CONTACT_DATA.github,
    },
  ] as const;
}
