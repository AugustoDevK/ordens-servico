import Sidebar from "@/components/Sidebar";
import OrdensPage from "./OrdensPage";


export default function Page() {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar />
      <OrdensPage />
    </div>
  );
}
