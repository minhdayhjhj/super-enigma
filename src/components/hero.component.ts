
import { Component, ChangeDetectionStrategy, signal, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="min-h-screen relative flex items-center justify-center pt-24 pb-12 px-6 md:px-12 lg:px-24 overflow-hidden bg-black">
      
      <!-- Background Patterns (Optimized) -->
      <div class="absolute inset-0 z-0 pointer-events-none">
         <!-- Grid -->
         <div class="absolute inset-0 bg-[linear-gradient(rgba(100,255,218,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(100,255,218,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
         <!-- Vignette -->
         <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80"></div>
         <!-- Colored Glows (Reduced Blur for Performance) -->
         <div class="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[60px] animate-pulse-slow"></div>
         <div class="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-[#64ffda]/5 rounded-full blur-[50px] animate-pulse-slow" style="animation-delay: 2s"></div>
      </div>

      <div class="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        <!-- Left Column: Typography -->
        <div class="space-y-8 animate-fade-in-left">
          
          <!-- Date Badge (Enhanced Neon) -->
          <div class="inline-flex items-center gap-3 border border-[#64ffda] bg-black/50 px-5 py-2 rounded-full mb-4 shadow-[0_0_20px_rgba(100,255,218,0.4)] backdrop-blur-sm hover:scale-105 transition-transform duration-300 cursor-default group">
             <div class="relative w-2 h-2">
                <span class="absolute inset-0 rounded-full bg-[#64ffda] animate-ping opacity-75"></span>
                <span class="absolute inset-0 rounded-full bg-[#64ffda] shadow-[0_0_10px_#64ffda]"></span>
             </div>
             <span class="text-[#64ffda] font-mono text-xs md:text-sm tracking-[0.2em] font-bold group-hover:text-white transition-colors">EST. 24/10/2012</span>
          </div>

          <div>
            <p class="font-mono text-purple-400 text-lg mb-4 tracking-widest pl-1">Hi, I'm</p>
            <h1 class="text-7xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter leading-none mb-4 drop-shadow-[0_0_30px_rgba(255,255,255,0.15)]">
              Khang<span class="text-transparent bg-clip-text bg-gradient-to-r from-[#64ffda] via-white to-purple-500 animate-gradient-x drop-shadow-[0_0_15px_rgba(100,255,218,0.5)]">Devx</span>
            </h1>
            <div class="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
               <h2 class="text-3xl md:text-5xl lg:text-5xl font-bold text-[#8892b0] tracking-tight">
                 Tech Prodigy.
               </h2>
               <div class="self-start md:self-auto bg-gradient-to-r from-purple-600 to-[#64ffda] text-black text-xs md:text-sm font-black px-3 py-1.5 rounded transform -rotate-3 hover:rotate-0 transition-transform duration-300 shadow-[0_0_20px_rgba(100,255,218,0.6)]">
                 LEVEL 12 UNLOCKED
               </div>
            </div>
          </div>
          
          <div class="relative max-w-lg">
             <p class="text-gray-400 text-lg leading-relaxed border-l-4 border-[#64ffda] pl-6 bg-gradient-to-r from-[#64ffda]/5 to-transparent py-2">
              A 12-year-old developer crafting immersive 3D web experiences. Blending youthful creativity with professional engineering standards.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-6 pt-6">
            <button (click)="scrollToSection('work')" class="group relative px-8 py-4 bg-[#64ffda] text-[#0a192f] font-mono font-bold text-sm rounded overflow-hidden transition-all duration-300 transform hover:-translate-y-1 shadow-[0_0_20px_rgba(100,255,218,0.3)] hover:shadow-[0_0_40px_rgba(100,255,218,0.6)] cursor-pointer">
              <span class="relative z-10 group-hover:text-black">Check My Work</span>
              <div class="absolute inset-0 bg-white opacity-0 group-hover:opacity-50 transition-opacity"></div>
            </button>
            <button (click)="scrollToSection('contact')" class="px-8 py-4 bg-transparent border border-[#64ffda] text-[#64ffda] font-mono font-bold text-sm rounded hover:bg-[#64ffda]/10 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer hover:shadow-[0_0_15px_rgba(100,255,218,0.2)]">
              Connect With Me
            </button>
          </div>

          <!-- Social Icons -->
          <div class="flex items-center gap-8 pt-8 text-gray-400">
            <!-- Facebook -->
            <a href="https://www.facebook.com/khang.khang.854280/" target="_blank" rel="noopener noreferrer" class="hover:text-[#1877F2] hover:-translate-y-2 hover:shadow-[0_0_20px_#1877F2] rounded-full transition-all duration-300">
              <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            
            <!-- TikTok -->
            <a href="https://www.tiktok.com/@khangprokiller" target="_blank" rel="noopener noreferrer" class="hover:text-[#ff0050] hover:-translate-y-2 hover:shadow-[0_0_20px_#ff0050] rounded-full transition-all duration-300">
              <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Right Column: 3D Visual Card -->
        <div 
            class="relative flex items-center justify-center lg:justify-end perspective-container"
            (mousemove)="onMouseMove($event)"
            (mouseleave)="onMouseLeave()"
            #cardContainer
        >
          
          <!-- Floating Pills -->
          <div class="absolute top-0 right-10 lg:right-4 z-20 animate-float-slow pointer-events-none">
            <span class="bg-black/80 text-[#64ffda] font-mono text-xs px-4 py-2 rounded-full border border-[#64ffda] shadow-[0_0_20px_#64ffda] backdrop-blur-sm">Angular Expert</span>
          </div>
           <div class="absolute bottom-12 left-10 lg:left-[-20px] z-20 animate-float-delayed pointer-events-none">
            <span class="bg-black/80 text-purple-400 font-mono text-xs px-4 py-2 rounded-full border border-purple-500 shadow-[0_0_20px_#a855f7] backdrop-blur-sm">Creative Dev</span>
          </div>

          <!-- Main Card -->
          <div 
            class="relative w-[360px] h-[460px] md:w-[420px] md:h-[520px] bg-[#0a0a0a] rounded-2xl shadow-2xl border border-[#64ffda]/20 preserve-3d overflow-hidden ease-out will-change-transform"
            [style.transform]="cardTransform()"
            [style.transition-duration]="isHovering() ? '100ms' : '700ms'"
          >
            
            <!-- Card Internal Gradient -->
            <div class="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] via-black to-[#0d021f] z-0"></div>
            
            <!-- Logo Area -->
            <div 
                class="absolute inset-0 flex flex-col items-center justify-center z-10 transition-transform duration-100 ease-out"
                [style.transform]="contentTransform()"
            >
               
               <!-- Abstract Shapes mimicking the logo -->
               <div class="relative w-48 h-48 mb-6">
                 <!-- Glow (Optimized opacity) -->
                 <div class="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full blur-[40px] opacity-30 animate-pulse-slow"></div>

                 <!-- Blue Shape -->
                 <div class="absolute top-0 left-4 w-24 h-36 bg-gradient-to-tr from-[#00c6ff] to-[#0072ff] rounded-[30px] transform -rotate-12 mix-blend-overlay opacity-90 shadow-[0_0_30px_rgba(0,198,255,0.3)]"></div>
                 
                 <!-- Orange/Pink Shape -->
                 <div class="absolute bottom-0 right-4 w-24 h-36 bg-gradient-to-bl from-[#f093fb] to-[#f5576c] rounded-[30px] transform rotate-12 mix-blend-overlay opacity-90 shadow-[0_0_30px_rgba(240,147,251,0.3)]"></div>
                 
                 <!-- Center Slash -->
                 <div class="absolute inset-0 flex items-center justify-center">
                    <div class="w-3 h-48 bg-white/90 transform rotate-[25deg] shadow-[0_0_20px_rgba(255,255,255,0.6)] z-20"></div>
                 </div>
               </div>

               <!-- Text -->
               <div class="text-center space-y-2">
                 <h3 class="text-white font-extrabold text-3xl tracking-[0.2em] uppercase drop-shadow-lg font-mono">Khang<span class="text-[#64ffda]">Devx</span></h3>
                 <div class="flex items-center justify-center gap-2">
                   <div class="h-[1px] w-8 bg-purple-500"></div>
                   <p class="text-purple-400 text-xs font-mono tracking-[0.4em] uppercase font-bold">Prodigy</p>
                   <div class="h-[1px] w-8 bg-purple-500"></div>
                 </div>
               </div>
            </div>

            <!-- Glass Reflection Overlay -->
            <div 
                class="absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-10 pointer-events-none transition-transform duration-100 ease-out"
                [style.transform]="shineTransform()"
            ></div>
            
             <!-- Border Glow -->
             <div class="absolute inset-0 border-2 border-transparent group-hover:border-[#64ffda]/50 rounded-2xl transition-colors duration-300 pointer-events-none"></div>
          </div>

          <!-- Card Shadow on 'floor' -->
          <div 
             class="absolute -bottom-10 w-[80%] h-10 bg-[#64ffda]/20 blur-xl rounded-full transition-transform duration-100 ease-out"
             [style.transform]="shadowTransform()"
          ></div>

        </div>

      </div>

      <!-- Scroll Mouse -->
      <div class="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity cursor-pointer" (click)="scrollToSection('work')">
        <div class="w-6 h-10 border-2 border-[#64ffda] rounded-full flex justify-center p-1 shadow-[0_0_10px_#64ffda]">
          <div class="w-1 h-2 bg-[#64ffda] rounded-full animate-scroll-down"></div>
        </div>
      </div>

    </section>
  `,
  styles: [`
    .perspective-container {
      perspective: 1200px;
    }
    .preserve-3d {
      transform-style: preserve-3d;
    }
    .will-change-transform {
      will-change: transform;
    }
    @keyframes fade-in-left {
      from { opacity: 0; transform: translateX(-30px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes float-slow {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-15px); }
    }
    @keyframes float-delayed {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-15px); }
    }
    @keyframes pulse-slow {
      0%, 100% { opacity: 0.2; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(1.1); }
    }
    @keyframes scroll-down {
      0% { transform: translateY(0); opacity: 1; }
      100% { transform: translateY(12px); opacity: 0; }
    }
    @keyframes gradient-x {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    .animate-fade-in-left { animation: fade-in-left 1s ease-out forwards; }
    .animate-float-slow { animation: float-slow 5s ease-in-out infinite; }
    .animate-float-delayed { animation: float-delayed 6s ease-in-out infinite 2s; }
    .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite; }
    .animate-scroll-down { animation: scroll-down 1.5s infinite; }
    .animate-gradient-x {
        background-size: 200% auto;
        animation: gradient-x 4s linear infinite;
    }
  `]
})
export class HeroComponent {
  cardTransform = signal('rotateX(0deg) rotateY(0deg) scale(1)');
  contentTransform = signal('translateZ(40px)');
  shineTransform = signal('translateX(-150%) skewX(-12deg)');
  shadowTransform = signal('scale(1) translateX(0)');
  isHovering = signal(false);
  
  private animationFrameId: number | null = null;

  @ViewChild('cardContainer') cardContainer!: ElementRef<HTMLElement>;

  onMouseMove(event: MouseEvent) {
    if (!this.cardContainer || this.animationFrameId) return;
    
    // Optimize with requestAnimationFrame to fix lag
    this.animationFrameId = requestAnimationFrame(() => {
        this.isHovering.set(true);
        const rect = this.cardContainer.nativeElement.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Calculate rotation (-1 to 1) normalized
        const rotateX = ((centerY - y) / centerY) * 10; // Reduced rotation for smoother feel
        const rotateY = ((x - centerX) / centerX) * 10; 

        this.cardTransform.set(`rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.02)`);
        
        // Parallax content
        const contentX = ((x - centerX) / centerX) * 5;
        const contentY = ((y - centerY) / centerY) * 5;
        this.contentTransform.set(`translateZ(60px) translateX(${contentX}px) translateY(${contentY}px)`);

        // Shine effect
        const shinePercent = ((x / rect.width) * 200) - 50; 
        this.shineTransform.set(`translateX(${shinePercent}%) skewX(-12deg)`);

        // Shadow 
        this.shadowTransform.set(`translateX(${rotateY * -1}px) scale(0.95)`);
        
        this.animationFrameId = null;
    });
  }

  onMouseLeave() {
    this.isHovering.set(false);
    this.cardTransform.set('rotateX(0deg) rotateY(0deg) scale(1)');
    this.contentTransform.set('translateZ(40px) translateX(0) translateY(0)');
    this.shineTransform.set('translateX(-150%) skewX(-12deg)');
    this.shadowTransform.set('scale(1) translateX(0)');
    
    if (this.animationFrameId) {
        cancelAnimationFrame(this.animationFrameId);
        this.animationFrameId = null;
    }
  }

  scrollToSection(id: string) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
