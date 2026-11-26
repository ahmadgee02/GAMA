import { FC, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { CheckIcon, ChevronDownIcon } from '@heroicons/react/20/solid'
import { selectAgent, selectAgentLoaded, setAgentLoaded } from "@/store/redux/chatSlice";
import { useParams } from 'next/navigation'

interface Props {
    setIsSaveAgentOpen: (open: boolean) => void;
    setIsEditMode: (editMode: boolean) => void;
    sendUserMove: (move: string) => void;
    loadAgent: (agentId: string) => void;
}

const AgentActions: FC<Props> = (props) => {
    const { setIsSaveAgentOpen, setIsEditMode, sendUserMove, loadAgent } = props;
    const dispatch = useAppDispatch();

    const agentLoaded = useAppSelector(selectAgentLoaded);
    const agent = useAppSelector(selectAgent);
    const { slug } = useParams();

    const [selected, setSelected] = useState(null! as any); // try to remove this


    const listSelectFun = (selectedMove: any) => {
        sendUserMove(selectedMove)

        setSelected(selectedMove)
    }

    const onClickLoadAgent = () => {
        loadAgent(slug?.toString() || "")
        dispatch(setAgentLoaded(true))
    }

    if (!agent) {
        return null!
    }

    return (
        <div className="panel sticky bottom-0 mt-3 flex flex-wrap items-center gap-2 p-3">
            {agentLoaded ?
                <>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setIsEditMode(true)}
                    >
                        Open Editor
                    </button>

                    <Listbox value={selected} onChange={listSelectFun}>
                        <div className="relative w-52">
                            <ListboxButton className="select-btn">
                                <span className="col-start-1 row-start-1 truncate">{selected || "Select User Move"}</span>
                                <ChevronDownIcon aria-hidden="true" className="col-start-1 row-start-1 size-4 self-center justify-self-end text-subtle" />
                            </ListboxButton>

                            <ListboxOptions
                                transition
                                className="select-options bottom-full mb-1 focus:outline-hidden"
                            >
                                {agent.gameMoves?.map((option: string) => (
                                    <ListboxOption
                                        key={option}
                                        value={option}
                                        className="select-option group flex items-center justify-between"
                                    >
                                        <span>{option}</span>
                                        <CheckIcon aria-hidden="true" className="size-4 text-brand-strong group-not-data-selected:hidden" />
                                    </ListboxOption>
                                ))}
                            </ListboxOptions>
                        </div>
                    </Listbox>

                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => setIsSaveAgentOpen(true)}
                    >
                        Save
                    </button>
                </>
                :
                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={onClickLoadAgent}
                >
                    Load Agent
                </button>
            }
        </div>
    )
}

export default AgentActions;
