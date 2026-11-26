'use client'

import { FC, useMemo } from 'react'
import { Label, Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { ChevronUpDownIcon } from '@heroicons/react/16/solid'
import GameMode from './GameMode';
import StratergyMode from './StratergyMode';
import GameStratergyMode from './GameStratergyMode';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectMode, setAgentLoaded, setMode } from '@/store/redux/chatSlice';
import { Mode } from '@/types';

interface Props {
    setStartChat: (start: boolean) => void;
}

const SelectMode: FC<Props> = (props) => {
    const dispatch = useAppDispatch();
    const { setStartChat } = props;
    const mode = useAppSelector(selectMode);

    const SelectComponent = useMemo(() => {
        if (mode === Mode.Game) {
            return GameMode;
        }
        else if (mode === Mode.Stratergy) {
            return StratergyMode;
        }
        else if (mode === Mode.Game_Stratergy) {
            return GameStratergyMode;
        }
    }, [mode]);

    const setModeHandle = (mode: Mode) => {
        dispatch(setMode(mode))
        dispatch(setAgentLoaded(true))
    }

    const modes = [
        Mode.Game,
        Mode.Stratergy,
        Mode.Game_Stratergy
    ]

    return (
        <div>
            <div className='panel mx-auto mt-6 max-w-md p-6'>
                <Listbox value={mode} onChange={setModeHandle}>
                    <Label className="label">Select Mode</Label>
                    <div className="relative mt-2">
                        <ListboxButton className="select-btn">
                            <span className="col-start-1 row-start-1 truncate pr-6">{mode}</span>
                            <ChevronUpDownIcon
                                aria-hidden="true"
                                className="col-start-1 row-start-1 size-4 self-center justify-self-end text-subtle"
                            />
                        </ListboxButton>

                        <ListboxOptions
                            transition
                            className="select-options focus:outline-hidden"
                        >
                            {modes.map((mode) => (
                                <ListboxOption
                                    key={mode}
                                    value={mode}
                                    className="select-option"
                                >
                                    <span className="block truncate">{mode}</span>
                                </ListboxOption>
                            ))}
                        </ListboxOptions>
                    </div>
                </Listbox>

                {SelectComponent && <SelectComponent />}

                <button
                    type="button"
                    className="btn btn-primary mt-4 w-full"
                    onClick={() => setStartChat(true)}
                    disabled={!mode} // Disable if no prompt oe example is selected
                >
                    Start
                </button>
            </div>
        </div>
    )
}

export default SelectMode;