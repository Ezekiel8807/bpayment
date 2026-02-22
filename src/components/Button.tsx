import { buttonType } from "@/types/componentsType";

export function Button({
  children,
  btnType,
  btnStyle,
  btnDisable,
  btnAction,
}: buttonType) {
  return (
    <button
      type={btnType}
      className={btnStyle}
      disabled={btnDisable}
      onClick={btnAction}
    >
      {children}
    </button>
  );
}
