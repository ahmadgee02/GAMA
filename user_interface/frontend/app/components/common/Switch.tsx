import { FC } from 'react'

interface Props {
    checked: boolean;
    label: string;
    name?: string;
    id?: string;
}

/** Read-only on/off indicator used in tables. */
const Switch: FC<Props> = ({ checked, label, name, id }) => {
    return (
        <div className="switch">
            <span className="switch-knob" />
            <input
                type="checkbox"
                className="switch-input"
                id={id}
                name={name}
                aria-label={label}
                checked={checked}
                readOnly
                disabled
            />
        </div>
    )
}

export default Switch;
