'use client';

import { FC, useEffect, useState } from "react";
import ProtectedRouteLayout from "@/components/common/ProtectedRouteLayout"
import AddUser from "@/components/users/AddUser";
import EditUser from "@/components/users/EditUser";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { selectLoading, selectUsers, getAllUsers, deleteUser } from "@/store/redux/pageSlice"
import Loading from "@/components/common/Loading";
import DeleteModal from "@/components/common/DeleteModal";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import Switch from "@/components/common/Switch";


const Users: FC = () => {
    const dispatch = useAppDispatch();

    const [addOpen, setAddOpen] = useState(false);
    const [editOpen, setEditOpen] = useState<string>(null!);
    const [deleteOpen, setDeleteOpen] = useState<string>(null!);
    const loading = useAppSelector(selectLoading);
    const users = useAppSelector(selectUsers);

    useEffect(() => {
        dispatch(getAllUsers());
    }, [])

    const onDeleteUser = () => {
        dispatch(deleteUser(deleteOpen))
        setDeleteOpen(null!)
    }

    const addButton = (
        <button type="button" className="btn btn-primary" onClick={() => setAddOpen(true)}>
            Add user
        </button>
    );

    return (
        <ProtectedRouteLayout>
            {loading ?
                <Loading loading={loading} />
                :
                <div>
                    <PageHeader
                        title="Users"
                        description="People who can sign in. Admins can manage prompts, examples and users."
                        action={addButton}
                    />

                    <div className="panel mt-6 overflow-x-auto">
                        {users.length === 0 ?
                            <EmptyState
                                title="No users yet"
                                description="Add the first user so they can sign in."
                                action={addButton}
                            />
                            :
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th scope="col">Name</th>
                                        <th scope="col">Email</th>
                                        <th scope="col">Admin User</th>
                                        <th scope="col" className="text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((person, idx) => (
                                        <tr key={idx}>
                                            <td className="cell-strong whitespace-nowrap">{person.name}</td>
                                            <td className="whitespace-nowrap text-subtle">{person.email}</td>
                                            <td>
                                                <Switch id="isAdmin" name="isAdmin" label={`${person.name} is admin`} checked={person.isAdmin} />
                                            </td>
                                            <td className="cell-actions">
                                                <button type="button" onClick={() => setEditOpen(person._id)} className="link-action">
                                                    Edit
                                                </button>

                                                <button type="button" onClick={() => setDeleteOpen(person._id)} className="link-action link-action--danger">
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        }
                    </div>
                </div>
            }

            <AddUser open={addOpen} setOpen={setAddOpen} />
            <EditUser userId={editOpen} open={!!editOpen} setOpen={setEditOpen} />
            <DeleteModal
                title="Delete User"
                onDelete={onDeleteUser}
                open={!!deleteOpen}
                setOpen={setDeleteOpen}
            />
        </ProtectedRouteLayout>
    )
}

export default Users;
