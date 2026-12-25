import React, { lazy } from 'react';

/** Like React.lazy, but once `load()` has finished the page draws at once, with no "Loading" in between. */
export function later<P extends object>(get: () => Promise<{ default: React.ComponentType<P> }>) {
  let Ready: React.ComponentType<P> | undefined;
  const load = () => get().then((m) => { Ready = m.default; return m; });
  const Lazy = lazy(load) as unknown as React.ComponentType<P>;
  // Keep what the first render chose: switching component later would restart the page.
  const Page = (props: P) => { const [C] = React.useState(() => Ready ?? Lazy); return <C {...props} />; };
  return Object.assign(Page, { load });
}
