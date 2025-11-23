
import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  level: number;
  category: 'Frontend' | 'Creative' | 'Backend' | 'Tools';
  description: string;
  related: string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="py-24 px-6 md:px-12 lg:px-24 bg-[#0a192f] relative overflow-hidden" id="skills-section">
        
        <!-- Background Elements -->
        <div class="absolute top-20 right-0 w-[500px] h-[500px] bg-[#112240] rounded-full blur-[60px] opacity-30 pointer-events-none"></div>
        <div class="absolute bottom-0 left-[-100px] w-[300px] h-[300px] bg-[#64ffda] rounded-full blur-[80px] opacity-5 pointer-events-none"></div>

        <div class="max-w-7xl mx-auto relative z-10">
            <!-- Section Header -->
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
                <div class="flex items-center gap-4">
                    <h2 class="text-3xl md:text-4xl font-bold text-gray-200 tracking-tight flex items-center gap-2">
                        <span class="text-[#64ffda] font-mono text-2xl">02.</span> Technical Arsenal
                    </h2>
                    <span class="hidden md:block h-[1px] bg-[#233554] w-[200px]"></span>
                </div>

                <!-- Filter Tabs -->
                <div class="flex flex-wrap gap-3" role="tablist" aria-label="Skill Categories">
                    @for (cat of categories; track cat) {
                        <button 
                            (click)="setCategory(cat)"
                            [attr.aria-selected]="activeCategory() === cat"
                            role="tab"
                            class="px-5 py-2 rounded-full text-xs font-mono font-semibold transition-all duration-300 border cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#64ffda]"
                            [class]="activeCategory() === cat 
                                ? 'bg-[#64ffda]/10 border-[#64ffda] text-[#64ffda] shadow-[0_0_15px_rgba(100,255,218,0.2)]' 
                                : 'bg-transparent border-[#233554] text-gray-400 hover:text-gray-200 hover:border-gray-400'">
                            {{ cat }}
                        </button>
                    }
                </div>
            </div>

            <!-- Skills Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                @for (skill of filteredSkills(); track skill.name; let i = $index) {
                    <div 
                        class="group relative bg-[#112240]/40 backdrop-blur-sm p-6 rounded-xl border border-[#233554] hover:border-[#64ffda]/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(2,12,27,0.7)] animate-fade-in-up"
                        tabindex="0"
                        [attr.aria-describedby]="'tooltip-' + i"
                    >
                        
                        <!-- Header: Name & % -->
                        <div class="flex justify-between items-center mb-4">
                            <div class="flex items-center gap-3">
                                <span class="text-[#64ffda] opacity-80 font-mono text-sm">
                                    @switch (skill.category) {
                                        @case ('Frontend') { &lt;/&gt; }
                                        @case ('Backend') { &#123; &#125; }
                                        @case ('Creative') { ✦ }
                                        @case ('Tools') { ⚙ }
                                    }
                                </span>
                                <h3 class="text-gray-200 font-bold text-base tracking-wide">{{ skill.name }}</h3>
                            </div>
                            <span class="font-mono text-xs text-[#64ffda]">{{ skill.level }}%</span>
                        </div>

                        <!-- Progress Bar -->
                        <div class="h-2 w-full bg-[#020c1b] rounded-full overflow-hidden mb-2" role="progressbar" [attr.aria-valuenow]="skill.level" aria-valuemin="0" aria-valuemax="100" [attr.aria-label]="skill.name + ' proficiency'">
                            <div 
                                class="relative h-full bg-gradient-to-r from-[#64ffda] to-purple-500 rounded-full transform origin-left animate-fill-bar"
                                [style.--target-width]="skill.level + '%'">
                                <!-- Shimmer -->
                                <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer"></div>
                            </div>
                        </div>

                        <!-- Tooltip (Visible on Hover/Focus) -->
                        <div 
                            [id]="'tooltip-' + i"
                            class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 w-64 p-4 bg-[#050505] border border-[#64ffda] rounded-lg shadow-[0_0_20px_rgba(100,255,218,0.2)] opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus:opacity-100 group-focus:visible transition-all duration-300 z-20 pointer-events-none"
                        >
                            <div class="text-xs text-gray-300 leading-relaxed mb-2">
                                {{ skill.description }}
                            </div>
                            <div class="flex flex-wrap gap-2 border-t border-[#233554] pt-2">
                                @for (tag of skill.related; track tag) {
                                    <span class="text-[10px] font-mono text-[#64ffda] bg-[#64ffda]/10 px-1.5 py-0.5 rounded">{{ tag }}</span>
                                }
                            </div>
                            <!-- Arrow -->
                            <div class="absolute bottom-[-6px] left-1/2 transform -translate-x-1/2 w-3 h-3 bg-[#050505] border-r border-b border-[#64ffda] rotate-45"></div>
                        </div>

                    </div>
                }
            </div>
        </div>
    </section>
  `,
  styles: [`
    @keyframes fill-bar {
        from { width: 0; }
        to { width: var(--target-width); }
    }
    .animate-fill-bar {
        animation: fill-bar 1.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    @keyframes shimmer {
        100% { transform: translateX(100%); }
    }
    .animate-shimmer {
        animation: shimmer 2s infinite;
    }
    @keyframes fade-in-up {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in-up {
        animation: fade-in-up 0.5s ease-out forwards;
    }
  `]
})
export class SkillsComponent {
    categories = ['All', 'Frontend', 'Creative', 'Backend', 'Tools'] as const;
    activeCategory = signal<typeof this.categories[number]>('All');

    // Extensive data list
    private allSkills = signal<Skill[]>([
        // Frontend
        { 
            name: 'Angular', 
            level: 98, 
            category: 'Frontend', 
            description: 'Deep expertise in v16-19+. Signals, DI, RxJS patterns, and performance optimization.', 
            related: ['RxJS', 'NgRx', 'Nx'] 
        },
        { 
            name: 'TypeScript', 
            level: 96, 
            category: 'Frontend', 
            description: 'Advanced type manipulation, generics, and strict mode enforcement for scalable architecture.', 
            related: ['Zod', 'TypeCheck'] 
        },
        { 
            name: 'Tailwind CSS', 
            level: 98, 
            category: 'Frontend', 
            description: 'Pixel-perfect implementation with custom configs, plugins, and complex animation orchestration.', 
            related: ['PostCSS', 'Sass'] 
        },
        { 
            name: 'React', 
            level: 85, 
            category: 'Frontend', 
            description: 'Proficient with Next.js, Hooks ecosystem, and state management libraries.', 
            related: ['Next.js', 'Redux', 'Zustand'] 
        },
        {
            name: 'RxJS',
            level: 94,
            category: 'Frontend',
            description: 'Complex asynchronous stream management, flattening operators, and multicasting.',
            related: ['Observables', 'Signals']
        },
        {
            name: 'SASS/SCSS',
            level: 90,
            category: 'Frontend',
            description: 'Advanced mixins, functions, and modular architecture for large-scale styling systems.',
            related: ['CSS Modules', 'BEM']
        },

        // Creative
        { 
            name: 'Three.js', 
            level: 88, 
            category: 'Creative', 
            description: 'Creating immersive 3D worlds, shaders, and particle systems in the browser.', 
            related: ['WebGL', 'GLSL', 'R3F'] 
        },
        { 
            name: 'GSAP', 
            level: 92, 
            category: 'Creative', 
            description: 'Complex timeline sequencing, scroll triggers, and FLIP animations for fluid UI.', 
            related: ['Motion One', 'Framer Motion'] 
        },
        { 
            name: 'Blender', 
            level: 75, 
            category: 'Creative', 
            description: '3D modeling, texturing, and baking assets for optimal web performance.', 
            related: ['3D Modeling', 'UV Mapping'] 
        },
        { 
            name: 'UI/UX Design', 
            level: 85, 
            category: 'Creative', 
            description: 'Designing intuitive interfaces with a focus on user journey and visual hierarchy.', 
            related: ['Figma', 'Prototyping'] 
        },

        // Backend
        { 
            name: 'Node.js', 
            level: 82, 
            category: 'Backend', 
            description: 'Building scalable REST and GraphQL APIs using NestJS or Express.', 
            related: ['NestJS', 'Express'] 
        },
        {
            name: 'GraphQL',
            level: 80,
            category: 'Backend',
            description: 'Schema design, resolvers, and efficient data fetching with Apollo.',
            related: ['Apollo', 'Pothos']
        },
        { 
            name: 'Firebase', 
            level: 90, 
            category: 'Backend', 
            description: 'Serverless architecture, real-time databases, auth, and cloud functions.', 
            related: ['NoSQL', 'Google Cloud'] 
        },
        { 
            name: 'Supabase', 
            level: 85, 
            category: 'Backend', 
            description: 'PostgreSQL management, Row Level Security, and real-time subscriptions.', 
            related: ['PostgreSQL', 'SQL'] 
        },
        {
            name: 'MongoDB',
            level: 78,
            category: 'Backend',
            description: 'Document-oriented database design, aggregation pipelines, and indexing.',
            related: ['Mongoose', 'NoSQL']
        },
        
        // Tools
        { 
            name: 'Git & GitHub', 
            level: 95, 
            category: 'Tools', 
            description: 'Advanced version control workflows, CI/CD pipelines, and code reviews.', 
            related: ['Actions', 'DevOps'] 
        },
        { 
            name: 'Vercel', 
            level: 90, 
            category: 'Tools', 
            description: 'Deployment strategies, edge functions, and analytics configuration.', 
            related: ['Edge', 'Serverless'] 
        },
        {
            name: 'Vite/Webpack',
            level: 85,
            category: 'Tools',
            description: 'Build tool configuration, module federation, and performance tuning.',
            related: ['Bundling', 'ESBuild']
        },
        { 
            name: 'Docker', 
            level: 70, 
            category: 'Tools', 
            description: 'Containerization for consistent development and deployment environments.', 
            related: ['Containers', 'K8s'] 
        },
        {
            name: 'Figma',
            level: 88,
            category: 'Tools',
            description: 'High-fidelity prototyping, design systems, and developer handoff.',
            related: ['Design Systems', 'Variables']
        }
    ]);

    filteredSkills = computed(() => {
        const current = this.activeCategory();
        const skills = this.allSkills();
        
        if (current === 'All') {
            // Sort by level desc for 'All' view
            return skills.sort((a, b) => b.level - a.level);
        }
        
        return skills.filter(s => s.category === current).sort((a, b) => b.level - a.level);
    });

    setCategory(cat: typeof this.categories[number]) {
        this.activeCategory.set(cat);
    }
}
