'use client'

import { FC } from 'react'
import { Label, Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { ChevronUpDownIcon } from '@heroicons/react/16/solid'
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { selectIncontextGameStratergyExamples } from "@/store/redux/pageSlice"
import { setIncontextExample, selectIncontextExample } from "@/store/redux/chatSlice"
import { IncontextExample } from '@/types';

const GameStratergyMode: FC = () => {
    const dispatch = useAppDispatch();
    const incontextStratergyExamples = useAppSelector(selectIncontextGameStratergyExamples);
    const selectedIncontextExample = useAppSelector(selectIncontextExample);

    const onSelectIncontextExample = (example: IncontextExample) => {
        dispatch(setIncontextExample(example));
    }

    return (
        <div className='items-center min-h-screen'>
            <div className='max-w-sm mx-auto '>
                <Listbox value={selectedIncontextExample} onChange={onSelectIncontextExample} >
                    <Label className="label mt-4">Select Incontext Stratergy Example</Label>
                    <div className="relative mt-2">
                        <ListboxButton className="select-btn">
                            <span className="col-start-1 row-start-1 truncate pr-6">{selectedIncontextExample?.name}</span>
                            <ChevronUpDownIcon
                                aria-hidden="true"
                                className="col-start-1 row-start-1 size-4 self-center justify-self-end text-subtle"
                            />
                        </ListboxButton>

                        <ListboxOptions
                            transition
                            className="select-options focus:outline-hidden"
                        >
                            {incontextStratergyExamples.map((example) => (
                                <ListboxOption
                                    key={example._id}
                                    value={example}
                                    className="select-option"
                                >
                                    <span className="block truncate">{example.name}</span>
                                </ListboxOption>
                            ))}
                        </ListboxOptions>
                    </div>
                </Listbox>

                <button
                    type="button"
                    className="btn btn-primary mt-4 w-full"
                    // onClick={() => setAddOpen(true)}
                >
                    Start
                </button>
            </div>
        </div>
    )
}

export default GameStratergyMode;