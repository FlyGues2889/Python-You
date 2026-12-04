export interface PaletteCommand {
  id: string;
  title: string;
  group: string;
  icon?: string;
  keybinding?: string;
  subtitle?: string;
  run: () => unknown;
}
