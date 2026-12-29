# JS Reactivity Benchmark

> **Fork 说明**：本仓库 fork 自 [milomg/js-reactivity-benchmark](https://github.com/milomg/js-reactivity-benchmark)，新增了信号驱动 UI 框架 [mve](https://github.com/wy2010344/mve) 的适配器 [src/frameworks/mveSignals.ts](src/frameworks/mveSignals.ts)，并在 `src/config.ts` 的 `frameworkInfo` 中启用。适配器只用到 wy-helper 的 `createSignal` / `memo` / `trackSignal` / `batchSignalEnd`。

### mve 适配器

| 基准接口 | 实现 |
| --- | --- |
| `signal(initial)` | `createSignal(initial)`：`read = get`、`write = set` |
| `computed(fn)` | `memo(fn)` |
| `effect(fn)` | `trackSignal(fn)` |
| `withBatch(fn)` | 执行 `fn()` 后调用 `batchSignalEnd()` |

`src/config.ts` 的 `frameworkInfo` 决定跑哪些框架（默认列出全部）；只保留 `mveFramework` 一行可以单跑 mve。

### mve 单跑结果（本机一次实测）

环境：Windows · Node v22 · 仅启用 `mveFramework`。单位 ms，越低越好；单次运行、受机器负载影响，绝对值仅供参考，对比请启用其它框架同跑。

| 基准 | ms |
| --- | --- |
| 10x5 - 2 sources - read 20% (simple component) | 627.74 |
| 10x10 - 6 sources - dynamic - read 20% (dynamic component) | 397.54 |
| 1000x12 - 4 sources - dynamic (large web app) | 11660.37 |
| 1000x5 - 25 sources (wide dense) | 9063.53 |
| 5x500 - 3 sources (deep) | 610.87 |

<details>
<summary>全部 31 项输出</summary>

```
mve-signals | avoidablePropagation                                         | 1263.64
mve-signals | broadPropagation                                             | 795.51
mve-signals | deepPropagation                                              | 434.73
mve-signals | diamond                                                      | 880.18
mve-signals | mux                                                          | 3009.61
mve-signals | repeatedObservers                                            | 130.26
mve-signals | triangle                                                     | 297.87
mve-signals | unstable                                                     | 150.56
mve-signals | molBench                                                     | 509.62
mve-signals | createDataSignals                                            | 8.92
mve-signals | createComputations0to1                                       | 6.41
mve-signals | createComputations1to1                                       | 9.99
mve-signals | createComputations2to1                                       | 8.73
mve-signals | createComputations4to1                                       | 7.18
mve-signals | createComputations1000to1                                    | 4.56
mve-signals | createComputations1to2                                       | 10.28
mve-signals | createComputations1to4                                       | 6.59
mve-signals | createComputations1to8                                       | 4.52
mve-signals | createComputations1to1000                                    | 4.58
mve-signals | updateComputations1to1                                       | 4.90
mve-signals | updateComputations2to1                                       | 2.93
mve-signals | updateComputations4to1                                       | 2.49
mve-signals | updateComputations1000to1                                    | 2.54
mve-signals | updateComputations1to2                                       | 3.20
mve-signals | updateComputations1to4                                       | 3.21
mve-signals | updateComputations1to1000                                    | 2.15
mve-signals | 10x5 - 2 sources - read 20% (simple component)               | 627.74
mve-signals | 10x10 - 6 sources - dynamic - read 20% (dynamic component)   | 397.54
mve-signals | 1000x12 - 4 sources - dynamic (large web app)                | 11660.37
mve-signals | 1000x5 - 25 sources (wide dense)                             | 9063.53
mve-signals | 5x500 - 3 sources (deep)                                     | 610.87
```

</details>



```
$ pnpm bench
```

## Features

- Configurable dependency graph: graph shape, density, read rate are all adjustable
- Easily add new benchmarks and frameworks
- Supports dynamic reactive nodes
- Framework agnostic. Simple API to test new reactive frameworks
- Forces garbage collection between each test
- Outputs a csv file for easy integration with other tools

Current reactivity benchmarks ([S.js](https://github.com/adamhaile/S/blob/master/bench/bench.js), [CellX](https://github.com/Riim/cellx/blob/master/perf/perf.html)) are focused on creation time, and update time for a static graph. Additionally, existing benchmarks aren't very configurable, and don't test for dynamic dependencies. We've created a new benchmark that allows library authors to compare their frameworks against each other, and against the existing benchmarks, as well as against a new configurable benchmark with dynamically changing sources.

We're also working on enabling consistent logging and efficient tracking of GC time across all benchmarks.

## Frameworks

- [Alien Signals](https://github.com/stackblitz/alien-signals) 🔥
- [Angular Signals](https://angular.dev/guide/signals/)
- [Compostate](https://github.com/lxsmnsyc/compostate)
- [Kairo](https://github.com/3Shain/kairo)
- [MobX](https://mobx.js.org)
- [mol wire](https://www.npmjs.com/package/mol_wire_lib)
- [Oby](https://github.com/vobyjs/oby)
- [Preact Signals](https://github.com/preactjs/signals)
- [Reactively](https://github.com/milomg/reactively)
- [S.js](https://github.com/adamhaile/S)
- [Signia](https://github.com/tldraw/signia)
- [Solid](https://github.com/solidjs/solid)
- [Svelte v5](https://svelte.dev/blog/runes)
- [TC39 Signals Proposal](https://github.com/tc39/proposal-signals) [polyfill](https://github.com/proposal-signals/signal-polyfill)
- [uSignal](https://github.com/WebReflection/usignal)
- [Valtio](https://github.com/pmndrs/valtio)
- [Vue Reactivity](https://vuejs.org/guide/essentials/reactivity-fundamentals.html)

## Results

<p align='center'>
  <img src="https://github.com/user-attachments/assets/c6007d17-ae5c-4363-9cdb-9fd6c5a3ebbe"
	 alt="Average benchmark results across frameworks">
  (<em>lower times are better</em>)
</p>

These results were last updated _January 10 2025_ on an M3 Macbook Pro using Node.js v22.10.0.
