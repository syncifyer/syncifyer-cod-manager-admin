import { Suspense } from "react";
import type { ComponentType, LazyExoticComponent } from "react";

/** Wraps a lazy component in Suspense (same as the reference project, but typed). */
const WithSuspense = <P extends object>(LazyComponent: LazyExoticComponent<ComponentType<P>>) => {
  // A lazy component renders exactly like the component it loads.
  const Component = LazyComponent as unknown as ComponentType<P>;
  const SuspenseWrapper = (props: P) => (
    <Suspense fallback={null}>
      <Component {...props} />
    </Suspense>
  );
  return SuspenseWrapper;
};

export default WithSuspense;
