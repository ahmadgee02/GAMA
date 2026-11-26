'use client'

import { FC } from 'react'
import { IncontextExample, Mode, Prompt } from '@/types';
import { useFormik, FormikProvider } from 'formik';
import * as Yup from "yup";
import { useAppDispatch } from "@/store/hooks";
import { setDescription } from '../../store/redux/chatSlice';

interface Props {
    prompt: Prompt;
    example: IncontextExample,
    mode: Mode,
    sendDescription: (description: string) => void;
}

const initialValues = {
    description: "",
}

// validation schema
const validationSchema = Yup.object({
    description: Yup.string()
        .required("Description is required")
});

const ChatBox: FC<Props> = (props) => {
    const { prompt, example, mode, sendDescription } = props;
    const dispatch = useAppDispatch();

    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit: async (values, actions) => {
            const { description } = values;
            if (!description) {
                return;
            }

            sendDescription(description);

            dispatch(setDescription(description));
            actions.resetForm()
        },
    });

    const { values, handleChange, handleSubmit } = formik;

    const { description } = values;

    return (
        <FormikProvider value={formik}>
            <form onSubmit={handleSubmit} className="panel p-3">
                <label htmlFor="description" className="sr-only">Description</label>
                <textarea
                    id="description"
                    name="description"
                    rows={4}
                    placeholder="Write a description..."
                    className="input input--bare"
                    onChange={handleChange}
                    value={description}
                />

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                        {example &&
                            <span className="chip" title={example.name}>
                                Example: {example.name}
                            </span>
                        }

                        {prompt &&
                            <span className="chip" title={prompt?.name}>
                                {mode === Mode.Game ? Mode.Stratergy : Mode.Game}: {prompt?.name}
                            </span>
                        }
                    </div>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={!description}
                    >
                        Autoformalize
                    </button>
                </div>
            </form>
        </FormikProvider>
    )
}

export default ChatBox;
