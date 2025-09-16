"use client";
import React from "react";
import { Navbar, useRouter, CONTENT } from "@/app/routes/page";

export default function CommonLayout({ children }) {
    const router = useRouter();
    const [role, setRole] = React.useState("user"); // default

    React.useEffect(() => {
        const storedRole = localStorage.getItem("role") || "user";
        setRole(storedRole);

        if (storedRole === "admin") {
            router.replace("/admin");
        }
    }, [router]);

    return (
        <div>
            <Navbar text={CONTENT.navbar.links.getStarted} />
            <main>{children}</main>
        </div>
    );
}
