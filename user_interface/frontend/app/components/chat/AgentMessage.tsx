import { ExtraDataType, Message } from "@/types";
import { FC, useState } from "react";
import { Collapse } from 'react-collapse';
import CodeEditor from "./CodeEditor";

interface Props {
    message: Message;
}

const AgentMessage: FC<Props> = (props) => {
    const { message } = props;
    const [collapsed, setCollaped] = useState<boolean>(false)

    return (
        <div className={`turn ${message.role === "user" ? "turn--user" : ""}`}>
            <div className="turn-head">{message.heading}</div>

            {message.type === ExtraDataType.Code ? (
                <div className="turn-code">
                    <CodeEditor readOnly value={message.text as string} />
                </div>
            ) : (
                <div className="turn-body">
                    {message.text}
                </div>
            )}

            {!!message.data?.length &&
                <button
                    type="button"
                    onClick={() => setCollaped(!collapsed)}
                    aria-expanded={collapsed}
                    className="link-action justify-self-start"
                >
                    {collapsed ? "Hide" : "Show more"}
                </button>
            }

            <Collapse checkTimeout={1000} isOpened={collapsed}>
                {message.data?.map(msg => (
                    <div key={msg.heading} className="mt-4 grid gap-1.5">
                        <div className="turn-head">{msg.heading}</div>

                        {msg.type === ExtraDataType.Code ? (
                            <div className="turn-code">
                                <CodeEditor readOnly value={msg.text as string} />
                            </div>
                        ) : (
                            <div className="turn-body">
                                {msg.text}
                            </div>
                        )}
                    </div>
                ))}
            </Collapse>
        </div>
    );
}

export default AgentMessage;
