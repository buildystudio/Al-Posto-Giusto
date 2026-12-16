export interface WebMCPParameterProperty {
  type: 'string' | 'number' | 'integer' | 'boolean';
  description: string;
  enum?: string[];
  minimum?: number;
  maximum?: number;
  format?: string;
}

export interface WebMCPTool {
  name: string;
  description: string;
  endpoint: string;
  method: 'GET' | 'POST' | 'CLIENT_ACTION';
  requiresAuth: boolean;
  rateLimit: string;
  parameters: {
    type: 'object';
    properties: Record<string, WebMCPParameterProperty>;
    required: string[];
  };
}

export interface WebMCPSchema {
  $schema: string;
  name: string;
  description: string;
  tools: WebMCPTool[];
}
