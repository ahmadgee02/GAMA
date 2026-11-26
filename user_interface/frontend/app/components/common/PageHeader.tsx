import { FC, ReactNode } from 'react'

interface Props {
    title: string;
    description?: string;
    action?: ReactNode;
}

const PageHeader: FC<Props> = ({ title, description, action }) => {
    return (
        <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
                <h1 className="font-semibold text-fg">{title}</h1>
                {description && <p className="mt-1 text-sm text-subtle">{description}</p>}
            </div>
            {action && <div className="shrink-0">{action}</div>}
        </div>
    )
}

export default PageHeader;
