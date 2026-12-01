declare module '@met4citizen/talkinghead' {
  export class TalkingHead {
    constructor(node: HTMLElement, opt?: Record<string, any>);
    showAvatar(avatar: Record<string, any>, onprogress?: (ev: ProgressEvent) => void): Promise<void>;
    speakAudio(audio: Record<string, any>, opt?: Record<string, any>, onsubtitles?: (node: any) => void): void;
    stopSpeaking(): void;
    setMood(mood: string): void;
    lipsync: Record<string, any>;
    [key: string]: any;
  }
}

declare module '@met4citizen/talkinghead/modules/lipsync-en.mjs' {
  export class LipsyncEn {
    constructor(opt?: Record<string, any>);
    [key: string]: any;
  }
}
