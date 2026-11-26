import { FC, useEffect } from 'react';
import Modal from '../common/Modal';
import { useFormik, ErrorMessage, Field, FormikProvider } from "formik";
import * as Yup from "yup";
import ErrMsg from '../common/form/ErrMsg';

// validation schema
const validationSchema = Yup.object({
    name: Yup.string()
        .matches(/^[A-Za-z ]+/, 'Please enter valid name')
});

interface Props {
    initName: string;
    isOpen: boolean;
    setOpen: (open: boolean) => void;
    saveAgent: (name: string) => void;
}

const SaveAgentModal: FC<Props> = (props) => {
    const { initName, isOpen, setOpen, saveAgent } = props;

    const formik = useFormik({
        initialValues: {
            name: initName
        },
        validationSchema,
        onSubmit: async (values) => {
            setOpen(false);

            saveAgent(values.name);
        },

    });

    const { values, handleChange, handleSubmit, setFieldValue, isValid } = formik;

    useEffect(() => {
        setFieldValue("name", initName)
    }, [initName])

    const onClose = () => {
        setOpen(false);
        formik.resetForm();
    }


    return (
        <Modal open={isOpen} onClose={onClose}>
            <h3 className="font-semibold text-fg">Save Agent</h3>
            <FormikProvider value={formik}>
                <form onSubmit={handleSubmit}>
                    <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-8 ">
                        <div className="sm:col-span-4">
                            <label htmlFor="name" className="label">
                                Name
                            </label>
                            <div className="mt-2">
                                <Field
                                    id="name"
                                    name="name"
                                    type="text"
                                    autoComplete="off"
                                    className="input"
                                    onChange={handleChange}
                                    value={values.name}
                                />
                                <ErrorMessage name={"name"} component={ErrMsg} />
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 flex items-center justify-end gap-2">
                        <button
                            onClick={onClose}
                            type="button"
                            className="btn btn-ghost">
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={!isValid}
                            className="btn btn-primary"
                        >
                            Save
                        </button>
                    </div>
                </form>
            </FormikProvider>

        </Modal>
    );
};

export default SaveAgentModal;
