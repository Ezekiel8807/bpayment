// button component type
export type buttonType = {
  children: React.ReactNode;
  btnType?: "submit" | "reset" | "button" | undefined;
  btnStyle: string;
  btnDisable?: boolean;
  btnAction?: () => void;
};

// button component type
export type AccountType = {
  children: React.ReactNode;
  btnType?: "submit" | "reset" | "button" | undefined;
  btnStyle: string;
  btnDisable?: boolean;
  btnAction?: () => void;
};
