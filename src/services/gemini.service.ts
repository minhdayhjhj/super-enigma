import { Injectable } from '@angular/core';
import { GoogleGenAI, Chat } from '@google/genai';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private ai: GoogleGenAI;
  private chatSession: Chat | null = null;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env['API_KEY'] });
    this.initChat();
  }

  private initChat() {
    this.chatSession = this.ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are an AI assistant for "KhangDevx" (born October 24, 2012), a young coding prodigy and Creative Developer.
        
        Khang specializes in Angular, Tailwind CSS, WebGL, and GSAP. 
        Despite his young age (12 years old), he crafts immersive digital experiences that rival senior engineers.
        
        Your goal is to answer questions about Khang's skills, work, and availability in a cool, tech-savvy, and confident tone.
        
        Key Profile Points:
        - Name: KhangDevx
        - Age: Young Prodigy (Born 24/10/2012).
        - Vibe: Cyberpunk, Neon, Gamer, High-Tech.
        - Tech Stack: Angular (Expert), Tailwind, Three.js, GSAP.
        
        Keep answers concise (under 50 words). Be friendly but emphasize how "cool" and talented he is for his age.`
      }
    });
  }

  async sendMessage(message: string): Promise<string> {
    if (!this.chatSession) {
      this.initChat();
    }
    
    try {
      const response = await this.chatSession!.sendMessage({ message });
      return response.text || "Connection to Khang's neural network unstable.";
    } catch (error) {
      console.error('Gemini API Error:', error);
      return "System offline. Khang is probably coding something epic.";
    }
  }
}