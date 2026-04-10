import { Suspense } from "react";
import ExploreContent from "@/components/explore/ExploreContent";

export default function ExplorePage() {
  return (
    <Suspense>
      <ExploreContent />
    </Suspense>
  );
}
