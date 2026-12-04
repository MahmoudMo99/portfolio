import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

interface FocusItem {
  titleKey: string;
  descriptionKey: string;
}

interface EducationItem {
  dateKey: string;
  titleKey: string;
  detailsKeys: readonly string[];
}

@Component({
  selector: 'app-about',
  imports: [TranslatePipe],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  readonly focusItems: readonly FocusItem[] = [
    {
      titleKey: 'about.focus.structure.title',
      descriptionKey: 'about.focus.structure.description',
    },
    {
      titleKey: 'about.focus.product.title',
      descriptionKey: 'about.focus.product.description',
    },
    {
      titleKey: 'about.focus.experience.title',
      descriptionKey: 'about.focus.experience.description',
    },
  ];

  readonly educationItems: readonly EducationItem[] = [
    {
      dateKey: 'about.education.items.master.date',
      titleKey: 'about.education.items.master.title',
      detailsKeys: [
        'about.education.items.master.detail1',
        'about.education.items.master.detail2',
      ],
    },
    {
      dateKey: 'about.education.items.iti.date',
      titleKey: 'about.education.items.iti.title',
      detailsKeys: [
        'about.education.items.iti.detail1',
        'about.education.items.iti.detail2',
      ],
    },
    {
      dateKey: 'about.education.items.bachelor.date',
      titleKey: 'about.education.items.bachelor.title',
      detailsKeys: [
        'about.education.items.bachelor.detail1',
        'about.education.items.bachelor.detail2',
      ],
    },
  ];
}
