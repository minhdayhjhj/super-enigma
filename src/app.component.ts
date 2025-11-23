
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NavbarComponent } from './components/navbar.component';
import { HeroComponent } from './components/hero.component';
import { SkillsComponent } from './components/skills.component';
import { WorkComponent } from './components/work.component';
import { ContactComponent } from './components/contact.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, HeroComponent, SkillsComponent, WorkComponent, ContactComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="bg-black min-h-screen text-white selection:bg-[#64ffda] selection:text-[#0a192f]">
      <app-navbar></app-navbar>
      
      <div id="home">
        <app-hero></app-hero>
      </div>

      <div id="work">
        <app-work></app-work>
      </div>

      <div id="skills">
        <app-skills></app-skills>
      </div>
      
      <div id="contact" class="pb-20">
        <app-contact></app-contact>
      </div>
    </main>
  `
})
export class AppComponent {}
