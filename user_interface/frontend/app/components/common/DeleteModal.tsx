'use client'

import { FC } from 'react'
import { DialogTitle } from '@headlessui/react'
import Modal from '../common/Modal';

interface Props {
    title: string;
    open: boolean;
    setOpen: (open: string) => void
    onDelete: () => void;
}


const DeleteModal: FC<Props> = (props) => {
    const { open, setOpen, title, onDelete } = props;

    return (
        <Modal open={open} onClose={() => setOpen(null!)} size="md">
            <DialogTitle as="h3" className="font-semibold text-fg">
                {title}
            </DialogTitle>

            <p className="mt-2 text-sm text-subtle">
                This permanently deletes the item and its data. This cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-2">
                <button
                    type="button"
                    data-autofocus
                    onClick={() => setOpen(null!)}
                    className="btn btn-secondary"
                >
                    Cancel
                </button>
                <button
                    type="button"
                    onClick={onDelete}
                    className="btn btn-danger"
                >
                    Delete
                </button>
            </div>
        </Modal>
    )
}

export default DeleteModal;
