import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="py-24 px-6 md:px-12 lg:px-24 bg-black relative flex flex-col items-center justify-center text-center">
        
        <div class="max-w-2xl mx-auto space-y-8 animate-fade-in-up">
            <p class="font-mono text-[#64ffda] text-base tracking-widest">03. What's Next?</p>
            <h2 class="text-4xl md:text-5xl lg:text-6xl font-black text-gray-100 tracking-tight">Level Up With Me</h2>
            <p class="text-gray-400 text-lg leading-relaxed">
                I'm currently coding my way through new challenges. 
                Have an epic idea? Let's build something awesome together.
            </p>
            
            <div class="pt-8">
                <a href="mailto:contact@khangdevx.com" class="px-8 py-4 bg-transparent border border-[#64ffda] text-[#64ffda] font-mono font-bold text-sm rounded hover:bg-[#64ffda]/10 hover:shadow-[0_0_20px_rgba(100,255,218,0.3)] transition-all duration-300 transform hover:-translate-y-1 inline-block">
                    Send Message
                </a>
            </div>
        </div>

        <footer class="absolute bottom-6 w-full text-center text-gray-500 text-xs font-mono">
             <div class="flex justify-center gap-6 mb-4 md:hidden">
                 <!-- Mobile Socials duplicating Hero ones for easy access -->
                 <a href="https://www.facebook.com/khang.khang.854280/" target="_blank" class="hover:text-[#64ffda]"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
                 <a href="https://www.tiktok.com/@khangprokiller" target="_blank" class="hover:text-[#64ffda]"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/></svg></a>
             </div>
             <p class="flex items-center justify-center gap-2">
                Designed & Built by <span class="text-[#64ffda]">KhangDevx</span> 
                <span class="inline-block w-1.5 h-1.5 bg-purple-500 rounded-full animate-pulse"></span>
                2024
             </p>
        </footer>

    </section>
  `
})
export class ContactComponent {}