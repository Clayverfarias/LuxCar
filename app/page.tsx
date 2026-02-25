import { Logo } from "@/src/app/components/ui/logo";
import { redirect } from "next/navigation";

export default function Home() {
    redirect ('/home')

  return (
    <div>
      <Logo size={400}></Logo>
    </div>
  );
}
