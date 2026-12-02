import { Loader } from "lucide-react";

export default function PageLoader() {

  return (

    <div className="flex min-h-52 items-center justify-center gap-2 text-sm font-semibold text-slate-500">

      <Loader
        className="animate-spin"
        size={18}
      />

      Loading your workspace...

    </div>

  );

}