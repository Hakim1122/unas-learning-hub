import type { PluginListenerHandle } from '@capacitor/core';
export interface LocalAiStatus { available: boolean; loaded: boolean; modelId: string; state: string; message: string; }
export interface LocalAiGenerateOptions { prompt: string; systemPrompt?: string; context?: Array<{source?: string; document?: string; section?: string; page?: number|null; text: string}>; maxTokens?: number; temperature?: number; }
export interface LocalAiGenerateResult { text: string; modelId: string; }
export interface LocalAiPlugin { getStatus(): Promise<LocalAiStatus>; load(): Promise<LocalAiStatus>; unload(): Promise<void>; generate(options: LocalAiGenerateOptions): Promise<LocalAiGenerateResult>; }
