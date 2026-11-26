'use client';

import { FC, useEffect, useState } from "react";
import ProtectedRouteLayout from "@/components/common/ProtectedRouteLayout"
import AddStratergy from "@/components/prompts/AddPrompt";
import EditStratergy from "@/components/prompts/EditPrompt";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { selectLoading, selectStratergies, getAllStratergies, deleteStratergy } from "@/store/redux/pageSlice"
import Loading from "@/components/common/Loading";
import PageHeader from "@/components/common/PageHeader";
import Switch from "@/components/common/Switch";
import DeleteModal from "@/components/common/DeleteModal";
import { truncate } from "@/utils"

const Stratergies: FC = () => {
    const dispatch = useAppDispatch();

    const [addOpen, setAddOpen] = useState(false);
    const [editOpen, setEditOpen] = useState<string>(null!);
    const [deleteOpen, setDeleteOpen] = useState<string>(null!);
    const loading = useAppSelector(selectLoading);
    const stratergies = useAppSelector(selectStratergies);

    useEffect(() => {
        dispatch(getAllStratergies());
    }, [])

    
    const onDelete = () => {
        dispatch(deleteStratergy(deleteOpen))
        setDeleteOpen(null!)
    }

    return (
        <ProtectedRouteLayout>
            {loading ?
                <Loading loading={loading} />
                :
                <div>
                    <PageHeader
                        title="Stratergies"
                        action={
                            <button type="button" className="btn btn-primary" onClick={() => setAddOpen(true)}>
                                Add Stratergy
                            </button>
                        }
                    />

                    <div className="panel mt-6 overflow-x-auto">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th scope="col">Name</th>
                                    <th scope="col">Description</th>
                                    <th scope="col">Enabled</th>
                                    <th scope="col" className="text-right">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {stratergies.map((stratergy, idx) => (
                                    <tr key={idx}>
                                        <td className="cell-strong">{stratergy.name}</td>
                                        <td className="text-subtle">{truncate(stratergy.shortDescription, 100)}</td>
                                        <td>
                                            <Switch id="isEnabled" name="isEnabled" label={`${stratergy.name} enabled`} checked={stratergy.isEnabled} />
                                        </td>
                                        <td className="cell-actions">
                                            <button type="button" onClick={() => setEditOpen(stratergy._id)} className="link-action">
                                                Edit
                                            </button>

                                            <button type="button" onClick={() => setDeleteOpen(stratergy._id)} className="link-action link-action--danger">
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            }

            <AddStratergy open={addOpen} setOpen={setAddOpen} />
            <EditStratergy incontextExampleId={editOpen} open={!!editOpen} setOpen={setEditOpen}  />
            <DeleteModal
                title="Delete Incontext Example"
                open={!!deleteOpen}
                setOpen={setDeleteOpen}
                onDelete={onDelete}
            />
        </ProtectedRouteLayout>
    )
}

export default Stratergies;