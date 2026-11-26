import { FC, ReactNode } from 'react'

interface Props {
    title: string;
    description: string;
    action?: ReactNode;
}

const EmptyState: FC<Props> = ({ title, description, action }) => {
    return (
        <div className="flex flex-col items-center px-6 py-14 text-center">
            <h2 className="font-semibold text-fg">{title}</h2>
            <p className="mt-1 max-w-sm text-sm text-subtle">{description}</p>
            {action && <div className="mt-5">{action}</div>}
        </div>
    )
}

export default EmptyState;
