import { FC, useEffect, useState } from 'react';
import CodeEditor from './CodeEditor';
import Modal from '../common/Modal';
import { useAppDispatch } from "@/store/hooks";
import { updateAgentGameRules } from '../../store/redux/chatSlice';

interface Props {
    isOpen: boolean
    value: string;
    onCancel: () => void;
    onSave: (code: string) => void;
}

const GameRuleEditModal: FC<Props> = (props) => {
    const dispatch = useAppDispatch();
    const { isOpen, value, onCancel, onSave } = props;
    const [code, setCode] = useState<string | undefined>(undefined);

    const handleSave = () => {
        if (code) {
            onSave(code);
            dispatch(updateAgentGameRules(code))
            onCancel();
        }
    };

    useEffect(() => {
        setCode(value)
    }, [value])

    return (
        <Modal open={isOpen} onClose={() => onCancel()}>
            <h3 className="mb-3 font-semibold text-fg">Prolog code editor</h3>
            <div style={{
                height: `600px`
            }}>
                {isOpen && <CodeEditor value={value} onChange={setCode} />}
            </div>
            <div className="mt-6 flex items-center justify-end gap-2">
                <button
                    onClick={onCancel}
                    type="button"
                    className="btn btn-ghost">
                    Cancel
                </button>

                <button
                    onClick={handleSave}
                    type="submit"
                    disabled={!code}
                    className="btn btn-primary"
                >
                    Save
                </button>
            </div>
        </Modal>
    );
};

export default GameRuleEditModal;
