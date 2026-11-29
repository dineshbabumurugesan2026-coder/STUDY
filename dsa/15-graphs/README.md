# 15 · Graphs

**Why it matters:** Graphs separate strong candidates at Google, Amazon, Uber and
Meta. Many "grid" and "dependency" problems are graph problems in disguise.

## Concepts

### Basics
- [ ] Representations: adjacency list, adjacency matrix, edge list
- [ ] Directed / undirected, weighted / unweighted, connected components
- [ ] BFS and DFS (recursive + iterative); visited array
- [ ] Grid as a graph (4/8 directions)

### Core algorithms
- [ ] Cycle detection — undirected (DFS/parent, Union-Find) and directed (colors/DFS stack)
- [ ] Topological sort — Kahn's algorithm (BFS) and DFS
- [ ] Bipartite check (2-coloring)
- [ ] Multi-source BFS
- [ ] Union-Find (Disjoint Set) with path compression + union by rank

### Shortest paths
- [ ] BFS for unweighted graphs
- [ ] 0-1 BFS (deque)
- [ ] Dijkstra (non-negative weights) — O((V+E) log V)
- [ ] Bellman-Ford (negative weights, detect negative cycle)
- [ ] Floyd-Warshall (all pairs)

### Advanced
- [ ] Minimum Spanning Tree — Kruskal & Prim
- [ ] Strongly Connected Components — Kosaraju / Tarjan (good to know)
- [ ] Bridges and articulation points (good to know)

## Patterns

| Pattern | Clue |
|---------|------|
| DFS/BFS flood fill | islands, regions, connected components in grid |
| Multi-source BFS | "minimum time for all to rot/spread", distance from nearest X |
| Topological sort | prerequisites, ordering, dependencies |
| Union-Find | dynamic connectivity, "are they in the same group", redundant edge |
| Dijkstra | weighted shortest path / min cost / min time |
| BFS on states | word ladder, open lock, puzzle states |

## Must-do problems

### Medium
- [ ] [Number of Islands](https://leetcode.com/problems/number-of-islands/)
- [ ] [Flood Fill](https://leetcode.com/problems/flood-fill/) — Easy
- [ ] [Max Area of Island](https://leetcode.com/problems/max-area-of-island/)
- [ ] [Clone Graph](https://leetcode.com/problems/clone-graph/)
- [ ] [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) — multi-source BFS
- [ ] [01 Matrix](https://leetcode.com/problems/01-matrix/)
- [ ] [Surrounded Regions](https://leetcode.com/problems/surrounded-regions/)
- [ ] [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/)
- [ ] [Course Schedule](https://leetcode.com/problems/course-schedule/) — cycle in directed graph
- [ ] [Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) — topo sort
- [ ] [Is Graph Bipartite?](https://leetcode.com/problems/is-graph-bipartite/)
- [ ] [Number of Provinces](https://leetcode.com/problems/number-of-provinces/) — DFS / Union-Find
- [ ] [Redundant Connection](https://leetcode.com/problems/redundant-connection/) — Union-Find
- [ ] [Accounts Merge](https://leetcode.com/problems/accounts-merge/) — Union-Find
- [ ] [Number of Operations to Make Network Connected](https://leetcode.com/problems/number-of-operations-to-make-network-connected/)
- [ ] [Network Delay Time](https://leetcode.com/problems/network-delay-time/) — Dijkstra
- [ ] [Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/) — Dijkstra
- [ ] [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) — Bellman-Ford / BFS
- [ ] [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/)
- [ ] [Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/) — MST
- [ ] [Find the City With the Smallest Number of Neighbors at a Threshold Distance](https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) — Floyd-Warshall
- [ ] [Evaluate Division](https://leetcode.com/problems/evaluate-division/)

### Hard
- [ ] [Word Ladder](https://leetcode.com/problems/word-ladder/)
- [ ] [Alien Dictionary](https://leetcode.com/problems/alien-dictionary/) — premium; practice on NeetCode/GfG
- [ ] [Critical Connections in a Network](https://leetcode.com/problems/critical-connections-in-a-network/) — bridges (Tarjan)

## Common mistakes

- Marking visited when popping instead of when pushing in BFS (causes duplicates / TLE).
- Using DFS for shortest path in an unweighted graph (use BFS).
- Forgetting disconnected components — loop over all nodes.
- Dijkstra with negative weights (wrong answer).
