import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/routes";

export default function AuthenticationIndex() {
    redirect(ROUTES.signIn);
}