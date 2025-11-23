import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-5 md:px-12 bg-black/50 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
      <!-- Logo -->
      <div (click)="scrollToSection('home')" class="text-xl md:text-2xl font-bold tracking-tighter text-gray-100 cursor-pointer flex items-center gap-1 group select-none">
        <span class="text-purple-500 text-3xl font-mono opacity-80 group-hover:opacity-100 transition-opacity">&lt;</span>
        <span class="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 group-hover:from-[#64ffda] group-hover:to-purple-500 transition-all duration-500">Khang<span class="text-[#64ffda]">Devx</span></span>
        <span class="text-purple-500 text-3xl font-mono opacity-80 group-hover:opacity-100 transition-opacity">/&gt;</span>
      </div>

      <!-- Links -->
      <div class="hidden md:flex items-center space-x-10 text-[13px] font-mono font-medium tracking-widest">
        <div class="group relative cursor-pointer">
          <a (click)="scrollToSection('home')" class="text-[#64ffda] transition-colors duration-300 shadow-[0_0_10px_rgba(100,255,218,0.3)]">HOME</a>
          <span class="absolute -bottom-2 left-0 w-full h-[2px] bg-[#64ffda] transform scale-x-100 transition-transform duration-300"></span>
        </div>
        
        <div class="group relative cursor-pointer">
          <a (click)="scrollToSection('work')" class="text-gray-400 hover:text-[#64ffda] transition-colors duration-300 hover:shadow-[0_0_10px_rgba(100,255,218,0.5)]">WORK</a>
          <span class="absolute -bottom-2 left-0 w-full h-[2px] bg-[#64ffda] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
        </div>

        <div class="group relative cursor-pointer">
          <a (click)="scrollToSection('skills')" class="text-gray-400 hover:text-[#64ffda] transition-colors duration-300 hover:shadow-[0_0_10px_rgba(100,255,218,0.5)]">SKILLS</a>
          <span class="absolute -bottom-2 left-0 w-full h-[2px] bg-[#64ffda] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
        </div>

        <div class="group relative cursor-pointer">
          <a (click)="scrollToSection('contact')" class="text-gray-400 hover:text-[#64ffda] transition-colors duration-300 hover:shadow-[0_0_10px_rgba(100,255,218,0.5)]">CONTACT</a>
          <span class="absolute -bottom-2 left-0 w-full h-[2px] bg-[#64ffda] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
        </div>
      </div>

      <!-- Mobile Menu Button -->
      <button class="md:hidden text-[#64ffda]">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      </button>
    </nav>
  `
})
export class NavbarComponent {
  scrollToSection(id: string) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}