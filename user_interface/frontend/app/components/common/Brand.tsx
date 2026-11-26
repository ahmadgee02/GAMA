import { FC } from 'react'

interface Props {
    size?: 'md' | 'lg';
}

/** GAMA wordmark: a small mark built from the 2x2 payoff grid, then the name. */
const Brand: FC<Props> = ({ size = 'md' }) => {
    const box = size === 'lg' ? 'size-9' : 'size-7';
    const text = size === 'lg' ? 'text-xl' : 'text-base';

    return (
        <span className="inline-flex items-center gap-2.5">
            <span aria-hidden="true" className={`${box} grid shrink-0 grid-cols-2 gap-0.5 rounded-md bg-primary p-1`}>
                <span className="rounded-[2px] bg-on-primary" />
                <span className="rounded-[2px] bg-brand" />
                <span className="rounded-[2px] bg-brand" />
                <span className="rounded-[2px] bg-on-primary" />
            </span>
            <span className={`${text} font-semibold tracking-tight text-fg`}>GAMA</span>
        </span>
    )
}

export default Brand;
