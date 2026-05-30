import { batchSignalEnd, createSignal, memo, trackSignal } from "wy-helper";
import { ReactiveFramework } from "../util/reactiveFramework";

export const mveFramework: ReactiveFramework = {
  name: "mve-signals",
  signal(initialValue) {
    const data = createSignal(initialValue);
    return {
      read: data.get,
      write: data.set,
    };
  },
  computed(fn) {
    return {
      read: memo(fn),
    };
  },
  effect(fn) {
    return trackSignal(fn);
  },
  withBatch(fn) {
    fn();
    batchSignalEnd();
  },
  withBuild(fn) {
    return fn();
  },
};
