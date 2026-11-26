'use client'

import { useState } from 'react'
import { DialogTitle } from '@headlessui/react'
import Modal from '../Modal'

/** Confirmation dialog. Not routed anywhere yet; the old placeholder copy is replaced with neutral text. */
const SuccessModal = () => {
    const [open, setOpen] = useState(true)

    return (
        <Modal open={open} onClose={setOpen} size="md">
            <DialogTitle as="h3" className="font-semibold text-fg">
                Done
            </DialogTitle>
            <p className="mt-2 text-sm text-subtle">Your changes were saved.</p>
            <div className="mt-6 flex justify-end">
                <button type="button" onClick={() => setOpen(false)} className="btn btn-primary">
                    Close
                </button>
            </div>
        </Modal>
    )
}

export default SuccessModal;
