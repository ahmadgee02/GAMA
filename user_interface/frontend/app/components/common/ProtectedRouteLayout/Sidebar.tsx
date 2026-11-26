'use client';

import { FC, useEffect, useState } from 'react';
import {
    Dialog,
    DialogBackdrop,
    DialogPanel,
} from '@headlessui/react';
import {
    ArrowDownTrayIcon,
    DocumentTextIcon,
    LightBulbIcon,
    PuzzlePieceIcon,
    Squares2X2Icon,
    TrashIcon,
    UsersIcon,
    XMarkIcon,
} from '@heroicons/react/24/outline';
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { getAllAgentsHistory, selectPrioritizedAgentHistory, deleteAgent, exportAgents } from '@/store/redux/pageSlice';
import { usePathname } from 'next/navigation'
import DeleteModal from "@/components/common/DeleteModal";
import Brand from "@/components/common/Brand";
import { isUserAdmin } from '@/store/redux/authSlice';

const navigation = [
    { name: 'Dashboard', href: '/', icon: Squares2X2Icon, adminPage: false },
    { name: 'Incontext Examples', href: '/incontext-examples', icon: DocumentTextIcon, adminPage: false },
    { name: 'Games', href: '/prompt/game', icon: PuzzlePieceIcon, adminPage: false },
    { name: 'Stratergies', href: '/prompt/stratergy', icon: LightBulbIcon, adminPage: false },
    { name: 'Users', href: '/users', icon: UsersIcon, adminPage: true }
];

interface Props {
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
}

const Sidebar: FC<Props> = (props) => {
    const { sidebarOpen, setSidebarOpen } = props;
    const dispatch = useAppDispatch();
    const agentHistory = useAppSelector(selectPrioritizedAgentHistory);
    const pathname = usePathname()
    const isAdmin = useAppSelector(isUserAdmin)

    const [deleteOpen, setDeleteOpen] = useState<string>(null!);

    useEffect(() => {
        dispatch(getAllAgentsHistory())
    }, [])


    const onDelete = () => {
        dispatch(deleteAgent(deleteOpen))
        setDeleteOpen(null!)
    }

    const onTrashIconClick = (agentId: string) => {
        setSidebarOpen(false)
        setDeleteOpen(agentId)
    }

    const content = (
        <div className="flex h-full min-h-0 grow flex-col gap-y-5 px-3 pb-3">
            <div className="flex h-14 shrink-0 items-center px-2">
                <Brand />
            </div>

            <nav aria-label="Main" className="flex min-h-0 flex-1 flex-col gap-y-5">
                <ul role="list" className="space-y-0.5">
                    {navigation.filter(item => isAdmin || !item.adminPage).map((item) => (
                        <li key={item.name}>
                            <a
                                href={item.href}
                                aria-current={pathname === item.href ? 'page' : undefined}
                                className="nav-item"
                            >
                                <item.icon aria-hidden="true" className="size-5 shrink-0" />
                                {item.name}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="flex min-h-0 flex-1 flex-col">
                    <h2 className="px-2 pb-1.5 text-xs font-medium text-subtle">History</h2>
                    {agentHistory.length === 0 ?
                        <p className="px-2 text-sm text-subtle">Saved agents appear here.</p>
                        :
                        <ul role="list" className="hide-scrollbar min-h-0 flex-1 space-y-0.5 overflow-y-auto">
                            {agentHistory.map(({ _id, agentData }) => (
                                <li key={_id} className="group flex items-center gap-1">
                                    <a
                                        href={`/agents/${_id}`}
                                        aria-current={pathname === `/agents/${_id}` ? 'page' : undefined}
                                        className="nav-item min-w-0 flex-1"
                                    >
                                        <span className="truncate">{agentData.name}</span>
                                        {agentData.status !== "correct" &&
                                            <span className="chip chip--bad ml-auto shrink-0">{agentData.status}</span>
                                        }
                                    </a>
                                    {isAdmin &&
                                        <button
                                            type="button"
                                            onClick={() => onTrashIconClick(_id)}
                                            aria-label={`Delete ${agentData.name}`}
                                            className="link-action link-action--danger shrink-0 opacity-0 focus-visible:opacity-100 group-hover:opacity-100"
                                        >
                                            <TrashIcon aria-hidden="true" className="size-4" />
                                        </button>
                                    }
                                </li>
                            ))}
                        </ul>
                    }
                </div>

                <a
                    href="#"
                    onClick={() => dispatch(exportAgents())}
                    className="nav-item mt-auto border-t border-line pt-0"
                >
                    <ArrowDownTrayIcon aria-hidden="true" className="size-5 shrink-0" />
                    Export
                </a>
            </nav>
        </div>
    );

    return (
        <>
            <Dialog open={sidebarOpen} onClose={setSidebarOpen} className="relative z-[400] lg:hidden">
                <DialogBackdrop transition className="dialog-backdrop" />

                <div className="fixed inset-0 flex">
                    <DialogPanel
                        transition
                        className="relative flex h-dvh w-72 max-w-[85vw] flex-col border-r border-line bg-panel transition-transform duration-200 ease-out data-closed:-translate-x-full"
                    >
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(false)}
                            className="btn btn-ghost btn-sm absolute top-3 right-3"
                        >
                            <span className="sr-only">Close sidebar</span>
                            <XMarkIcon aria-hidden="true" className="size-5" />
                        </button>
                        {content}
                    </DialogPanel>
                </div>
            </Dialog>

            {/* Static sidebar for desktop */}
            <div className="hidden border-r border-line bg-panel lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64 lg:flex-col">
                {content}
            </div>

            <DeleteModal
                title={`Delete Agent`}
                open={!!deleteOpen}
                setOpen={setDeleteOpen}
                onDelete={onDelete}
            />
        </>
    )
}


export default Sidebar;
