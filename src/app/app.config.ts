import { ApplicationConfig, inject, provideAppInitializer } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { KokoroService } from './tts/kokoro.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideAppInitializer(() => {
      const kokoroService = inject(KokoroService);
      // Starts downloading & compiling WebGPU shaders immediately on launch
      // without blocking the initial page render
      kokoroService.preload();
    })
  ]
};