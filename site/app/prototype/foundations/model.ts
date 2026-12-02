// PROTOTYPE ONLY — not for commit. One ordered curriculum, shared by the
// index page, the lesson sidebar, the breadcrumbs and next/previous.
import { foundations, patterns, type Foundation } from "@/lib/library";

type Group = {
  id: string;
  title: string;
  description: string;
  icon: string;
  folders: string[];
};

const G = {
  core: {
    id: "core",
    title: "Algorithmic foundations",
    description: "The ideas you will use everywhere else.",
    icon: "code",
    folders: [
      "16_Hash_Tables",
      "17_Sorting_Algorithms",
      "18_Binary_Search",
      "19_Two_Pointers_Sliding_Window",
      "20_Greedy_Algorithms",
      "21_Backtracking",
    ],
  },
  trees: {
    id: "trees",
    title: "Trees",
    description: "From a simple hierarchy to the orders that make it useful.",
    icon: "tree",
    folders: [
      "01_Generic_Tree",
      "02_Binary_Tree",
      "03_Binary_Search_Tree",
      "04_Tree_Traversal",
    ],
  },
  special: {
    id: "structures",
    title: "Specialized structures",
    description: "Reach for the structure that matches the operation.",
    icon: "stack",
    folders: ["12_Heaps_Priority_Queues", "13_Tries"],
  },
  graphs: {
    id: "graphs",
    title: "Graph fundamentals",
    description: "Model connections, then learn how to explore them.",
    icon: "graph",
    folders: [
      "05_Graph_Fundamentals",
      "06_Graph_Representation",
      "07_Graph_Traversal",
    ],
  },
  advanced: {
    id: "advanced-graphs",
    title: "Advanced graph algorithms",
    description: "Find routes, detect cycles, and untangle dependencies.",
    icon: "path",
    folders: [
      "08_Weighted_Shortest_Paths",
      "09_Minimum_Spanning_Tree",
      "10_Topological_Sort",
      "11_Cycle_Detection",
      "14_AStar_Floyd_Warshall",
      "15_Strongly_Connected_Components",
    ],
  },
} satisfies Record<string, Group>;

export const ORDERS = {
  a: {
    label: "A · Repo numbering",
    groups: [G.trees, G.graphs, G.advanced, G.special, G.core],
  },
  b: {
    label: "B · Basics first",
    groups: [G.core, G.trees, G.special, G.graphs, G.advanced],
  },
} as const;
export type OrderKey = keyof typeof ORDERS;

// Sentence-case titles, one source for every page.
const TITLES: Record<string, string> = {
  "01_Generic_Tree": "Generic trees",
  "02_Binary_Tree": "Binary trees",
  "03_Binary_Search_Tree": "Binary search trees",
  "04_Tree_Traversal": "Tree traversals",
  "05_Graph_Fundamentals": "Graph fundamentals",
  "06_Graph_Representation": "Graph representation",
  "07_Graph_Traversal": "Graph traversal",
  "08_Weighted_Shortest_Paths": "Weighted shortest paths",
  "09_Minimum_Spanning_Tree": "Minimum spanning tree",
  "10_Topological_Sort": "Topological sort",
  "11_Cycle_Detection": "Cycle detection",
  "12_Heaps_Priority_Queues": "Heaps & priority queues",
  "13_Tries": "Tries",
  "14_AStar_Floyd_Warshall": "A* & Floyd–Warshall",
  "15_Strongly_Connected_Components": "Strongly connected components",
  "16_Hash_Tables": "Hash tables",
  "17_Sorting_Algorithms": "Sorting algorithms",
  "18_Binary_Search": "Binary search",
  "19_Two_Pointers_Sliding_Window": "Two pointers & sliding window",
  "20_Greedy_Algorithms": "Greedy algorithms",
  "21_Backtracking": "Backtracking",
};

// Explicit lesson → pattern links (replaces the title-word heuristic).
const RELATED: Record<string, string[]> = {
  "01_Generic_Tree": ["trees-dfs-basics", "trees-bfs-level-order"],
  "02_Binary_Tree": [
    "trees-dfs-basics",
    "trees-dfs-height-and-global",
    "trees-build-and-serialize",
  ],
  "03_Binary_Search_Tree": ["trees-bst-property"],
  "04_Tree_Traversal": ["trees-dfs-basics", "trees-bfs-level-order"],
  "05_Graph_Fundamentals": ["graphs-dfs-flood-fill"],
  "06_Graph_Representation": ["graphs-dfs-flood-fill", "graphs-union-find"],
  "07_Graph_Traversal": ["graphs-dfs-flood-fill", "graphs-bfs-shortest-path"],
  "08_Weighted_Shortest_Paths": ["graphs-weighted-shortest-path"],
  "09_Minimum_Spanning_Tree": [
    "graphs-minimum-spanning-tree",
    "graphs-union-find",
  ],
  "10_Topological_Sort": ["graphs-topological-sort"],
  "11_Cycle_Detection": ["graphs-topological-sort", "graphs-union-find"],
  "12_Heaps_Priority_Queues": [
    "heap-top-k",
    "heap-k-way-merge",
    "heap-two-heaps",
  ],
  "13_Tries": ["trees-trie"],
  "14_AStar_Floyd_Warshall": ["graphs-weighted-shortest-path"],
  "15_Strongly_Connected_Components": [
    "graphs-dfs-flood-fill",
    "graphs-topological-sort",
  ],
  "16_Hash_Tables": [
    "arrays-and-hashing-hash-lookup",
    "arrays-and-hashing-frequency-count",
    "arrays-and-hashing-prefix-suffix",
  ],
  "17_Sorting_Algorithms": ["intervals-sort-and-merge", "heap-top-k"],
  "18_Binary_Search": [
    "binary-search-sorted-search",
    "binary-search-rotated-array",
    "binary-search-search-on-answer",
  ],
  "19_Two_Pointers_Sliding_Window": [
    "two-pointers-opposite-ends",
    "sliding-window-variable-window",
    "sliding-window-fixed-window",
  ],
  "20_Greedy_Algorithms": [
    "greedy-local-choice",
    "greedy-reach-tracking",
    "intervals-sort-by-end",
  ],
  "21_Backtracking": [
    "backtracking-subsets",
    "backtracking-permutations",
    "backtracking-combinations",
  ],
};

export type Entry = Foundation & {
  short: string;
  number: number; // 1-based position in the whole curriculum
  groupId: string;
  groupTitle: string;
  groupIndex: number; // 1-based position inside its group
  groupSize: number;
};

export function curriculum(order: OrderKey) {
  const groups = ORDERS[order].groups.map((g) => ({
    ...g,
    lessons: g.folders.map((folder) => {
      const f = foundations.find((x) => x.folder === folder);
      if (!f) throw new Error(`Missing foundation ${folder}`);
      return f;
    }),
  }));
  let n = 0;
  const flat: Entry[] = groups.flatMap((g) =>
    g.lessons.map((f, i) => ({
      ...f,
      short: TITLES[f.folder] ?? f.title,
      number: ++n,
      groupId: g.id,
      groupTitle: g.title,
      groupIndex: i + 1,
      groupSize: g.lessons.length,
    })),
  );
  return { groups, flat };
}

export const relatedPatterns = (folder: string) =>
  (RELATED[folder] ?? [])
    .map((slug) => patterns.find((p) => p.slug === slug))
    .filter((p) => p !== undefined);

export const pad = (n: number) => String(n).padStart(2, "0");

// The reading sequence: each part's overview page, then its lessons.
export type Step = {
  kind: "part" | "lesson";
  slug: string;
  label: string;
  groupId: string;
};
export function steps(order: OrderKey): Step[] {
  const { groups, flat } = curriculum(order);
  return groups.flatMap((g, gi) => [
    {
      kind: "part" as const,
      slug: g.id,
      label: `Part ${gi + 1} · ${g.title}`,
      groupId: g.id,
    },
    ...flat
      .filter((l) => l.groupId === g.id)
      .map((l) => ({
        kind: "lesson" as const,
        slug: l.slug,
        label: `${pad(l.number)} · ${l.short}`,
        groupId: g.id,
      })),
  ]);
}
