import { Injectable, inject, signal } from '@angular/core';
import { KokoroTTS } from 'kokoro-js';
import { env } from '@huggingface/transformers';
import { AvatarService } from '../avatar/avatar.service';


env.allowLocalModels = true;

// Local model routing
env.localModelPath = 'models/';


// Online models disabled
env.allowRemoteModels = false;

// Ensure local engine fetch
if (env.backends?.onnx?.wasm) {
  env.backends.onnx.wasm.wasmPaths = '/wasm/';
}

// remove redundant disk usage
env.useBrowserCache = false;

@Injectable({
  providedIn: 'root',
})
export class KokoroService {
  private kokoroModel:string = "Kokoro-82M-v1.0-ONNX";
  private ttsPromise: Promise<KokoroTTS> | null = null;
  private avatarService = inject(AvatarService);
  isModelReady = signal(false);
  isGenerating = signal(false);

  // Store the promise so the model loads once and is ready when needed
  preload(): Promise<KokoroTTS> {
    if (!this.ttsPromise) {
      this.ttsPromise = KokoroTTS.from_pretrained(
        this.kokoroModel,
        { 
          dtype: 'fp32',
          device: 'webgpu'
        }
      ).then(async (tts) => {
        await tts.generate('.', { voice: 'bf_isabella' });
        this.isModelReady.set(true);
        return tts;
      });
      ;
    }
    return this.ttsPromise;
  }
  
  private audioContainer: HTMLAudioElement | null = null;

  async speak(text: string): Promise<void> {
    if (!text?.trim()) return;

    try {
      this.refreshAudioContainer();

      // For the HTML pop up
      this.isGenerating.set(true);


      // Wait for the model to finish loading (faster after the first time)
      const tts = await this.preload();

      // Generate audio with the Isabella voice
      const audio = await tts.generate(text, {
        voice: 'bf_isabella',
        speed: 0.85,
      });


      setTimeout(() => this.isGenerating.set(false), 500);
      await this.avatarService.speakFromKokoroBlob(audio.toBlob(), text);
    } 

    catch (error) {
      this.isGenerating.set(false);
      this.avatarService.stop();
    }
  }

  refreshAudioContainer(): void {
    if (this.audioContainer) {
      this.audioContainer.pause();
      this.audioContainer = null;
    }
  }
}
