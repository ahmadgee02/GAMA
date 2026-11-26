'use client'
import { FC } from 'react'
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react'

interface Props {
    open: boolean;
    onClose: (open: boolean) => void;
    children: React.ReactNode;
    size?: 'md' | 'lg';
}

const Modal: FC<Props> = (props) => {
    const { open, onClose, children, size = 'lg' } = props;

    return (
        <Dialog open={open} onClose={onClose} className="relative z-[400]">
            <DialogBackdrop transition className="dialog-backdrop" />

            <div className="fixed inset-0 w-screen overflow-y-auto">
                <div className="flex min-h-full items-end justify-center p-4 sm:items-center">
                    <DialogPanel
                        transition
                        className={`dialog-panel ${size === 'md' ? 'sm:max-w-md' : 'sm:max-w-3xl'}`}
                    >
                        {children}
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    )
}

export default Modal;
