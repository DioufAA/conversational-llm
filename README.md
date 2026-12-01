# ConversationalLlmApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

## Setup & External Assets

To keep this repository lightweight and respect third-party asset licenses, large AI model weights (`.onnx`) and 3D avatar files (`.glb`) are excluded via `.gitignore`. Before running the app locally, download and place the following files into your project, specifically into the public folder:

### 1. Kokoro TTS Model (`.onnx`)
1. Download the Kokoro TTS ONNX model file (e.g., `kokoro-v1.0.onnx`) from the official [Kokoro-82M / ONNX Hugging Face repository](https://huggingface.co).
2. Place the `.onnx` file inside `[public/models/]`. The source code is set to use `Kokoro-82M-v1.0-ONNX`, you can either change the source code for your preferred model, or download the model's .onnx into `[public/models/Kokoro-82M-v1.0-ONNX/onnx]`
3. Also create `[public/lipsync]` and add kokoro's `lipsync-en.js` file as it won't run locally otherwise. The source code already points to this.
4. Furthermore create `[public/wasm]` and add the ONNX runtime model you want to use along with the WebGPU + WebAssembly runtime binary and loader. This project is set to work with the webGPU variant.
### 2. 3D Avatar (`.glb`)
1. Download a compatible rigged `.glb` avatar from the [met4citizen/TalkingHead repository](https://github.com) or export your own via Ready Player Me / Avaturn / Blender (MPFB).
2. Place the `.glb` file inside `[public/avatars/]` and ensure the filename matches `[brunette.glb]` (or update the path in `[src/app/avatar/avatar.service.ts]`).
### 3. Local Ollama
The current project is set to use a self-hosted ollama model (specifically llama3.2)

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
