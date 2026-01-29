
export interface Persona {
  id: number;
  name: string;
  concept: string;
  characteristics: string;
  dialogue: string;
}

export interface EmoticonTheme {
  id: number;
  name: string;
  description: string;
  examples: string;
}

export interface GeneratedEmoticon {
  themeId: number;
  themeName: string;
  imageUrl: string;
  isLoading: boolean;
  error?: string;
}
