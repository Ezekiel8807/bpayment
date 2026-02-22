// button
export type buttonType = {
  children: React.ReactNode;
  btnType?: "submit" | "reset" | "button" | undefined;
  btnStyle: string;
  btnDisable?: boolean;
  btnAction?: () => void;
};
