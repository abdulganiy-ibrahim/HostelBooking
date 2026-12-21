import { apiFetch } from "@/lib/api/client";
import { buildHostelFormData } from "@/lib/hostel/build-form-data";
import type { CreateHostelValues } from "@/lib/validations/hostel";
import type { Hostel } from "@/types/hostel";

export const hostelService = {
    create: (values: CreateHostelValues) =>
        apiFetch<Hostel>("/admin/hostels", { method: "POST", body: buildHostelFormData(values) }),
};