import {
  AfterViewInit,
  Component,
  ElementRef,
  ViewChild,
  computed,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OllamaService, ChatMessage } from './ollama/ollamaService';
import { KokoroService } from './tts/kokoro.service';
import { AvatarService } from './avatar/avatar.service';
import { AvatarMood } from './avatar/avatar.service';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements AfterViewInit {

  // Variables

  private ollamaService = inject(OllamaService);
  protected kokoroService = inject(KokoroService);
  private avatarService = inject(AvatarService);

  userPrompt = '';
  private readonly systemPrompt: ChatMessage = {
    role: 'system',
    content: 'You are a concise, conversational british woman speaking in received pronunciation.'  +
      'Always start your response with exactly one emotion tag from this list: ' +
      '[neutral], [happy], [sad], [angry], [fear], [disgust], [love]. ' +
      'Example: "[happy] Lovely to see you today!"'
  };

  chatHistory = signal<ChatMessage[]>([this.systemPrompt]);

  isLoading = signal(false);
  showFullHistory = signal(false);
  enableAudio = signal(true);

   toggleHistoryView() {
    this.showFullHistory.update((currentValue) => !currentValue)
  }


  @ViewChild('avatarContainer', { static: true })
  avatarContainer!: ElementRef<HTMLDivElement>;
  




  // Functions

  // To deal with the updated mood prompt from llm
  private parseReply(raw: string): { content: string; mood: AvatarMood } {
    const match = raw.match(/\[(neutral|happy|sad|angry|fear|disgust|love|sleep)\]/i);
    const mood = (match ? match[1].toLowerCase() : 'neutral') as AvatarMood;
    const content = raw.replace(/\[[^\]]+\]\s*/g, '').trim();
    return { content, mood };
  }


  // Updated to keep the audio initiation logic
  sendPrompt() {
    const text = this.userPrompt.trim();
    if (!text || this.isLoading()) return;

    const updatedHistory: ChatMessage[] = [
      ...this.chatHistory(),
      { role: 'user', content: text },
    ];

    this.chatHistory.set(updatedHistory);
    this.userPrompt = '';
    this.isLoading.set(true);

    this.ollamaService.sendChat(updatedHistory).subscribe({
      next: (res) => {
        this.chatHistory.update((h) => [...h, res.message]);
        this.isLoading.set(false);

        const { content, mood } = this.parseReply(res.message.content);

        if (this.enableAudio() && content) {
          this.avatarService.setMood(mood);
          this.kokoroService.speak(content);
        }
      },
      error: (err) => {
        console.error('Ollama error:', err);
        this.chatHistory.update((h) => [
          ...h,
          { role: 'assistant', content: 'Error: Could not connect to local Ollama.' },
        ]);
        this.isLoading.set(false);
      },
    });
  }



  // Now only for html textbox displaying the latest message
  latestAssistantMessage = computed(() => {
    const history = this.chatHistory();

    for (let i = history.length - 1; i >= 0; i--) {
      if (history[i].role === 'assistant') {
        return this.parseReply(history[i].content);
      }
    }
    return null;
  });


  async ngAfterViewInit(): Promise<void> {
    await this.avatarService.initAvatar(this.avatarContainer.nativeElement);
  }

  toggleSpeech(): void {
    this.enableAudio.update((enabled) => !enabled);
    if (!this.enableAudio()) {
      this.kokoroService.refreshAudioContainer();
    }
  }



  clearChat() {
    this.chatHistory.set([this.systemPrompt]);
  }

  // For display history
  formatMessage(content: string): string {
    return content.replace(/^\[[^\]]+\]\s*/, '');
  }
}
