import type {FC, JSX, MouseEventHandler, ReactNode} from "react";

export type ButtonProps = {
  onClick: MouseEventHandler<HTMLButtonElement>;
  label?: string;
  disabled?: boolean;
  unstyled?: boolean;
  additionalClasses?: string;
  children?: ReactNode;
}

export const Button: FC<ButtonProps> = ({onClick, label, disabled, unstyled, additionalClasses, children}): JSX.Element =>
  <button
    aria-label={label}
    className={unstyled ? additionalClasses : `px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-600 ${additionalClasses ?? ""} ${disabled ? "opacity-50" : undefined}`}
    onClick={onClick}
    disabled={disabled} >
    {children}
  </button>
