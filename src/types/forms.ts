export interface FieldState {
  label: string;
  helperText?: string | undefined;
  error?: string | undefined;
  rightElement?: React.ReactNode
}

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}
