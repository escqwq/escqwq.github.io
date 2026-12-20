---
title: 线段树
category: 数据结构
order: 1
pinned: 1
tags:
  - 数据结构
  - 线段树
  - 懒标记
updated: 2026-12-19
summary: 区间修改、区间查询的万能结构与懒标记写法要点。
---

把区间 $[1, n]$ 不断二分成左右两半 $[l, mid]$ 和 $[mid+1, r]$，每个节点维护对应区间的聚合信息。引入懒标记（Lazy Tag）后，区间修改与查询均为 $O(\log n)$。

## 易错点

1. 同时存在区间乘与区间加时，必须先乘后加。
2. 区间和记得开 `long long`。
3. 每次递归修改完子节点后记得 `push_up`。

## 参考模板

<details>
<summary>展开查看 C++ 模板代码（区间加 + 区间和）</summary>

```cpp
struct SegTree {
  int n;
  vector<long long> sum, lazy;

  SegTree(int n) : n(n), sum(4 * n + 5), lazy(4 * n + 5) {}

  void push_up(int p) { sum[p] = sum[p << 1] + sum[p << 1 | 1]; }

  void apply(int p, int l, int r, long long v) {
    sum[p] += v * (r - l + 1);
    lazy[p] += v;
  }

  void push_down(int p, int l, int r) {
    if (!lazy[p]) return;
    int mid = (l + r) >> 1;
    apply(p << 1, l, mid, lazy[p]);
    apply(p << 1 | 1, mid + 1, r, lazy[p]);
    lazy[p] = 0;
  }

  void add(int p, int l, int r, int ql, int qr, long long v) {
    if (ql <= l && r <= qr) return apply(p, l, r, v);
    push_down(p, l, r);
    int mid = (l + r) >> 1;
    if (ql <= mid) add(p << 1, l, mid, ql, qr, v);
    if (qr > mid) add(p << 1 | 1, mid + 1, r, ql, qr, v);
    push_up(p);
  }
};
```

</details>
