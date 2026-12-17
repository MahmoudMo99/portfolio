import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  LucideBlocks,
  LucideBrainCircuit,
  LucideCodeXml,
  LucideDatabase,
  LucideLayers,
  LucideTerminal,
} from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';

import { SKILLS } from '../../../../core/constants/skills.data';
import { LanguageService } from '../../../../core/services/language.service';

@Component({
  selector: 'app-skills',
  imports: [
    TranslatePipe,
    LucideCodeXml,
    LucideLayers,
    LucideDatabase,
    LucideTerminal,
    LucideBlocks,
    LucideBrainCircuit,
  ],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  protected readonly lang = inject(LanguageService).language;

  protected readonly categories = SKILLS;
}
