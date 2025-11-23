import { Component, ChangeDetectionStrategy, signal, inject, ElementRef, ViewChild, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeminiService } from '../services/gemini.service';

@Component({
  selector: 'app-chat-widget',
  standalone: true,
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-4 font-sans">
      
      <!-- Chat Window -->
      @if (isOpen()) {
        <div class="w-[340px] md:w-96 bg-[#050505]/95 backdrop-blur-xl border border-[#64ffda]/30 rounded-2xl shadow-[0_0_50px_rgba(100,255,218,0.1)] flex flex-col overflow-hidden animate-scale-in origin-bottom-right">
          
          <!-- Header -->
          <div class="bg-gradient-to-r from-[#112240] to-[#0a192f] p-4 flex justify-between items-center border-b border-[#64ffda]/20">
            <div class="flex items-center space-x-3">
              <div class="relative">
                <div class="w-3 h-3 rounded-full bg-[#64ffda] shadow-[0_0_10px_#64ffda]"></div>
                <div class="absolute inset-0 w-3 h-3 rounded-full bg-[#64ffda] animate-ping opacity-75"></div>
              </div>
              <div>
                <h3 class="font-mono text-sm font-bold text-gray-100 tracking-wider">KhangAI <span class="text-[10px] text-[#64ffda] px-1 border border-[#64ffda] rounded ml-1">BETA</span></h3>
                <p class="text-[10px] text-gray-400">Powered by Gemini 2.0</p>
              </div>
            </div>
            <button (click)="toggleChat()" class="text-gray-400 hover:text-[#64ffda] transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
            </button>
          </div>

          <!-- Messages -->
          <div class="flex-1 h-[350px] overflow-y-auto p-4 space-y-4 bg-black/60 scroll-smooth" #scrollContainer>
            @for (msg of messages(); track $index) {
              <div [class]="'flex ' + (msg.isUser ? 'justify-end' : 'justify-start') + ' animate-message-in'">
                <div [class]="'max-w-[85%] p-3 text-sm leading-relaxed ' + (msg.isUser ? 'bg-[#64ffda] text-[#0a192f] font-bold rounded-2xl rounded-tr-none shadow-[0_0_15px_rgba(100,255,218,0.2)]' : 'bg-[#112240] text-gray-200 rounded-2xl rounded-tl-none border border-[#64ffda]/20')">
                  {{ msg.text }}
                </div>
              </div>
            }
            @if (isLoading()) {
              <div class="flex justify-start animate-message-in">
                <div class="bg-[#112240] p-4 rounded-2xl rounded-tl-none border border-[#64ffda]/10 flex space-x-1.5 items-center h-10">
                  <div class="w-1.5 h-1.5 bg-[#64ffda] rounded-full animate-bounce"></div>
                  <div class="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                  <div class="w-1.5 h-1.5 bg-[#64ffda] rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                </div>
              </div>
            }
          </div>

          <!-- Input -->
          <div class="p-3 bg-[#112240] border-t border-[#64ffda]/10">
            <form (submit)="sendMessage($event)" class="flex space-x-2">
              <input 
                type="text" 
                [(ngModel)]="currentMessage" 
                name="message"
                placeholder="Ask about KhangDevx..." 
                class="flex-1 bg-black/50 text-gray-200 text-sm rounded-xl px-4 py-3 border border-[#64ffda]/20 focus:outline-none focus:border-[#64ffda] focus:ring-1 focus:ring-[#64ffda] placeholder-gray-600 transition-all"
                [disabled]="isLoading()"
              >
              <button 
                type="submit" 
                class="bg-[#64ffda] text-[#0a192f] p-3 rounded-xl hover:bg-[#4cdbb9] hover:shadow-[0_0_15px_#64ffda] transition-all disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95"
                [disabled]="!currentMessage || isLoading()"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 transform rotate-90" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      }

      <!-- Toggle Button -->
      <button 
        (click)="toggleChat()" 
        class="group relative bg-[#0a192f] border border-[#64ffda] text-[#64ffda] p-4 rounded-full shadow-[0_0_20px_rgba(100,255,218,0.4)] hover:shadow-[0_0_40px_rgba(100,255,218,0.6)] transition-all duration-300 transform hover:scale-110 flex items-center justify-center overflow-hidden"
      >
        <div class="absolute inset-0 bg-[#64ffda] opacity-0 group-hover:opacity-10 transition-opacity"></div>
        @if (!isOpen()) {
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        } @else {
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
        }
      </button>
    </div>
  `,
  styles: [`
    @keyframes scale-in {
      from { opacity: 0; transform: scale(0.9) translateY(20px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
    @keyframes message-in {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-scale-in {
      animation: scale-in 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    .animate-message-in {
      animation: message-in 0.3s ease-out forwards;
    }
    /* Custom Scrollbar for Chat */
    ::-webkit-scrollbar {
      width: 6px;
    }
    ::-webkit-scrollbar-track {
      background: rgba(2, 12, 27, 0.5); 
    }
    ::-webkit-scrollbar-thumb {
      background: rgba(100, 255, 218, 0.2); 
      border-radius: 3px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: rgba(100, 255, 218, 0.4); 
    }
  `]
})
export class ChatWidgetComponent {
  private gemini = inject(GeminiService);
  
  isOpen = signal(false);
  isLoading = signal(false);
  currentMessage = '';
  messages = signal<{text: string, isUser: boolean}[]>([
    { text: "Yo! I'm the AI Assistant for KhangDevx. Ask me anything about the coding prodigy!", isUser: false }
  ]);

  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

  constructor() {
    effect(() => {
      const msgs = this.messages();
      setTimeout(() => {
        if (this.scrollContainer) {
          this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
        }
      }, 50);
    });
  }

  toggleChat() {
    this.isOpen.update(v => !v);
  }

  async sendMessage(event: Event) {
    event.preventDefault();
    if (!this.currentMessage.trim() || this.isLoading()) return;

    const userMsg = this.currentMessage;
    this.currentMessage = '';
    
    this.messages.update(msgs => [...msgs, { text: userMsg, isUser: true }]);
    this.isLoading.set(true);

    const response = await this.gemini.sendMessage(userMsg);
    
    this.messages.update(msgs => [...msgs, { text: response, isUser: false }]);
    this.isLoading.set(false);
  }
}