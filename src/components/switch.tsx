import { useCallback, useId, useState } from 'react';
import type {ComponentProps, ReactNode} from 'react';
import CheckBoxOutlineBlankSharp from '@mui/icons-material/CheckBoxOutlineBlankSharp';
import CheckBoxSharp from '@mui/icons-material/CheckBoxSharp'

type SwitchProps = {
    label: ReactNode;
    checked?: boolean;
    defaultChecked?: boolean;
    onToggle?: (next: boolean) => void;
    disabled?: boolean;
    name?: string;
} & Omit<ComponentProps<'button'>, 'type' | 'role' | 'disabled' | 'onToggle'>;

export default function Switch({
    label,
    checked,
    defaultChecked = false,
    onToggle,
    disabled = false,
    name,
    id,
    ...rest
}: SwitchProps) {
    const isControlled = checked !== undefined;
    const [internalChecked, setInternalChecked] = useState<boolean>(defaultChecked);
    const isOn = isControlled ? checked : internalChecked;

    const autoId = useId();
    const buttonId = id ?? `switch-${autoId}`;

    const toggle = useCallback(() => {
        const next = !isOn;
        if (!isControlled) setInternalChecked(next);
        onToggle?.(next);
    }, [isControlled, isOn, onToggle]);

    return (
        <>
            <button
                {...rest}
                className="switch_button"
                id={buttonId}
                type="button"
                role="switch"
                aria-checked={isOn}
                disabled={disabled}
                onClick={toggle}
                data-checked={isOn ? "true" : "false"}
            >
                {isOn ?
                    (<CheckBoxSharp className="switch_button_checkbox switch_button_checkbox_checked" />) :
                    (<CheckBoxOutlineBlankSharp className="switch_button_checkbox switch_button_checkbox_unchecked" />)}
                <span>{label}</span>
            </button>

            {name && <input type="hidden" name={name} value={isOn ? "on" : "off"} />}
        </>
    )
}