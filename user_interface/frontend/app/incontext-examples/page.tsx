'use client';

import { FC, useEffect, useState } from "react";
import ProtectedRouteLayout from "@/components/common/ProtectedRouteLayout"
import AddIncontextExample from "@/components/incontextExamples/AddIncontextExample";
import EditIncontextExample from "@/components/incontextExamples/EditIncontextExample";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { selectLoading, selectIncontextExamples, getAllIncontextExamples, deleteIncontextExample } from "@/store/redux/pageSlice"
import Loading from "@/components/common/Loading";
import DeleteModal from "@/components/common/DeleteModal";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import Switch from "@/components/common/Switch";
import { isUserAdmin } from "@/store/redux/authSlice";

const IncontextExamples: FC = () => {
    const dispatch = useAppDispatch();
    const isAdmin = useAppSelector(isUserAdmin)

    const [addOpen, setAddOpen] = useState(false);
    const [editOpen, setEditOpen] = useState<string>(null!);
    const [deleteOpen, setDeleteOpen] = useState<string>(null!);
    const loading = useAppSelector(selectLoading);
    const incontextExamples = useAppSelector(selectIncontextExamples);

    useEffect(() => {
        dispatch(getAllIncontextExamples());
    }, [])

    const onDelete = () => {
        dispatch(deleteIncontextExample(deleteOpen))
        setDeleteOpen(null!)
    }

    const addButton = isAdmin ? (
        <button type="button" className="btn btn-primary" onClick={() => setAddOpen(true)}>
            Add Example
        </button>
    ) : undefined;

    return (
        <ProtectedRouteLayout>
            {loading ?
                <Loading loading={loading} />
                :
                <div>
                    <PageHeader
                        title="Incontext Examples"
                        description="Worked examples the model sees before it autoformalizes a description."
                        action={addButton}
                    />

                    <div className="panel mt-6 overflow-x-auto">
                        {incontextExamples.length === 0 ?
                            <EmptyState
                                title="No examples yet"
                                description={isAdmin ? "Add an example to guide how descriptions are turned into Prolog." : "An admin has not added any yet."}
                                action={addButton}
                            />
                            :
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th scope="col">Name</th>
                                        <th scope="col">Description</th>
                                        <th scope="col">Type</th>
                                        <th scope="col">Enabled</th>
                                        {isAdmin && <th scope="col" className="text-right">Actions</th>}
                                    </tr>
                                </thead>

                                <tbody>
                                    {incontextExamples.map((example, idx) => (
                                        <tr key={idx}>
                                            <td className="cell-strong">{example.name}</td>

                                            <td className="text-subtle">{example.shortDescription}</td>
                                            <td>
                                                <span className="chip">{example.type}</span>
                                            </td>
                                            <td>
                                                <Switch id="isEnabled" name="isEnabled" label={`${example.name} enabled`} checked={example.isEnabled} />
                                            </td>
                                            {isAdmin &&
                                                <td className="cell-actions">
                                                    <button type="button" onClick={() => setEditOpen(example._id)} className="link-action">
                                                        Edit
                                                    </button>

                                                    <button type="button" onClick={() => setDeleteOpen(example._id)} className="link-action link-action--danger">
                                                        Delete
                                                    </button>
                                                </td>
                                            }
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        }
                    </div>
                </div>
            }

            <AddIncontextExample open={addOpen} setOpen={setAddOpen} />
            <EditIncontextExample incontextExampleId={editOpen} open={!!editOpen} setOpen={setEditOpen} />
            <DeleteModal
                title="Delete Incontext Example"
                open={!!deleteOpen}
                setOpen={setDeleteOpen}
                onDelete={onDelete}
            />
        </ProtectedRouteLayout>
    )
}

export default IncontextExamples;
