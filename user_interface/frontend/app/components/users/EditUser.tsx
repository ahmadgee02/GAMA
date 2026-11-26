'use client';

import { FC, useEffect } from 'react'
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react'
import { useFormik, ErrorMessage, Field, FormikProvider } from "formik";
import * as Yup from "yup";
import ErrMsg from "@/components/common/form/ErrMsg";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { editUser } from "@/store/redux/pageSlice";
import { selectUsers } from "@/store/redux/pageSlice";

interface Props {
    open: boolean;
    setOpen: (open: string) => void;
    userId: string;
}

// validation schema
const validationSchema = Yup.object({
    name: Yup.string()
        .matches(/^[A-Za-z ]+/, 'Please enter valid name')
        .required("Name is required"),
    email: Yup.string()
        .email('Invalid email')
        .required("Email is required")
});

const initialValues = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    isAdmin: true
}

const EditUser: FC<Props> = (props) => {
    const { open, setOpen, userId } = props;
    const dispatch = useAppDispatch();
    const users = useAppSelector(selectUsers);

    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit: async (values, actions) => {
            setOpen(null!)

            const res = await dispatch(editUser(values, userId));

            if (res) {
                actions.resetForm()
            } else {
                setOpen(userId)
            }
        },
    });

    const { values, handleChange, handleSubmit, setFieldValue } = formik

    useEffect(() => {
        const user = users.find(user => user._id === userId);

        if (user) {
            setFieldValue("name", user.name);
            setFieldValue("email", user.email);
            setFieldValue("isAdmin", user.isAdmin);
        }
    }, [userId])

    console.log({ values, userId })

    return (
        <div>
            <Dialog open={open} onClose={() => setOpen(null!)} className="relative z-[400]">
                <DialogBackdrop
                    transition
                    className="dialog-backdrop"
                />

                <div className="fixed inset-0 w-screen overflow-y-auto">
                    <div className="flex min-h-full items-end justify-center p-4 sm:items-center">
                        <DialogPanel
                            transition
                            className="dialog-panel sm:max-w-lg"
                        >
                            <FormikProvider value={formik}>
                                <form onSubmit={handleSubmit}>
                                    <div className="space-y-12">
                                        <div className="border-b border-line pb-6">
                                            <h2 className="font-semibold text-fg">Edit User</h2>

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
                                                        Email address
                                                    </label>
                                                    <div className="mt-2">
                                                        <Field
                                                            id="email"
                                                            name="email"
                                                            type="email"
                                                            autoComplete="email"
                                                            className="input"
                                                            onChange={handleChange}
                                                            value={values.email}
                                                        />
                                                        <ErrorMessage name={"email"} component={ErrMsg} />
                                                    </div>
                                                </div>

                                                <div className="sm:col-span-4">
                                                    <label htmlFor="email" className="label">
                                                        Password
                                                    </label>
                                                    <div className="mt-2">
                                                        <Field
                                                            id="password"
                                                            name="password"
                                                            type="password"
                                                            autoComplete="password"
                                                            className="input"
                                                            onChange={handleChange}
                                                            value={values.password}
                                                        />
                                                        <ErrorMessage name={"password"} component={ErrMsg} />
                                                    </div>
                                                </div>

                                                <div className="sm:col-span-4">
                                                    <label htmlFor="email" className="label">
                                                        Confirm Password
                                                    </label>
                                                    <div className="mt-2">
                                                        <Field
                                                            id="confirmPassword"
                                                            name="confirmPassword"
                                                            type="password"
                                                            autoComplete="off"
                                                            className="input"
                                                            onChange={handleChange}
                                                            value={values.confirmPassword}
                                                        />
                                                        <ErrorMessage name={"confirmPassword"} component={ErrMsg} />
                                                    </div>
                                                </div>
                                                <div className="sm:col-span-4">
                                                    <div className="flex items-center justify-between">
                                                        <span className="flex grow flex-col">
                                                            <label className="text-sm font-medium text-fg" id="availability-label">Admin User</label>
                                                            <span className="text-sm text-subtle" id="availability-description">Nulla amet tempus sit accumsan. Aliquet turpis sed sit lacinia.</span>
                                                        </span>
                                                        <div className="switch">
                                                            <span className="switch-knob"></span>
                                                            <Field
                                                                type="checkbox"
                                                                className="switch-input"
                                                                id="isAdmin" name="isAdmin"
                                                                aria-labelledby="availability-label"
                                                                aria-describedby="availability-description"
                                                                onChange={handleChange}
                                                                checked={values.isAdmin}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-6 flex items-center justify-end gap-2">
                                        <button
                                            onClick={() => setOpen(null!)}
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
                        </DialogPanel>
                    </div>
                </div>
            </Dialog>
        </div>
    )
}

export default EditUser;