import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CreateHostelForm } from "@/components/admin/hostel-form/CreateHostelForm";

export const metadata: Metadata = { title: "Create hostel" };

export default function NewHostelPage() {
    return (
        <>
            <PageHeader
                title="Create hostel"
                description="Add a hostel, its blocks, and the room types students can book."
            />
            <CreateHostelForm />
        </>
    );
}