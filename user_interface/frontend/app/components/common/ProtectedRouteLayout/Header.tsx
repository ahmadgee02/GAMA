import { FC } from 'react';
import {
    Menu,
    MenuButton,
    MenuItem,
    MenuItems
} from '@headlessui/react';
import {
    Bars3Icon
} from '@heroicons/react/24/outline';
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
    selectUser,
    logout,
} from "@/store/redux/authSlice";

const userNavigation = [
    { name: 'Change Password', href: '/password' },
]

interface Props {
    setSidebarOpen: (open: boolean) => void
}

const Header: FC<Props> = (props) => {
    const router = useRouter()
    const dispatch = useAppDispatch();
    const user = useAppSelector(selectUser);

    const { setSidebarOpen } = props

    const onSignout = () => {
        dispatch(logout(router))
    }

    return (
        <header className="sticky top-0 z-40 flex h-14 shrink-0 items-center gap-x-4 border-b border-line bg-canvas px-4 sm:px-6 lg:px-8">
            <button type="button" onClick={() => setSidebarOpen(true)} className="btn btn-ghost btn-sm lg:hidden">
                <span className="sr-only">Open sidebar</span>
                <Bars3Icon aria-hidden="true" className="size-5" />
            </button>

            <div className="flex flex-1 items-center justify-end">
                <Menu as="div" className="relative">
                    <MenuButton className="btn btn-ghost gap-2 px-2">
                        <span className="sr-only">Open user menu</span>
                        <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-primary text-xs font-semibold text-on-primary">
                            {user?.name?.[0]?.toUpperCase()}
                        </span>
                        <span className="hidden text-sm font-medium text-fg lg:block">
                            {user?.name}
                        </span>
                        <ChevronDownIcon aria-hidden="true" className="size-4 text-subtle" />
                    </MenuButton>
                    <MenuItems
                        transition
                        className="select-options right-0 mt-2 w-48 origin-top-right focus:outline-hidden"
                    >
                        {userNavigation.map((item) => (
                            <MenuItem key={item.name}>
                                <a href={item.href} className="select-option block">
                                    {item.name}
                                </a>
                            </MenuItem>
                        ))}
                        <MenuItem>
                            <button type="button" onClick={onSignout} className="select-option block w-full text-left">
                                Sign out
                            </button>
                        </MenuItem>
                    </MenuItems>
                </Menu>
            </div>
        </header>
    )
}

export default Header;
