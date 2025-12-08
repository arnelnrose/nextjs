const ComplexDashboardLayout = ({
    children,
    userAnalytics,
    revenueAnalytics,
    notifications,
}: {
    children: React.ReactNode;
    userAnalytics: React.ReactNode;
    revenueAnalytics: React.ReactNode;
    notifications: React.ReactNode;
}) => {
    return (
        <>
            <div className="mb-4">{children}</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 items-start">
                <div className="flex flex-col gap-4">
                    <div>{userAnalytics}</div>
                    <div>{revenueAnalytics}</div>
                </div>
                <div className="flex h-full">{notifications}</div>
            </div>
        </>
    );
};

export default ComplexDashboardLayout;
