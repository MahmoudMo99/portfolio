import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

interface SkillCategory {
  titleKey: string;
  descriptionKey: string;
  items: readonly string[];
  primary?: boolean;
}

interface Capability {
  titleKey: string;
}

@Component({
  selector: 'app-skills',
  imports: [TranslatePipe],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsComponent {
  readonly capabilities: readonly Capability[] = [
    {
      titleKey: 'skills.capabilities.items.angular',
    },
    {
      titleKey: 'skills.capabilities.items.systems',
    },
    {
      titleKey: 'skills.capabilities.items.rtl',
    },
  ];

  readonly skillCategories: readonly SkillCategory[] = [
    {
      titleKey: 'skills.categories.angular.title',
      descriptionKey: 'skills.categories.angular.description',
      primary: true,
      items: [
        'Angular',
        'TypeScript',
        'Standalone Components',
        'Signals',
        'RxJS',
        'Reactive Forms',
        'Routing',
        'Guards & Interceptors',
        'Lazy Loading',
        'PWA & Service Workers',
      ],
    },
    {
      titleKey: 'skills.categories.frontend.title',
      descriptionKey: 'skills.categories.frontend.description',
      items: [
        'HTML5',
        'CSS3',
        'SCSS',
        'JavaScript ES6+',
        'Responsive Web Design',
        'RTL UI',
        'Bootstrap 5',
      ],
    },
    {
      titleKey: 'skills.categories.interactive.title',
      descriptionKey: 'skills.categories.interactive.description',
      items: [
        'MediaPipe',
        'HTML5 Canvas',
        'PrimeNG',
        'Chart.js',
        'ngx-translate',
      ],
    },
    {
      titleKey: 'skills.categories.backend.title',
      descriptionKey: 'skills.categories.backend.description',
      items: [
        'Node.js',
        'Express.js',
        'REST APIs',
        '.NET API Integration',
        'Gemini API',
        'MongoDB',
        'Microsoft SQL Server',
      ],
    },
    {
      titleKey: 'skills.categories.engineering.title',
      descriptionKey: 'skills.categories.engineering.description',
      items: [
        'OOP',
        'Data Structures & Algorithms',
        'Design Patterns',
        'SDLC',
        'Jasmine',
        'Git & GitHub',
        'Postman',
        'Vercel',
        'Figma',
      ],
    },
  ];
}
