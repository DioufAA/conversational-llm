import { Injectable } from '@angular/core';
import { TalkingHead } from '@met4citizen/talkinghead';
import { LipsyncEn } from '@met4citizen/talkinghead/modules/lipsync-en.mjs';

export type AvatarMood = 'neutral' | 'happy' | 'angry' | 'sad' | 'fear' | 'disgust' | 'love' | 'sleep';

@Injectable({
  providedIn: 'root',
})
export class AvatarService {
  private head: TalkingHead | null = null;
  private audioCtx: AudioContext | null = null;

  async initAvatar(container: HTMLElement): Promise<void> {
    if (this.head) return;
    try {
      this.head = new TalkingHead(container, {
        lipsyncModules: [],
        cameraView: 'head',
        lightAmbientColor: 0xffffff,
        lightAmbientIntensity: 2,
        lightDirectColor: 0xffffff,
        lightDirectIntensity: 2.5,
      });
      this.head.lipsync['en'] = new LipsyncEn();

      await this.head.showAvatar({
        url: '/avatars/brunette.glb',
        body: 'F',
        avatarMood: 'neutral',
        lipsyncLang: 'en',
      });
      window.dispatchEvent(new Event('resize'));
      console.log('Avatar rendered successfully!');
    } catch (err) {
      console.error('TalkingHead error:', err);
    }
  }

  async speakFromKokoroBlob(audioBlob: Blob, text: string): Promise<void> {
    if (!this.head) return;

    // Create & resume AudioContext only when user triggers speech (avoids Chrome autoplay block)
    if (!this.audioCtx) {
      this.audioCtx = new AudioContext();
    }
    if (this.audioCtx.state === 'suspended') {
      await this.audioCtx.resume();
    }

    const arrayBuffer = await audioBlob.arrayBuffer();
    const audioBuffer = await this.audioCtx.decodeAudioData(arrayBuffer);

    const words = text.trim().split(/\s+/);
    const totalMs = audioBuffer.duration * 1000;
    const stepMs = totalMs / Math.max(words.length, 1);

    this.head.speakAudio({
      audio: audioBuffer,
      words,
      wtimes: words.map((_, i) => Math.round(i * stepMs)),
      wdurations: words.map(() => Math.round(stepMs)),
    });
  }

   stop(): void {
    if (!this.head) return;

    this.head.stopSpeaking();
  }

  setMood(mood: AvatarMood): void {
    if (!this.head) return;
    this.head.setMood(mood);
  }
}
