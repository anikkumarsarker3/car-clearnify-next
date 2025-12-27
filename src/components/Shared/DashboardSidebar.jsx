import Link from "next/link";
import Logo from "./Logo";
// import logo from '@/assets/img/car_wash_logo.webp'

const DashboardSidebar = () => {
    return (
        <aside className="w-[250px] min-h-screen bg-purple-200 p-6 text-black">
            <Logo />
            <nav className="flex flex-col gap-3">
                <Link href="/dashboard/profile">Profile</Link>
                <Link href="/dashboard/my-booking">My Booking</Link>
            </nav>
        </aside>
    );
};

export default DashboardSidebar;
