export type THEME_MODE = "light" | "dark" | "system";

export interface THEME {
  dark: boolean;
  colors: {
    body: string;
    background: string;
    text: string;
    shadow: string;
    border: string;
    icon: string;
    white: string;
    black: string;
    primary: string;
  };
}
