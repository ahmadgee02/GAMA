import { useState, FC, useEffect, useRef } from 'react';
import ChatBox from './ChatBox';
import WebSocketHook from "@/hooks/WebSocketHook"
import { selectPrompt, selectIncontextExample, selectMessagesHistory, selectDescription, selectLoading, selectAgent, selectMode, selectAgentLoaded } from '../../store/redux/chatSlice';
import { useAppSelector } from "@/store/hooks";
import GameRuleEditModal from './GameRuleEditModal';
import AgentMessage from './AgentMessage';
import SaveAgentModal from './SaveAgentModal';
import AgentActions from './AgentActions';

const ChatScreen: FC = () => {
    const loading = useAppSelector(selectLoading);
    const prompt = useAppSelector(selectPrompt);
    const example = useAppSelector(selectIncontextExample);
    const description = useAppSelector(selectDescription);
    const messages = useAppSelector(selectMessagesHistory);
    const agent = useAppSelector(selectAgent);
    const mode = useAppSelector(selectMode);
    const messagesEndRef = useRef<HTMLDivElement | null>(null);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isSaveAgentOpen, setIsSaveAgentOpen] = useState(false);

    const {
        authenticateConneection,
        sendPrompt,
        sendIncontextExample,
        sendDescription,
        sendEditCode,
        sendUserMove,
        saveAgentHistory,
        saveAgentName,
        loadAgent,
        setAgentMode
    } = WebSocketHook()

    useEffect(() => {
        if (prompt && example) {
            authenticateConneection();
            sendPrompt(prompt, mode);
            sendIncontextExample(example);
            setAgentMode(mode)
        }
    }, [])

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);



    const saveAgent = (name: string) => {
        saveAgentName(name);
        saveAgentHistory(messages);
    }

    return (
        <div className="flex h-[calc(100dvh-3.5rem-3rem)] flex-col">
            <div className="hide-scrollbar flex-1 space-y-5 overflow-y-auto py-2">
                {messages.length === 0 && !loading && !agent &&
                    <div className="mx-auto max-w-md pt-16 text-center">
                        <h2 className="font-semibold text-fg">Describe a game or strategy</h2>
                        <p className="mt-1 text-sm text-subtle">
                            The agent turns your description into Prolog and checks it against the example you picked.
                        </p>
                    </div>
                }
                {messages.map((msg, index) => (
                    <AgentMessage message={msg} key={index} />
                ))}
                {loading && (
                    <div role="status" aria-live="polite" className="turn">
                        <div className="turn-head">Agent</div>
                        <div className="turn-body space-y-2">
                            <p className="text-subtle">Autoformalizing the description…</p>
                            <div className="skeleton h-3 w-3/4" />
                            <div className="skeleton h-3 w-1/2" />
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            {(!description && !agent) &&
                <div className="sticky bottom-0 pt-3">
                    <ChatBox
                        sendDescription={sendDescription}
                        prompt={prompt}
                        example={example}
                        mode={mode}
                    />
                </div>
            }
            <AgentActions
                sendUserMove={sendUserMove}
                setIsEditMode={setIsEditMode}
                setIsSaveAgentOpen={setIsSaveAgentOpen}
                loadAgent={loadAgent}
            />

            <GameRuleEditModal
                isOpen={isEditMode}
                onCancel={() => setIsEditMode(false)}
                value={agent?.gameRules}
                onSave={sendEditCode}
            />

            <SaveAgentModal
                initName={agent?.name}
                isOpen={isSaveAgentOpen}
                setOpen={setIsSaveAgentOpen}
                saveAgent={saveAgent}
            />
        </div>
    );
}

export default ChatScreen;