export interface AiProvider {
  generateTemplate(prompt: string, options?: any): Promise<any>;
}
