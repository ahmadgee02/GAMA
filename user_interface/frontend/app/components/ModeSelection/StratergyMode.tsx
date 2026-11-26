'use client'

import { FC } from 'react'
import { Label, Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { ChevronUpDownIcon } from '@heroicons/react/16/solid'
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { selectIncontextStratergyExamples, selectGames } from "@/store/redux/pageSlice"
import { setIncontextExample, selectIncontextExample, selectPrompt, setPrompt } from "@/store/redux/chatSlice"
import { IncontextExample, Prompt } from '@/types';

const StratergyMode: FC = () => {
    const dispatch = useAppDispatch();
    const games = useAppSelector(selectGames);
    const incontextStratergyExamples = useAppSelector(selectIncontextStratergyExamples);
    const selectedIncontextExample = useAppSelector(selectIncontextExample);
    const selectedPrompt = useAppSelector(selectPrompt);

    const onSelectIncontextExample = (example: IncontextExample) => {
        dispatch(setIncontextExample(example));
    }

    const onSelectPrompt = (prompt: Prompt) => {
        dispatch(setPrompt(prompt));
    }

    return (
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

                <Listbox value={selectedPrompt} onChange={onSelectPrompt}>
                    <Label className="label mt-4">Select Game</Label>
                    <div className="relative mt-2">
                        <ListboxButton className="select-btn">
                            <span className="col-start-1 row-start-1 truncate pr-6">{selectedPrompt?.name}</span>
                            <ChevronUpDownIcon
                                aria-hidden="true"
                                className="col-start-1 row-start-1 size-4 self-center justify-self-end text-subtle"
                            />
                        </ListboxButton>

                        <ListboxOptions
                            transition
                            className="select-options focus:outline-hidden"
                        >
                            {games.map((game) => (
                                <ListboxOption
                                    key={game._id}
                                    value={game}
                                    className="select-option"
                                >
                                    <span className="block truncate">{game?.name}</span>
                                </ListboxOption>
                            ))}
                        </ListboxOptions>
                    </div>
                </Listbox>
            </div>
    )
}

export default StratergyMode;