'use client';

import { FC, useEffect, useState } from "react";
import ProtectedRouteLayout from "@/components/common/ProtectedRouteLayout"
import AddPrompt from "@/components/prompts/AddPrompt";
import EditPrompt from "@/components/prompts/EditPrompt";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { selectLoading, selectPromptsBySlug, getAllPrompts, deletePrompt } from "@/store/redux/pageSlice"
import Loading from "@/components/common/Loading";
import DeleteModal from "@/components/common/DeleteModal";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import Switch from "@/components/common/Switch";
import { truncate } from "@/utils"
import { useParams } from 'next/navigation'
import { isUserAdmin } from "@/store/redux/authSlice";

const Prompts: FC = () => {
    const dispatch = useAppDispatch();
    const { slug } = useParams();
    const isAdmin = useAppSelector(isUserAdmin)

    const [addOpen, setAddOpen] = useState(false);
    const [editOpen, setEditOpen] = useState<string>(null!);
    const [deleteOpen, setDeleteOpen] = useState<string>(null!);
    const loading = useAppSelector(selectLoading);
    const stratergies = useAppSelector(selectPromptsBySlug(slug?.toString() || ""));

    useEffect(() => {
        dispatch(getAllPrompts());
    }, [])

    const onDelete = () => {
        dispatch(deletePrompt(deleteOpen))
        setDeleteOpen(null!)
    }

    const isGame = slug === "game";
    const noun = isGame ? "Game" : "Stratergy";

    const addButton = isAdmin ? (
        <button type="button" className="btn btn-primary" onClick={() => setAddOpen(true)}>
            Add {noun}
        </button>
    ) : undefined;

    return (
        <ProtectedRouteLayout>
            {loading ?
                <Loading loading={loading} />
                :
                <div>
                    <PageHeader
                        title={isGame ? "Games" : "Stratergies"}
                        description={isGame
                            ? "Game rules agents are tested against."
                            : "Strategies agents can follow when playing a game."}
                        action={addButton}
                    />

                    <div className="panel mt-6 overflow-x-auto">
                        {stratergies.length === 0 ?
                            <EmptyState
                                title={`No ${isGame ? "games" : "stratergies"} yet`}
                                description={isAdmin ? `Add one to make it available on the dashboard.` : `An admin has not added any yet.`}
                                action={addButton}
                            />
                            :
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th scope="col">Name</th>
                                        <th scope="col">Description</th>
                                        <th scope="col">Enabled</th>
                                        {isAdmin && <th scope="col" className="text-right">Actions</th>}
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
                                            {isAdmin &&
                                                <td className="cell-actions">
                                                    <button type="button" onClick={() => setEditOpen(stratergy._id)} className="link-action">
                                                        Edit
                                                    </button>

                                                    <button type="button" onClick={() => setDeleteOpen(stratergy._id)} className="link-action link-action--danger">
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

            <AddPrompt
                open={addOpen}
                setOpen={setAddOpen}
                type={slug?.toString() || ""}
            />

            <EditPrompt
                promptId={editOpen}
                open={!!editOpen}
                setOpen={setEditOpen}
                type={slug?.toString() || ""}
            />
            <DeleteModal
                title={`Delete ${slug} example`}
                open={!!deleteOpen}
                setOpen={setDeleteOpen}
                onDelete={onDelete}
            />
        </ProtectedRouteLayout>
    )
}

export default Prompts;
