---
title: Codeforces Round (Div. 2) · 示例整场补题
date: 2026-12-19
contest: Codeforces
platform: CF
contestUrl: https://codeforces.com/
pinned: 1
problems:
  - id: A
    rating: 800
    status: ac
  - id: B
    rating: 1200
    status: ac
  - id: C
    rating: 1400
    status: ac
  - id: D
    rating: 1700
    status: upsolved
  - id: E
    rating: 2100
    status: todo
tags:
  - 贪心
  - 前缀和
  - 线段树
summary: 赛时切了 A–C，D 题卡在边界上赛后补掉了，E 题打算周末再看。
---

## B · 简单贪心构造

按奇偶位分类讨论即可，注意 $n = 1$ 时的特判。

## D · 前缀和与贪心收缩

最优配对一定是从两端向中间贪心收缩。静态区间和用前缀和做到 $O(1)$ 查询；若题目增加单点修改，再升级到[线段树](/wiki/ds/segment-tree)。

```cpp
long long solve(const vector<long long>& a, const string& s) {
  int n = a.size();
  vector<long long> pre(n + 1);
  for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];

  int l = 0, r = n - 1;
  long long ans = 0;
  while (l < r) {
    while (l < r && s[l] != 'L') l++;
    while (l < r && s[r] != 'R') r--;
    if (l < r) ans += pre[r + 1] - pre[l], l++, r--;
  }
  return ans;
}
```
