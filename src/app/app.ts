import { ChangeDetectionStrategy, Component } from '@angular/core';

import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';

import { About } from './features/home/sections/about/about';
import { ContactCta } from './features/home/sections/contact-cta/contact-cta';
import { Hero } from './features/home/sections/hero/hero';
import { Portfolio } from './features/home/sections/portfolio/portfolio';
import { Research } from './features/home/sections/research/research';
import { Skills } from './features/home/sections/skills/skills';
import { Testimonials } from './features/home/sections/testimonials/testimonials';
import { WorkExperiences } from './features/home/sections/work-experiences/work-experiences';

import { ScrollToTop } from './shared/components/scroll-to-top/scroll-to-top';

@Component({
  selector: 'app-root',
  imports: [
    Header,
    Hero,
    Portfolio,
    WorkExperiences,
    About,
    Skills,
    Testimonials,
    Research,
    ContactCta,
    Footer,
    ScrollToTop,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
