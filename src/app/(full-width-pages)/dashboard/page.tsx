import RecentOrders from "@/components/ecommerce/RecentOrders";
import React from "react";

export default function DashboardPage() {
    return (
        <div className="grid grid-cols-12 gap-4 md:gap-6">
            <div className="col-span-12">
                <RecentOrders/>
            </div>
        </div>
    );
}