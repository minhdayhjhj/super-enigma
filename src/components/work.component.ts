
import { Component, ChangeDetectionStrategy, signal, ElementRef, ViewChildren, QueryList, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-work',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="py-24 px-6 md:px-12 lg:px-24 bg-[#050505] relative overflow-hidden">
        <div class="max-w-7xl mx-auto relative z-10">
            <!-- Section Header -->
            <div class="flex items-center gap-4 mb-24">
                <h2 class="text-3xl md:text-4xl font-bold text-gray-200 tracking-tight flex items-center gap-2">
                    <span class="text-[#64ffda] font-mono text-2xl">01.</span> Some Things I've Built
                </h2>
                <span class="h-[1px] bg-[#233554] flex-grow max-w-[200px] md:max-w-[300px]"></span>
            </div>

            <!-- Project List -->
            <div class="space-y-32">
                
                @for (project of projects(); track project.id; let i = $index) {
                    <!-- Project Card Wrapper -->
                    <div #projectCard 
                         class="opacity-0 translate-y-10 relative grid grid-cols-1 md:grid-cols-12 gap-4 items-center group transition-all duration-700 ease-out hover:scale-[1.01]"
                         [style.transitionDelay]="(i * 150) + 'ms'">
                        
                        <!-- Project Visual (Full Code Editor Look) -->
                        <div class="md:col-span-7 relative z-10 row-start-1 md:row-auto h-[400px] md:h-[480px]" [class.md:col-start-6]="project.alignRight">
                             <div class="w-full h-full rounded-xl overflow-hidden border border-[#233554] bg-[#1e1e1e] shadow-2xl transition-all duration-500 group-hover:border-[#64ffda] group-hover:shadow-[0_0_30px_rgba(100,255,218,0.2)] flex flex-col relative transform group-hover:-translate-y-1">
                                
                                <!-- Editor Header (Top Bar) -->
                                <div class="bg-[#252526] px-4 py-2 flex items-center justify-between border-b border-black/50 select-none">
                                  <div class="flex items-center gap-4">
                                      <div class="flex gap-2">
                                        <div class="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                                        <div class="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                                        <div class="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                                      </div>
                                      <!-- File Tab -->
                                      <div class="px-3 py-1 bg-[#1e1e1e] rounded-t-md text-[11px] font-mono text-gray-300 flex items-center gap-2 border-t border-l border-r border-[#333]">
                                        <span class="text-[#64ffda]">{{ project.fileExt }}</span>
                                        {{ project.fileName }}
                                        <span class="ml-2 text-gray-500 hover:text-white cursor-pointer">&times;</span>
                                      </div>
                                  </div>
                                  <div class="flex gap-3">
                                     <div class="w-20 h-2 bg-[#333] rounded-full"></div>
                                     <div class="w-10 h-2 bg-[#333] rounded-full"></div>
                                  </div>
                                </div>

                                <div class="flex flex-1 overflow-hidden">
                                    <!-- Sidebar (File Tree) -->
                                    <div class="hidden sm:flex w-12 border-r border-black/30 flex-col items-center py-4 gap-4 bg-[#252526]">
                                        <div class="w-6 h-6 border-2 border-gray-600 rounded"></div>
                                        <div class="w-6 h-6 border-2 border-gray-600 rounded opacity-50"></div>
                                        <div class="w-6 h-6 border-2 border-gray-600 rounded opacity-50"></div>
                                        <div class="flex-1"></div>
                                        <div class="w-6 h-6 border-2 border-gray-600 rounded opacity-50"></div>
                                    </div>

                                    <!-- Editor Content (Code Lines) -->
                                    <div class="flex-1 p-4 md:p-6 font-mono text-[10px] md:text-xs leading-loose overflow-hidden relative bg-[#1e1e1e]">
                                      <!-- Line Numbers & Code -->
                                      <div class="flex gap-4">
                                         <!-- Line Numbers -->
                                         <div class="text-[#858585] select-none text-right space-y-0.5 opacity-50 w-6">
                                           @for (line of lines; track $index) { <div>{{ $index + 1 }}</div> }
                                         </div>
                                         
                                         <!-- Code -->
                                         <div class="text-[#d4d4d4] space-y-0.5 whitespace-nowrap">
                                            <!-- Imports -->
                                            <div><span class="text-[#c586c0]">import</span> &#123; <span class="text-[#9cdcfe]">Component</span>, <span class="text-[#9cdcfe]">OnInit</span>, <span class="text-[#9cdcfe]">inject</span> &#125; <span class="text-[#c586c0]">from</span> <span class="text-[#ce9178]">'@angular/core'</span>;</div>
                                            <div><span class="text-[#c586c0]">import</span> &#123; <span class="text-[#9cdcfe]">{{ project.component }}State</span> &#125; <span class="text-[#c586c0]">from</span> <span class="text-[#ce9178]">'./{{ project.fileName.split('.')[0] }}.state'</span>;</div>
                                            <div><span class="text-[#c586c0]">import</span> &#123; <span class="text-[#9cdcfe]">AuthService</span> &#125; <span class="text-[#c586c0]">from</span> <span class="text-[#ce9178]">'@core/auth'</span>;</div>
                                            <div>&nbsp;</div>
                                            
                                            <!-- Interface -->
                                            <div><span class="text-[#c586c0]">interface</span> <span class="text-[#4ec9b0]">{{ project.className }}Props</span> &#123;</div>
                                            <div>&nbsp;&nbsp;<span class="text-[#9cdcfe]">id</span>: <span class="text-[#4ec9b0]">string</span>;</div>
                                            <div>&nbsp;&nbsp;<span class="text-[#9cdcfe]">config</span>: <span class="text-[#4ec9b0]">RenderConfig</span>;</div>
                                            <div>&#125;</div>
                                            <div>&nbsp;</div>

                                            <!-- Decorator -->
                                            <div><span class="text-[#569cd6]">@Component</span>(&#123;</div>
                                            <div>&nbsp;&nbsp;<span class="text-[#9cdcfe]">selector</span>: <span class="text-[#ce9178]">'{{ project.selector }}'</span>,</div>
                                            <div>&nbsp;&nbsp;<span class="text-[#9cdcfe]">standalone</span>: <span class="text-[#569cd6]">true</span>,</div>
                                            <div>&nbsp;&nbsp;<span class="text-[#9cdcfe]">templateUrl</span>: <span class="text-[#ce9178]">'./{{ project.fileName }}.html'</span>,</div>
                                            <div>&nbsp;&nbsp;<span class="text-[#9cdcfe]">styleUrls</span>: [<span class="text-[#ce9178]">'./{{ project.fileName }}.scss'</span>]</div>
                                            <div>&#125;)</div>

                                            <!-- Class -->
                                            <div><span class="text-[#c586c0]">export class</span> <span class="text-[#4ec9b0]">{{ project.className }}</span> <span class="text-[#c586c0]">implements</span> <span class="text-[#4ec9b0]">OnInit</span> &#123;</div>
                                            <div>&nbsp;&nbsp;<span class="text-[#c586c0]">private</span> <span class="text-[#9cdcfe]">auth</span> = <span class="text-[#dcdcaa]">inject</span>(<span class="text-[#4ec9b0]">AuthService</span>);</div>
                                            <div>&nbsp;&nbsp;<span class="text-[#c586c0]">public</span> <span class="text-[#9cdcfe]">state</span> = <span class="text-[#9cdcfe]">signal</span>&lt;<span class="text-[#4ec9b0]">ViewState</span>&gt;(<span class="text-[#ce9178]">'idle'</span>);</div>
                                            <div>&nbsp;</div>
                                            
                                            <!-- Constructor logic -->
                                            <div>&nbsp;&nbsp;<span class="text-[#dcdcaa]">ngOnInit</span>() &#123;</div>
                                            <div>&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-[#6a9955]">// {{ project.comment }}</span></div>
                                            <div>&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-[#c586c0]">this</span>.<span class="text-[#dcdcaa]">initializeCoreSystems</span>();</div>
                                            <div>&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-[#4ec9b0]">console</span>.<span class="text-[#dcdcaa]">log</span>(<span class="text-[#ce9178]">'System Online: {{ project.title }}'</span>);</div>
                                            <div>&nbsp;&nbsp;&#125;</div>
                                            
                                            <div>&nbsp;&nbsp;<span class="text-[#c586c0]">private</span> <span class="text-[#dcdcaa]">initializeCoreSystems</span>() &#123;</div>
                                            <div>&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-[#c586c0]">const</span> <span class="text-[#9cdcfe]">stream$</span> = <span class="text-[#c586c0]">this</span>.<span class="text-[#9cdcfe]">auth</span>.<span class="text-[#dcdcaa]">getUserStream</span>();</div>
                                            <div>&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-[#c586c0]">return</span> <span class="text-[#9cdcfe]">stream$</span>.<span class="text-[#dcdcaa]">pipe</span>(</div>
                                            <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-[#dcdcaa]">tap</span>(<span class="text-[#9cdcfe]">user</span> <span class="text-[#569cd6]">=></span> <span class="text-[#c586c0]">this</span>.<span class="text-[#9cdcfe]">user</span>.<span class="text-[#dcdcaa]">set</span>(<span class="text-[#9cdcfe]">user</span>))</div>
                                            <div>&nbsp;&nbsp;&nbsp;&nbsp;);</div>
                                            <div>&nbsp;&nbsp;&#125;</div>
                                            <div>&#125;</div>
                                         </div>
                                      </div>
                                      
                                      <!-- Cursor Blink -->
                                      <div class="absolute top-[64%] left-24 w-0.5 h-4 bg-[#64ffda] animate-pulse shadow-[0_0_5px_#64ffda]"></div>

                                      <!-- Minimap (Visual Only) -->
                                      <div class="absolute right-0 top-0 w-10 h-full bg-[#1e1e1e]/50 border-l border-white/5 p-1 space-y-0.5 pointer-events-none">
                                          @for (i of [].constructor(40); track $index) {
                                            <div class="h-0.5 bg-gray-600 rounded opacity-30 w-full"></div>
                                          }
                                      </div>
                                      
                                      <!-- Gradient Overlay for visual flair -->
                                      <div class="absolute inset-0 bg-gradient-to-t from-[#1e1e1e] via-transparent to-transparent opacity-20 pointer-events-none"></div>
                                    </div>
                                    
                                    <!-- Bottom Status Bar -->
                                    <div class="bg-[#007acc] text-white text-[10px] px-2 py-0.5 flex justify-between items-center absolute bottom-0 w-full z-20">
                                        <div class="flex gap-3">
                                            <span class="flex items-center gap-1"><span class="font-bold">main*</span></span>
                                            <span>0 errors</span>
                                            <span>0 warnings</span>
                                        </div>
                                        <div class="flex gap-3">
                                            <span>Ln 14, Col 22</span>
                                            <span>UTF-8</span>
                                            <span>TypeScript</span>
                                        </div>
                                    </div>

                                </div>
                             </div>
                        </div>

                        <!-- Project Content -->
                        <div class="md:col-span-5 relative z-20 row-start-2 md:row-auto pointer-events-none md:pointer-events-auto" [class.md:col-start-1]="project.alignRight" [class.md:row-start-1]="project.alignRight" [class.text-right]="!project.alignRight" [class.text-left]="project.alignRight">
                            <p class="font-mono text-[#64ffda] text-sm mb-2 tracking-wide">Featured Project</p>
                            <h3 class="text-2xl md:text-3xl font-bold text-gray-100 mb-6 group-hover:text-[#64ffda] transition-colors duration-300">{{ project.title }}</h3>
                            
                            <div class="bg-[#112240]/95 p-6 rounded-lg text-gray-400 text-sm shadow-xl mb-6 border border-[#233554] group-hover:border-[#64ffda]/30 transition-colors duration-500 transform group-hover:-translate-y-1">
                                <p class="leading-relaxed">{{ project.description }}</p>
                            </div>

                            <ul class="flex flex-wrap gap-4 text-xs font-mono text-gray-400 mb-8" [class.justify-end]="!project.alignRight">
                                @for (tech of project.stack; track tech) {
                                    <li class="text-[#64ffda]/80 border border-[#64ffda]/10 px-2 py-1 rounded bg-[#64ffda]/5">{{ tech }}</li>
                                }
                            </ul>

                            <div class="flex items-center gap-6" [class.justify-end]="!project.alignRight">
                                <a href="javascript:void(0)" class="text-gray-300 hover:text-[#64ffda] transition-colors transform hover:-translate-y-1 hover:drop-shadow-[0_0_8px_rgba(100,255,218,0.5)]"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg></a>
                                <a href="javascript:void(0)" class="text-gray-300 hover:text-[#64ffda] transition-colors transform hover:-translate-y-1 hover:drop-shadow-[0_0_8px_rgba(100,255,218,0.5)]"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a>
                            </div>
                        </div>

                    </div>
                }

            </div>

             <div class="mt-32 text-center">
                 <button class="group px-8 py-4 bg-transparent border border-[#64ffda] text-[#64ffda] font-mono font-bold text-sm rounded hover:bg-[#64ffda]/10 transition-all duration-300 cursor-pointer relative overflow-hidden shadow-[0_0_15px_rgba(100,255,218,0.1)] hover:shadow-[0_0_30px_rgba(100,255,218,0.4)]">
                    <span class="relative z-10 group-hover:tracking-widest transition-all duration-300">View Full Project Archive</span>
                </button>
             </div>
        </div>
    </section>
  `
})
export class WorkComponent implements AfterViewInit, OnDestroy {
    @ViewChildren('projectCard') projectCards!: QueryList<ElementRef>;
    private observer: IntersectionObserver | null = null;
    
    // Array to generate line numbers
    lines = new Array(25);

    projects = signal([
        {
            id: 1,
            title: 'Neon E-Commerce',
            description: 'A high-performance 3D e-commerce experience. Optimized for speed and visual fidelity using WebGL. No lag, just pure aesthetics.',
            stack: ['Angular', 'Three.js', 'WebGL', 'Stripe'],
            alignRight: true,
            // Code Visual Data
            fileName: 'product.component.ts',
            fileExt: 'TS',
            component: 'ProductView',
            selector: 'app-product-3d',
            styles: 'host { display: block; }',
            className: 'NeonShop',
            comment: 'Initializing 3D Render Context...'
        },
        {
            id: 2,
            title: 'KhangDevx Dashboard',
            description: 'A comprehensive analytics dashboard. Provides real-time data visualization and predictive insights. Built with a focus on speed and futuristic UI.',
            stack: ['Angular', 'RxJS', 'Signals', 'Supabase'], 
            alignRight: false,
            // Code Visual Data
            fileName: 'dashboard.service.ts',
            fileExt: 'TS',
            component: 'AnalyticsEngine',
            selector: 'app-admin-panel',
            styles: 'display: grid; gap: 1rem;',
            className: 'DashboardCore',
            comment: 'Fetching real-time streams...'
        },
        {
            id: 3,
            title: 'Portfolio V1',
            description: 'The first iteration of my personal portfolio. A minimalist design focusing on typography and smooth animations to tell a compelling story.',
            stack: ['HTML', 'SCSS', 'TypeScript', 'Vite'],
            alignRight: true,
             // Code Visual Data
            fileName: 'animation.utils.ts',
            fileExt: 'TS',
            component: 'MotionController',
            selector: 'app-hero-anim',
            styles: 'opacity: 0; transform: translateY(20px);',
            className: 'PortfolioAnim',
            comment: 'Executing entrance sequence...'
        }
    ]);

    ngAfterViewInit() {
      // Intersection Observer for scrolling animation
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add class to trigger animation. 
            // The stagger effect is handled by [style.transitionDelay] in the template.
            entry.target.classList.remove('opacity-0', 'translate-y-10');
            entry.target.classList.add('opacity-100', 'translate-y-0');
            
            this.observer?.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.15, // Trigger when 15% of the card is visible
        rootMargin: '0px'
      });

      this.projectCards.forEach(card => {
        this.observer?.observe(card.nativeElement);
      });
    }

    ngOnDestroy() {
      this.observer?.disconnect();
    }
}
