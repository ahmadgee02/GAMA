'use client'
import { FC } from 'react'
import { useFormik, ErrorMessage, Field, FormikProvider } from "formik";
import ErrMsg from "@/components/common/form/ErrMsg";
import { IncontextType } from '@/types';

interface Props {
    formik: ReturnType<typeof useFormik<any>>;
    onClose: () => void;
}

const IncotextExampleForm: FC<Props> = (props) => {
    const { formik, onClose } = props;

    const { values, handleChange, handleSubmit } = formik

    const incontextTypes = [
        IncontextType.Game,
        IncontextType.Stratergy,
        IncontextType.GameStratergy
    ]

    return (
        <FormikProvider value={formik}>
            <form onSubmit={handleSubmit}>
                <div className="space-y-12">
                    <div className="border-b border-line pb-6">
                        <h2 className="font-semibold text-fg">Add Example</h2>

                        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 ">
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

                            <div className="sm:col-span-4">
                                <label htmlFor="email" className="label">
                                    Type
                                </label>
                                <div className="mt-2">
                                    <Field
                                        id="type"
                                        name="type"
                                        as="select"
                                        className="input"
                                        onChange={handleChange}
                                        value={values.type}
                                    >
                                        <option value=""></option>
                                        {incontextTypes.map(type => 
                                            <option key={type} value={type}>{type}</option>
                                        )}
                                    </Field>

                                    <ErrorMessage name={"type"} component={ErrMsg} />
                                </div>
                            </div>

                            <div className="sm:col-span-4">
                                <label htmlFor="email" className="label">
                                    Short Description
                                </label>
                                <div className="mt-2">
                                    <Field
                                        id="shortDescription"
                                        name="shortDescription"
                                        className="input"
                                        onChange={handleChange}
                                        value={values.shortDescription}
                                    />
                                    <ErrorMessage name={"shortDescription"} component={ErrMsg} />
                                </div>
                            </div>

                            <div className="sm:col-span-4">
                                <label htmlFor="email" className="label">
                                    Description
                                </label>
                                <div className="mt-2">
                                    <Field
                                        id="description"
                                        name="description"
                                        as="textarea"
                                        rows="12"
                                        className="input"
                                        onChange={handleChange}
                                        value={values.description}
                                    />
                                    <ErrorMessage name={"description"} component={ErrMsg} />
                                </div>
                            </div>

                            <div className="sm:col-span-4">
                                <div className="flex items-center justify-between">
                                    <span className="flex grow flex-col">
                                        <label className="text-sm font-medium text-fg" id="availability-label">Enable Example</label>
                                        <span className="text-sm text-subtle" id="availability-description">A disabled example will not show on dashboard screen.</span>
                                    </span>
                                    <div className="switch">
                                        <span className="switch-knob"></span>
                                        <Field
                                            type="checkbox"
                                            className="switch-input"
                                            id="isEnabled"
                                            name="isEnabled"
                                            aria-labelledby="availability-label"
                                            aria-describedby="availability-description"
                                            onChange={handleChange}
                                            checked={values.isEnabled}
                                        />
                                    </div>
                                </div>
                            </div>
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
                        className="btn btn-primary"
                    >
                        Save
                    </button>
                </div>
            </form>
        </FormikProvider>
    )
}

export default IncotextExampleForm;