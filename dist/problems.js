const topics=['Sorting','Binary Search','Backtracking','Linked Lists','Stacks','Queues','Trees','Graphs','Greedy Algorithms','Dynamic Programming']
const phases=['Foundations','Core patterns','Interview challenges']
const problems=[
{
  name: "Height Checker",
  statement: "Count how many heights are out of place compared with a sorted lineup.",
  example: "[5, 2, 4, 1] → 2",
  hint: "Make a copy, sort it and compare the two arrays index by index.",
  walk: "Insert 2 before 5, then slide 4 between them. Insert 1 at the front. Compare [1, 2, 4, 5] with [5, 2, 4, 1]. Indices 1 and 2 match. Only the first and last heights are out of place.",
  time: "O(n²) worst case, O(n) if sorted — each insertion can shift the entire prefix.",
  space: "O(n) — sort a copy to preserve the original.",
  python: `def height_checker(heights):
    a = heights.copy()
    for i in range(1, len(a)):
        x, j = a[i], i
        while j > 0 and a[j-1] > x:
            a[j] = a[j-1]
            j -= 1
        a[j] = x
    count = 0
    for i in range(len(a)):
        if heights[i] != a[i]: count += 1
    return count`,
  java: `int heightChecker(int[] heights) {
    int[] a = heights.clone();
    for (int i = 1; i < a.length; i++) {
        int x = a[i], j = i;
        while (j > 0 && a[j-1] > x) {
            a[j] = a[j-1];
            j--;
        }
        a[j] = x;
    }
    int count = 0;
    for (int i = 0; i < a.length; i++) {
        if (a[i] != heights[i]) count++;
    }
    return count;
}`,
  level: 0,
  minutes: 15,
  topic: 0,
  id: 1051,
  slug: "height-checker",
  pattern: "Insertion sort"
},
{
  name: "Merge Sorted Array",
  statement: "Merge two sorted arrays in place using the extra space at the end of the first array.",
  example: "a = [1, 3, 5, 0, 0, 0], m = 3, b = [2, 3, 6], n = 3 → [1, 2, 3, 3, 5, 6]",
  hint: "Write from the back so you never overwrite a number you still need.",
  walk: "The first m and n entries are valid. Compare 5 and 6, then write 6 into the last slot. Move 5 next. Take 3 from b, then 3 from a, then 2 from b. Once b is exhausted, the prefix of a is already correct.",
  time: "O(n + m) — each element moves once.",
  space: "O(1) — fill the existing array.",
  python: `def merge(a, m, b, n):
    i, j, k = m-1, n-1, m+n-1
    while j >= 0:
        if i >= 0 and a[i] > b[j]:
            a[k] = a[i]
            i -= 1
        else:
            a[k] = b[j]
            j -= 1
        k -= 1`,
  java: `void merge(int[] a, int m, int[] b, int n) {
    int i = m-1, j = n-1, k = m+n-1;
    while (j >= 0) {
        if (i >= 0 && a[i] > b[j]) {
            a[k] = a[i];
            i--;
        } else {
            a[k] = b[j];
            j--;
        }
        k--;
    }
}`,
  level: 0,
  minutes: 15,
  topic: 0,
  id: 88,
  slug: "merge-sorted-array",
  pattern: "Two pointers"
},
{
  name: "Binary Search",
  statement: "Return the zero-based index of a target in a sorted array of distinct integers, or −1 if absent.",
  example: "[2, 4, 7, 9, 12], target = 9 → 3",
  hint: "Compare the target with the middle element.",
  walk: "The middle value 7 is too small. Discard indices 0 through 2. The new middle is index 3, which holds 9. Stop with −1 if the range becomes empty.",
  time: "O(log n) — halve the range each step.",
  space: "O(1) — three indices.",
  python: `def find(a, target):
    l, r = 0, len(a)-1
    while l <= r:
        m = (l+r)//2
        if a[m] == target: return m
        if a[m] < target: l = m+1
        else: r = m-1
    return -1`,
  java: `int find(int[] a, int target) {
    int l = 0, r = a.length-1;
    while (l <= r) {
        int m = l + (r-l)/2;
        if (a[m] == target) return m;
        if (a[m] < target) l = m+1;
        else r = m-1;
    }
    return -1;
}`,
  level: 0,
  minutes: 15,
  topic: 1,
  id: 704,
  slug: "binary-search",
  pattern: "Binary search"
},
{
  name: "Search Insert Position",
  statement: "Find the target index or its insertion position in an ascending array of distinct integers.",
  example: "[1, 3, 5, 6], target = 4 → 2",
  hint: "Start with the length as a possible answer.",
  walk: "At index 2, 5 qualifies, so keep 2 as the upper boundary. At index 1, 3 is too small, so move the lower boundary to 2. Both agree on index 2.",
  time: "O(log n) — each probe halves the interval.",
  space: "O(1) — fixed index storage.",
  python: `def insert_pos(a, x):
    l, r = 0, len(a)
    while l < r:
        m = (l+r)//2
        if a[m] < x: l = m+1
        else: r = m
    return l`,
  java: `int insertPos(int[] a, int x) {
    int l = 0, r = a.length;
    while (l < r) {
        int m = l + (r-l)/2;
        if (a[m] < x) l = m+1;
        else r = m;
    }
    return l;
}`,
  level: 0,
  minutes: 15,
  topic: 1,
  id: 35,
  slug: "search-insert-position",
  pattern: "Lower bound"
},
{
  name: "Generate Binary Strings Without Adjacent Zeros",
  statement: "Generate every length-n binary string without consecutive zeros, for 1 ≤ n ≤ 18.",
  example: "n = 2 → [01, 10, 11]",
  hint: "Try 0 only when the previous character is not 0.",
  walk: "After choosing 0, the next slot must be 1. After choosing 1, both endings are legal. This prunes 00 before it is generated.",
  time: "O(n · Fₙ₊₂) — the number of valid strings follows Fibonacci growth.",
  space: "O(n) working memory plus the output strings.",
  python: `def binary(n):
    out, path = [], ['']*n
    def visit(i):
        if i == n:
            out.append(''.join(path))
            return
        for c in '01':
            if i and c == path[i-1] == '0': continue
            path[i] = c
            visit(i+1)
    visit(0)
    return out`,
  java: `List<String> binary(int n) {
    List<String> out = new ArrayList<>();
    visit(new char[n], 0, out);
    return out;
}
void visit(char[] path, int i, List<String> out) {
    if (i == path.length) {
        out.add(new String(path));
        return;
    }
    for (char c = '0'; c <= '1'; c++) {
        if (i>0 && c=='0' && path[i-1]=='0') continue;
        path[i] = c;
        visit(path, i+1, out);
    }
}`,
  level: 1,
  minutes: 25,
  topic: 2,
  id: 3211,
  slug: "generate-binary-strings-without-adjacent-zeros",
  pattern: "Choose and undo"
},
{
  name: "Subsets",
  statement: "Return every subset of a distinct integer array, including the empty set, in any order.",
  example: "[1, 2] → [[], [1], [1, 2], [2]]",
  hint: "After choosing an index, only consider later indices.",
  walk: "Record the empty path. Choose 1 and record [1], then add 2 to record [1, 2]. Undo both choices and start from 2. Increasing indices prevent duplicates.",
  time: "O(n · 2ⁿ) — copy up to n values per subset.",
  space: "O(n) path and recursion plus O(n · 2ⁿ) output.",
  python: `def subsets(a):
    out, path = [], []
    def visit(i):
        out.append(path.copy())
        for j in range(i, len(a)):
            path.append(a[j])
            visit(j+1)
            path.pop()
    visit(0)
    return out`,
  java: `List<List<Integer>> subsets(int[] a) {
    List<List<Integer>> out = new ArrayList<>();
    visit(a, 0, new ArrayList<>(), out);
    return out;
}
void visit(int[] a, int i, List<Integer> path,
           List<List<Integer>> out) {
    out.add(new ArrayList<>(path));
    for (int j = i; j < a.length; j++) {
        path.add(a[j]);
        visit(a, j+1, path, out);
        path.remove(path.size()-1);
    }
}`,
  level: 1,
  minutes: 25,
  topic: 2,
  id: 78,
  slug: "subsets",
  pattern: "Choose and undo"
},
{
  name: "Reverse Linked List",
  statement: "Reverse an acyclic singly linked list in place and return its new head.",
  example: "1 → 2 → 3 becomes 3 → 2 → 1",
  hint: "Save the next pointer before changing it.",
  walk: "Start with an empty reversed list. Point 1 at null, 2 at 1 and 3 at 2. Each time, move to the saved next node. The last processed node is the new head.",
  time: "O(n) — visit each node once.",
  space: "O(1) — three pointers.",
  python: `def reverse(head):
    prev = None
    while head:
        nxt = head.next
        head.next = prev
        prev, head = head, nxt
    return prev`,
  java: `Node reverse(Node head) {
    Node prev = null;
    while (head != null) {
        Node next = head.next;
        head.next = prev;
        prev = head;
        head = next;
    }
    return prev;
}`,
  level: 0,
  minutes: 15,
  topic: 3,
  id: 206,
  slug: "reverse-linked-list",
  pattern: "Pointer reversal"
},
{
  name: "Middle of the Linked List",
  statement: "Return the middle node of an acyclic list. For even lengths, return the second middle.",
  example: "1 → 2 → 3 → 4 returns node 3",
  hint: "Move one pointer twice as fast as another.",
  walk: "Slow starts at 1. When fast reaches 3, slow reaches 2. When fast leaves the list, slow reaches 3. Two fast steps correspond to one slow step.",
  time: "O(n) — one traversal.",
  space: "O(1) — two pointers.",
  python: `def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow`,
  java: `Node middle(Node head) {
    Node slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}`,
  level: 0,
  minutes: 15,
  topic: 3,
  id: 876,
  slug: "middle-of-the-linked-list",
  pattern: "Fast and slow pointers"
},
{
  name: "Valid Parentheses",
  statement: "Check if a string containing only ()[]{} has correctly nested, matching brackets.",
  example: "{[()]} → true, ([)] → false",
  hint: "The latest unmatched opening bracket must close first.",
  walk: "Push {, [ and (. The closing ) removes (, then ] removes [ and } removes {. Accept only an empty stack at the end. A mismatch fails immediately.",
  time: "O(n) — inspect every character once.",
  space: "O(n) — all brackets may be open.",
  python: `def valid(s):
    stack = []
    pairs = {')':'(', ']':'[', '}':'{'}
    for c in s:
        if c in pairs:
            if not stack or stack.pop() != pairs[c]:
                return False
        else:
            stack.append(c)
    return not stack`,
  java: `boolean valid(String s) {
    Deque<Character> st = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        int i = ")]}".indexOf(c);
        if (i < 0) st.push(c);
        else if (st.isEmpty() || st.pop() != "([{".charAt(i))
            return false;
    }
    return st.isEmpty();
}`,
  level: 0,
  minutes: 15,
  topic: 4,
  id: 20,
  slug: "valid-parentheses",
  pattern: "Matching stack"
},
{
  name: "Remove All Adjacent Duplicates In String",
  statement: "Repeatedly delete adjacent pairs of equal letters from a lowercase string until no pair remains.",
  example: "abbaca → ca",
  hint: "The stack top is the last surviving character.",
  walk: "Push a and b. The second b cancels b, exposing a. The next a cancels it. Push c and a, leaving ca. Each cancellation reveals the next possible match.",
  time: "O(n) — one push or pop per letter.",
  space: "O(n) — store surviving letters.",
  python: `def clean(s):
    st = []
    for c in s:
        if st and st[-1] == c: st.pop()
        else: st.append(c)
    return ''.join(st)`,
  java: `String clean(String s) {
    StringBuilder st = new StringBuilder();
    for (char c : s.toCharArray()) {
        int n = st.length();
        if (n > 0 && st.charAt(n-1) == c)
            st.setLength(n-1);
        else st.append(c);
    }
    return st.toString();
}`,
  level: 0,
  minutes: 15,
  topic: 4,
  id: 1047,
  slug: "remove-all-adjacent-duplicates-in-string",
  pattern: "Matching stack"
},
{
  name: "Number of Students Unable to Eat Lunch",
  statement: "Students queue for sandwiches of type 0 or 1. A match eats and leaves. Otherwise the student moves to the back. Count students left when nobody wants the top sandwich.",
  example: "students = [1, 0, 1], sandwiches = [0, 0, 1] → 2",
  hint: "Stop after one entire rotation without a match.",
  walk: "Move the first 1 to the back. The next student takes 0. Both remaining students want 1, so two unsuccessful attempts prove the next 0 cannot be served.",
  time: "O(n²) — each sandwich may take a full rotation.",
  space: "O(n) — the queue.",
  python: `from collections import deque

def lunch(students, sandwiches):
    q = deque(students)
    i = misses = 0
    while q and misses < len(q):
        x = q.popleft()
        if x == sandwiches[i]:
            i += 1
            misses = 0
        else:
            q.append(x)
            misses += 1
    return len(q)`,
  java: `int lunch(int[] students, int[] sandwiches) {
    Queue<Integer> q = new ArrayDeque<>();
    for (int s : students) q.add(s);
    int i=0, misses=0;
    while (!q.isEmpty() && misses<q.size()) {
        int x = q.remove();
        if (x == sandwiches[i]) {
            i++;
            misses = 0;
        } else {
            q.add(x);
            misses++;
        }
    }
    return q.size();
}`,
  level: 0,
  minutes: 15,
  topic: 5,
  id: 1700,
  slug: "number-of-students-unable-to-eat-lunch",
  pattern: "Queue simulation"
},
{
  name: "First Unique Character in a String",
  statement: "Return the index of the first nonrepeating lowercase English letter, or −1 if absent.",
  example: "aabc → 2",
  hint: "Keep first appearances in order and count all occurrences.",
  walk: "Queue indices 0, 2 and 3. The count of a becomes 2, so discard index 0. The first remaining candidate b occurs once at index 2.",
  time: "O(n) — count once and discard each candidate at most once.",
  space: "O(1) — at most 26 counts and indices.",
  python: `from collections import deque

def unique(s):
    q, count = deque(), {}
    for i, c in enumerate(s):
        count[c] = count.get(c, 0)+1
        if count[c] == 1: q.append(i)
    while q and count[s[q[0]]] > 1:
        q.popleft()
    return q[0] if q else -1`,
  java: `int unique(String s) {
    Queue<Integer> q = new ArrayDeque<>();
    int[] count = new int[26];
    for (int i=0; i<s.length(); i++) {
        if (++count[s.charAt(i)-'a'] == 1) q.add(i);
    }
    while (!q.isEmpty() && count[s.charAt(q.peek())-'a']>1)
        q.remove();
    return q.isEmpty() ? -1 : q.peek();
}`,
  level: 0,
  minutes: 15,
  topic: 5,
  id: 387,
  slug: "first-unique-character-in-a-string",
  pattern: "Frequency counting"
},
{
  name: "Maximum Depth of Binary Tree",
  statement: "Count the nodes on the longest root-to-leaf path of a binary tree. An empty tree has depth zero.",
  example: "[3, 9, 20, null, null, 15, 7] → 3",
  hint: "Compare the depths of the left and right subtrees.",
  walk: "Leaves 9, 15 and 7 each have depth 1. Node 20 adds one to reach 2. Root 3 adds one to the greater child depth and gives 3.",
  time: "O(n) — each node contributes once.",
  space: "O(h) — recursion follows a path of height h.",
  python: `def depth(root):
    if not root: return 0
    return 1 + max(depth(root.left), depth(root.right))`,
  java: `int depth(Node root) {
    if (root == null) return 0;
    return 1 + Math.max(depth(root.left), depth(root.right));
}`,
  level: 0,
  minutes: 15,
  topic: 6,
  id: 104,
  slug: "maximum-depth-of-binary-tree",
  pattern: "Postorder DFS"
},
{
  name: "Binary Tree Inorder Traversal",
  statement: "Return the values of a binary tree in left, root, right order.",
  example: "[2, 1, 3] → [1, 2, 3]",
  hint: "Use a helper that writes into the same list.",
  walk: "Visit the left subtree first to record 1. Append root 2. Visit the right subtree to record 3. The same order applies inside every subtree.",
  time: "O(n) — one append per node.",
  space: "O(h) recursion plus O(n) output.",
  python: `def inorder(root):
    out = []
    def visit(node):
        if node:
            visit(node.left)
            out.append(node.val)
            visit(node.right)
    visit(root)
    return out`,
  java: `List<Integer> inorder(Node root) {
    List<Integer> out = new ArrayList<>();
    visit(root, out);
    return out;
}
void visit(Node node, List<Integer> out) {
    if (node == null) return;
    visit(node.left, out);
    out.add(node.val);
    visit(node.right, out);
}`,
  level: 0,
  minutes: 15,
  topic: 6,
  id: 94,
  slug: "binary-tree-inorder-traversal",
  pattern: "Inorder DFS"
},
{
  name: "Find if Path Exists in Graph",
  statement: "Given n vertices and undirected edges, check if a path connects source s and target t.",
  example: "n = 4, edges = [[0,1], [0,2], [1,3]], s = 0, t = 3 → true",
  hint: "Mark each vertex when you enqueue it.",
  walk: "Build neighbors in both directions. Visit 0, queue 1 and 2, and mark them immediately. From 1 discover 3. The search reaches the target along 0, 1, 3.",
  time: "O(V + E) — visit vertices and scan incident edges.",
  space: "O(V + E) — neighbors, queue and visited set.",
  python: `from collections import deque

def path(n, edges, s, t):
    g = [[] for _ in range(n)]
    for a, b in edges:
        g[a].append(b)
        g[b].append(a)
    q, seen = deque([s]), {s}
    while q:
        u = q.popleft()
        if u == t: return True
        for v in g[u]:
            if v not in seen:
                seen.add(v)
                q.append(v)
    return False`,
  java: `boolean path(int n, int[][] edges, int s, int t) {
    List<List<Integer>> g = new ArrayList<>();
    for (int i=0; i<n; i++) g.add(new ArrayList<>());
    for (int[] e : edges) {
        g.get(e[0]).add(e[1]);
        g.get(e[1]).add(e[0]);
    }
    Queue<Integer> q = new ArrayDeque<>();
    boolean[] seen = new boolean[n];
    q.add(s);
    seen[s] = true;
    while (!q.isEmpty()) {
        int u = q.remove();
        if (u==t) return true;
        for (int v : g.get(u)) if (!seen[v]) {
            seen[v] = true;
            q.add(v);
        }
    }
    return false;
}`,
  level: 0,
  minutes: 15,
  topic: 7,
  id: 1971,
  slug: "find-if-path-exists-in-graph",
  pattern: "Breadth-first search"
},
{
  name: "Number of Provinces",
  statement: "Count connected groups of cities from a symmetric binary adjacency matrix, including isolated cities.",
  example: "[[1,1,0], [1,1,0], [0,0,1]] → 2",
  hint: "Start a fresh traversal from every unseen vertex.",
  walk: "Starting at 0 marks 0 and 1. Skip city 1 because it is marked. Starting at 2 adds a second group.",
  time: "O(n²) — inspect each row once.",
  space: "O(V) — stack and visited flags.",
  python: `def components(g):
    seen, count = set(), 0
    for start in range(len(g)):
        if start in seen: continue
        count += 1
        stack = [start]
        seen.add(start)
        while stack:
            u = stack.pop()
            for v in range(len(g)):
                if g[u][v] and v not in seen:
                    seen.add(v)
                    stack.append(v)
    return count`,
  java: `int components(int[][] g) {
    boolean[] seen = new boolean[g.length];
    int count = 0;
    Deque<Integer> stack = new ArrayDeque<>();
    for (int s = 0; s < g.length; s++) {
        if (seen[s]) continue;
        count++;
        stack.push(s);
        seen[s] = true;
        while (!stack.isEmpty()) {
            int u = stack.pop();
            for (int v=0; v<g.length; v++) if (g[u][v]==1 && !seen[v]) {
                seen[v] = true;
                stack.push(v);
            }
        }
    }
    return count;
}`,
  level: 1,
  minutes: 25,
  topic: 7,
  id: 547,
  slug: "number-of-provinces",
  pattern: "Connected components"
},
{
  name: "Assign Cookies",
  statement: "Each child needs a cookie at least as large as their requirement. Maximize the number satisfied using each cookie once.",
  example: "needs = [1, 2, 3], sizes = [1, 2] → 2",
  hint: "Use the smallest adequate cookie for the least demanding child.",
  walk: "Sort both arrays. Give size 1 to need 1 and size 2 to need 2. This leaves larger cookies available for larger needs. A cookie too small for the smallest unmet need cannot help anyone else.",
  time: "O(n log n + m log m) — sorting dominates.",
  space: "O(n + m) upper bound for sorting workspace.",
  python: `def assign(needs, sizes):
    needs.sort()
    sizes.sort()
    i = 0
    for size in sizes:
        if i < len(needs) and size >= needs[i]:
            i += 1
    return i`,
  java: `int assign(int[] needs, int[] sizes) {
    Arrays.sort(needs);
    Arrays.sort(sizes);
    int i = 0;
    for (int s : sizes)
        if (i < needs.length && s >= needs[i]) i++;
    return i;
}`,
  level: 0,
  minutes: 15,
  topic: 8,
  id: 455,
  slug: "assign-cookies",
  pattern: "Greedy matching"
},
{
  name: "Best Time to Buy and Sell Stock",
  statement: "Given daily prices, find the largest profit from buying once and selling on a later day. Return 0 if no gain is possible.",
  example: "[7, 1, 5, 3, 6, 4] → 5",
  hint: "Keep the lowest price seen so far.",
  walk: "The best buying price drops from 7 to 1. Selling at 5 would earn 4. Selling at 6 improves the gain to 5. Every possible sell day is paired with its cheapest prior buy.",
  time: "O(n) — scan once.",
  space: "O(1) — track minimum and best gain.",
  python: `def profit(prices):
    low, best = float('inf'), 0
    for p in prices:
        low = min(low, p)
        best = max(best, p-low)
    return best`,
  java: `int profit(int[] prices) {
    int low = Integer.MAX_VALUE, best = 0;
    for (int p : prices) {
        low = Math.min(low, p);
        best = Math.max(best, p-low);
    }
    return best;
}`,
  level: 0,
  minutes: 15,
  topic: 8,
  id: 121,
  slug: "best-time-to-buy-and-sell-stock",
  pattern: "Running minimum"
},
{
  name: "Climbing Stairs",
  statement: "How many ways can you climb n stairs taking 1 or 2 steps at a time? Use 1 ≤ n ≤ 45 and count the empty climb once.",
  example: "n = 4 → 5",
  hint: "Group routes by the size of the final step.",
  walk: "There is one way to reach each of 0 and 1. Add the previous two counts to get 2, 3 and 5. The final move comes from one or two stairs below, so the groups never overlap.",
  time: "O(n) — one update per stair.",
  space: "O(1) — two rolling counts.",
  python: `def stairs(n):
    a, b = 1, 1
    for _ in range(2, n+1):
        a, b = b, a+b
    return b`,
  java: `long stairs(int n) {
    long a = 1, b = 1;
    for (int i = 2; i <= n; i++) {
        long next = a+b;
        a = b;
        b = next;
    }
    return b;
}`,
  level: 0,
  minutes: 15,
  topic: 9,
  id: 70,
  slug: "climbing-stairs",
  pattern: "Rolling DP"
},
{
  name: "Min Cost Climbing Stairs",
  statement: "Start on stair 0 or 1. Pay its cost when leaving each stair and move one or two steps. Find the minimum cost to reach the top just beyond the last stair.",
  example: "[10, 15, 20] → 15",
  hint: "It costs zero to start on either of the first two stairs.",
  walk: "Reaching stair 2 costs min(10, 15) = 10. The top costs min(0 + 15, 10 + 20) = 15. Starting at 1 and jumping twice the single-step distance wins.",
  time: "O(n) — solve once per destination.",
  space: "O(1) — keep two previous costs.",
  python: `def min_cost(cost):
    a = b = 0
    for i in range(2, len(cost)+1):
        a, b = b, min(a+cost[i-2], b+cost[i-1])
    return b`,
  java: `int minCost(int[] cost) {
    int a = 0, b = 0;
    for (int i = 2; i <= cost.length; i++) {
        int next = Math.min(a+cost[i-2], b+cost[i-1]);
        a = b;
        b = next;
    }
    return b;
}`,
  level: 0,
  minutes: 15,
  topic: 9,
  id: 746,
  slug: "min-cost-climbing-stairs",
  pattern: "Rolling DP"
},
{
  name: "Sort Colors",
  statement: "Sort an array containing only 0, 1 and 2 in place in one pass.",
  example: "[2, 0, 2, 1, 1, 0] → [0, 0, 1, 1, 2, 2]",
  hint: "Maintain a zero prefix, a two suffix and an unclassified middle.",
  walk: "Swap the first 2 with the last 0. Inspect the new 0 before moving on. Send both 0s left and the remaining 2 right. Every iteration shrinks the unknown region by one.",
  time: "O(n) — classify one item per step.",
  space: "O(1) — three indices.",
  python: `def colors(a):
    l = i = 0
    r = len(a)-1
    while i <= r:
        if a[i] == 2:
            a[i], a[r] = a[r], a[i]
            r -= 1
        else:
            if a[i] == 0:
                a[l], a[i] = a[i], a[l]
                l += 1
            i += 1
    return a`,
  java: `int[] colors(int[] a) {
    int l = 0, i = 0, r = a.length-1;
    while (i <= r) {
        if (a[i] == 2) {
            a[i] = a[r];
            a[r--] = 2;
        } else {
            if (a[i] == 0) {
                a[i] = a[l];
                a[l++] = 0;
            }
            i++;
        }
    }
    return a;
}`,
  level: 1,
  minutes: 25,
  topic: 0,
  id: 75,
  slug: "sort-colors",
  pattern: "Three-way partition"
},
{
  name: "Merge Intervals",
  statement: "Combine closed intervals that overlap or touch, and return the sorted disjoint intervals.",
  example: "[[5, 8], [1, 4], [3, 6], [10, 12]] → [[1, 8], [10, 12]]",
  hint: "Sort by start. Compare each interval with the last merged end.",
  walk: "Start with [1, 4]. The next start 3 extends it to [1, 6], then 5 extends it to [1, 8]. Start 10 is beyond 8, so it opens a new group.",
  time: "O(n log n) — sort then scan.",
  space: "O(n) — output and sorting.",
  python: `def merge_ranges(a):
    out = []
    for l, r in sorted(a):
        if not out or l > out[-1][1]:
            out.append([l, r])
        else:
            out[-1][1] = max(out[-1][1], r)
    return out`,
  java: `List<int[]> mergeRanges(int[][] a) {
    Arrays.sort(a, Comparator.comparingInt(x -> x[0]));
    List<int[]> out = new ArrayList<>();
    for (int[] p : a) {
        if (out.isEmpty() || p[0] > out.get(out.size()-1)[1])
            out.add(p.clone());
        else {
            int[] last = out.get(out.size()-1);
            last[1] = Math.max(last[1], p[1]);
        }
    }
    return out;
}`,
  level: 1,
  minutes: 25,
  topic: 0,
  id: 56,
  slug: "merge-intervals",
  pattern: "Interval merging"
},
{
  name: "Find First and Last Position of Element in Sorted Array",
  statement: "Find the first and last indices of a target in a sorted array. Return [−1, −1] when absent.",
  example: "[1, 2, 2, 2, 5], target = 2 → [1, 3]",
  hint: "Find the first index at least x and the first strictly greater than x.",
  walk: "The left boundary is 1. To find the right boundary, skip values equal to 2 as well. That gives 4. Subtract one to get 3. Equal boundaries mean no match.",
  time: "O(log n) — two binary searches.",
  space: "O(1) — fixed indices.",
  python: `def span(a, x):
    def bound(right):
        l, r = 0, len(a)
        while l < r:
            m = (l+r)//2
            if a[m] < x or (right and a[m] == x):
                l = m+1
            else: r = m
        return l
    i, j = bound(False), bound(True)
    return [i, j-1] if i < j else [-1, -1]`,
  java: `int[] span(int[] a, int x) {
    int i = bound(a, x, false), j = bound(a, x, true);
    return i < j ? new int[]{i, j-1} : new int[]{-1, -1};
}
int bound(int[] a, int x, boolean right) {
    int l = 0, r = a.length;
    while (l < r) {
        int m = l + (r-l)/2;
        if (a[m] < x || (right && a[m] == x)) l = m+1;
        else r = m;
    }
    return l;
}`,
  level: 1,
  minutes: 25,
  topic: 1,
  id: 34,
  slug: "find-first-and-last-position-of-element-in-sorted-array",
  pattern: "Lower bound"
},
{
  name: "Search in Rotated Sorted Array",
  statement: "Find the target index in a rotated ascending array of distinct values. Return −1 if absent.",
  example: "[4, 5, 6, 7, 0, 1, 2], target = 0 → 4",
  hint: "At least one half is always sorted.",
  walk: "The left half from 4 to 7 is sorted and excludes 0. Search the right half [0, 1, 2]. The middle is 1, so keep the left side and find 0 at index 4.",
  time: "O(log n) — discard one half per step.",
  space: "O(1) — only bounds.",
  python: `def rotated(a, x):
    l, r = 0, len(a)-1
    while l <= r:
        m = (l+r)//2
        if a[m] == x: return m
        if a[l] <= a[m]:
            if a[l] <= x < a[m]: r = m-1
            else: l = m+1
        elif a[m] < x <= a[r]: l = m+1
        else: r = m-1
    return -1`,
  java: `int rotated(int[] a, int x) {
    int l = 0, r = a.length-1;
    while (l <= r) {
        int m = l+(r-l)/2;
        if (a[m] == x) return m;
        if (a[l] <= a[m]) {
            if (a[l] <= x && x < a[m]) r = m-1;
            else l = m+1;
        } else if (a[m] < x && x <= a[r]) l = m+1;
        else r = m-1;
    }
    return -1;
}`,
  level: 1,
  minutes: 25,
  topic: 1,
  id: 33,
  slug: "search-in-rotated-sorted-array",
  pattern: "Binary search"
},
{
  name: "Permutations",
  statement: "Generate all orderings of a distinct integer array in any order.",
  example: "[1, 2] → [[1, 2], [2, 1]]",
  hint: "Swap each available element into the current slot, then undo the swap.",
  walk: "Fix 1 at the front and record [1, 2]. Restore the array and fix 2 at the front to record [2, 1]. Recursion applies the same choice to the remaining suffix.",
  time: "O(n · n!) — copy n values per ordering.",
  space: "O(n) stack plus O(n · n!) results.",
  python: `def permutations(a):
    out = []
    def visit(i):
        if i == len(a): out.append(a.copy())
        for j in range(i, len(a)):
            a[i], a[j] = a[j], a[i]
            visit(i+1)
            a[i], a[j] = a[j], a[i]
    visit(0)
    return out`,
  java: `List<int[]> permutations(int[] a) {
    List<int[]> out = new ArrayList<>();
    visit(a, 0, out);
    return out;
}
void visit(int[] a, int i, List<int[]> out) {
    if (i == a.length) out.add(a.clone());
    for (int j = i; j < a.length; j++) {
        swap(a, i, j);
        visit(a, i+1, out);
        swap(a, i, j);
    }
}
void swap(int[] a, int i, int j) {
    int t = a[i]; a[i] = a[j]; a[j] = t;
}`,
  level: 1,
  minutes: 25,
  topic: 2,
  id: 46,
  slug: "permutations",
  pattern: "Choose and undo"
},
{
  name: "Generate Parentheses",
  statement: "Generate every valid string of n pairs of parentheses, for 0 ≤ n ≤ 10.",
  example: "n = 2 → [(()), ()()]",
  hint: "Never close more pairs than you have opened.",
  walk: "Start with an opening bracket. Another opening forces two closings, yielding (()). Closing first leaves one fresh pair, yielding ()(). Only legal prefixes are explored.",
  time: "O(n · Cₙ) — Cₙ is the nth Catalan number of valid strings.",
  space: "O(n) path plus O(n · Cₙ) results.",
  python: `def generate(n):
    out, path = [], []
    def visit(l, r):
        if r == n: out.append(''.join(path))
        if l < n:
            path.append('(')
            visit(l+1, r)
            path.pop()
        if r < l:
            path.append(')')
            visit(l, r+1)
            path.pop()
    visit(0, 0)
    return out`,
  java: `List<String> generate(int n) {
    List<String> out = new ArrayList<>();
    visit(new char[2*n], 0, 0, out);
    return out;
}
void visit(char[] s, int l, int r, List<String> out) {
    if (2*r == s.length) out.add(new String(s));
    if (2*l < s.length) {
        s[l+r] = '(';
        visit(s, l+1, r, out);
    }
    if (r < l) {
        s[l+r] = ')';
        visit(s, l, r+1, out);
    }
}`,
  level: 1,
  minutes: 25,
  topic: 2,
  id: 22,
  slug: "generate-parentheses",
  pattern: "Choose and undo"
},
{
  name: "Linked List Cycle",
  statement: "Determine whether following next pointers eventually revisits a node.",
  example: "1 → 2 → 3 → 4 → node 2 again → true",
  hint: "Compare node identity, even if different nodes share a value.",
  walk: "Move slow once and fast twice. They visit (2, 3), (3, 2) and (4, 4). Inside a cycle the gap changes by one per step, so a meeting is inevitable. Otherwise fast reaches null.",
  time: "O(n) — at most a prefix and a cycle traversal.",
  space: "O(1) — two pointers.",
  python: `def cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast: return True
    return False`,
  java: `boolean cycle(Node head) {
    Node slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}`,
  level: 0,
  minutes: 15,
  topic: 3,
  id: 141,
  slug: "linked-list-cycle",
  pattern: "Fast and slow pointers"
},
{
  name: "Merge Two Sorted Lists",
  statement: "Merge two disjoint ascending linked lists by relinking their existing nodes.",
  example: "1 → 4 and 2 → 3 become 1 → 2 → 3 → 4",
  hint: "Keep a tail pointer behind the merged prefix.",
  walk: "Use a temporary dummy node. Attach 1, then 2 and 3 as each is smaller than 4. Attach the remaining list starting at 4. Return the node after the dummy.",
  time: "O(n + m) — advance one list per step.",
  space: "O(1) — reuse the nodes.",
  python: `def merge_lists(a, b):
    dummy = tail = Node(0)
    while a and b:
        if a.val <= b.val:
            tail.next = a
            a = a.next
        else:
            tail.next = b
            b = b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next`,
  java: `Node mergeLists(Node a, Node b) {
    Node dummy = new Node(0), tail = dummy;
    while (a != null && b != null) {
        if (a.val <= b.val) {
            tail.next = a;
            a = a.next;
        } else {
            tail.next = b;
            b = b.next;
        }
        tail = tail.next;
    }
    tail.next = a != null ? a : b;
    return dummy.next;
}`,
  level: 0,
  minutes: 15,
  topic: 3,
  id: 21,
  slug: "merge-two-sorted-lists",
  pattern: "Two pointers"
},
{
  name: "Next Greater Element II",
  statement: "For every entry in a circular array, find the first strictly larger value ahead, or −1 if absent.",
  example: "[2, 1, 3, 2] → [3, 3, −1, 3]",
  hint: "Stack indices that still need an answer.",
  walk: "The first 3 resolves 2 and 1. The final 2 waits until a second scan reaches 3 again. Only push indices on the first pass to avoid duplicates.",
  time: "O(n) — push and pop each index at most once.",
  space: "O(n) — stack and answer.",
  python: `def greater(a):
    out, st = [-1]*len(a), []
    for i in range(2*len(a)):
        x = a[i % len(a)]
        while st and a[st[-1]] < x:
            out[st.pop()] = x
        if i < len(a): st.append(i)
    return out`,
  java: `int[] greater(int[] a) {
    int[] out = new int[a.length];
    Arrays.fill(out, -1);
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < 2*a.length; i++) {
        int x = a[i % a.length];
        while (!st.isEmpty() && a[st.peek()] < x)
            out[st.pop()] = x;
        if (i < a.length) st.push(i);
    }
    return out;
}`,
  level: 1,
  minutes: 25,
  topic: 4,
  id: 503,
  slug: "next-greater-element-ii",
  pattern: "Monotonic stack"
},
{
  name: "Online Stock Span",
  statement: "For each day, count consecutive days ending today with prices at most today’s price. Process the stream as an array for this walkthrough.",
  example: "[100, 80, 60, 70, 60, 75] → [1, 1, 1, 2, 1, 4]",
  hint: "Find the nearest earlier price strictly greater than today’s.",
  walk: "When 70 arrives, remove 60, leaving 80 as the barrier. On the last day remove 60 and 70. The previous larger price is 80 at index 1, so the span is 5 − 1 = 4.",
  time: "O(n) — each index enters and leaves once.",
  space: "O(n) — decreasing stack and output.",
  python: `def stock(a):
    out, st = [], []
    for i, x in enumerate(a):
        while st and a[st[-1]] <= x: st.pop()
        out.append(i - (st[-1] if st else -1))
        st.append(i)
    return out`,
  java: `int[] stock(int[] a) {
    int[] out = new int[a.length];
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < a.length; i++) {
        while (!st.isEmpty() && a[st.peek()] <= a[i]) st.pop();
        out[i] = i - (st.isEmpty() ? -1 : st.peek());
        st.push(i);
    }
    return out;
}`,
  level: 1,
  minutes: 25,
  topic: 4,
  id: 901,
  slug: "online-stock-span",
  pattern: "Monotonic stack"
},
{
  name: "Implement Queue using Stacks",
  statement: "Implement a FIFO queue with push, pop, peek and empty using two stacks. Only access the front of nonempty queues.",
  example: "push(4), push(7), pop(), push(8), pop() → 4, 7",
  hint: "Pour the input stack into the output stack only when the output stack empties.",
  walk: "Push 4 then 7. Transfer both to reverse their order and pop 4. Push 8 onto the input stack. Pop 7 from the still nonempty output stack to preserve arrival order.",
  time: "O(1) amortized per action — each item transfers once. One removal can take O(n).",
  space: "O(n) — two stacks.",
  python: `class MyQueue:
    def __init__(self):
        self.a, self.b = [], []

    def push(self, x):
        self.a.append(x)

    def peek(self):
        if not self.b:
            while self.a:
                self.b.append(self.a.pop())
        return self.b[-1]

    def pop(self):
        self.peek()
        return self.b.pop()

    def empty(self):
        return not self.a and not self.b`,
  java: `class MyQueue {
    Deque<Integer> a = new ArrayDeque<>();
    Deque<Integer> b = new ArrayDeque<>();

    public void push(int x) { a.push(x); }

    public int peek() {
        if (b.isEmpty())
            while (!a.isEmpty()) b.push(a.pop());
        return b.peek();
    }
    public int pop() {
        peek();
        return b.pop();
    }
    public boolean empty() { return a.isEmpty() && b.isEmpty(); }
}`,
  level: 0,
  minutes: 15,
  topic: 5,
  id: 232,
  slug: "implement-queue-using-stacks",
  pattern: "Two stacks"
},
{
  name: "Number of Recent Calls",
  statement: "For each increasing nonnegative timestamp t in milliseconds, count requests in the inclusive interval [t − 3000, t]. This walkthrough batches the requests.",
  example: "[1, 100, 3001, 3002] → [1, 2, 3, 3]",
  hint: "Only the oldest requests can expire.",
  walk: "At 3001 the threshold is 1, so all three requests count. At 3002 the threshold becomes 2. Remove timestamp 1 and keep the remaining three. Expired times never become valid again.",
  time: "O(n) — enqueue and evict each time once.",
  space: "O(w) queue for a peak window of w requests plus O(n) output.",
  python: `from collections import deque

def counts(times):
    q, out = deque(), []
    for t in times:
        q.append(t)
        while q[0] < t-3000: q.popleft()
        out.append(len(q))
    return out`,
  java: `int[] counts(int[] times) {
    Queue<Integer> q = new ArrayDeque<>();
    int[] out = new int[times.length];
    for (int i = 0; i < times.length; i++) {
        q.add(times[i]);
        while (q.peek() < times[i]-3000) q.remove();
        out[i] = q.size();
    }
    return out;
}`,
  level: 0,
  minutes: 15,
  topic: 5,
  id: 933,
  slug: "number-of-recent-calls",
  pattern: "Sliding window"
},
{
  name: "Binary Tree Level Order Traversal",
  statement: "Return binary tree values grouped by depth from left to right.",
  example: "[3, 9, 20, null, null, 15, 7] → [[3], [9, 20], [15, 7]]",
  hint: "Freeze the queue length before starting each level.",
  walk: "Begin with 3. Process exactly one node and enqueue 9 and 20. Now process exactly two nodes, adding 15 and 7. Those two form the final level.",
  time: "O(n) — dequeue each node once.",
  space: "O(w) queue at maximum width w, plus O(n) output.",
  python: `from collections import deque

def levels(root):
    q = deque([root] if root else [])
    out = []
    while q:
        row = []
        for _ in range(len(q)):
            node = q.popleft()
            row.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        out.append(row)
    return out`,
  java: `List<List<Integer>> levels(Node root) {
    List<List<Integer>> out = new ArrayList<>();
    Queue<Node> q = new ArrayDeque<>();
    if (root != null) q.add(root);
    while (!q.isEmpty()) {
        List<Integer> row = new ArrayList<>();
        for (int k = q.size(); k > 0; k--) {
            Node u = q.remove();
            row.add(u.val);
            if (u.left != null) q.add(u.left);
            if (u.right != null) q.add(u.right);
        }
        out.add(row);
    }
    return out;
}`,
  level: 1,
  minutes: 25,
  topic: 6,
  id: 102,
  slug: "binary-tree-level-order-traversal",
  pattern: "Breadth-first search"
},
{
  name: "Validate Binary Search Tree",
  statement: "Check that every node exceeds all values on its left and is below all values on its right. Reject duplicates.",
  example: "[5, 1, 7, null, null, 4, 8] → false",
  hint: "Pass down an open interval from every ancestor.",
  walk: "The right subtree must exceed 5. Node 7 fits, but its left child 4 must lie between 5 and 7. It violates the lower bound inherited from the root.",
  time: "O(n) — check each node once.",
  space: "O(h) — recursion depth is tree height.",
  python: `def valid_bst(u, lo=float('-inf'), hi=float('inf')):
    if not u: return True
    return (lo < u.val < hi
            and valid_bst(u.left, lo, u.val)
            and valid_bst(u.right, u.val, hi))`,
  java: `boolean validBST(Node root) {
    return check(root, Long.MIN_VALUE, Long.MAX_VALUE);
}
boolean check(Node u, long lo, long hi) {
    if (u == null) return true;
    return lo < u.val && u.val < hi
        && check(u.left, lo, u.val)
        && check(u.right, u.val, hi);
}`,
  level: 1,
  minutes: 25,
  topic: 6,
  id: 98,
  slug: "validate-binary-search-tree",
  pattern: "Bounds propagation"
},
{
  name: "Number of Islands",
  statement: "Count groups of 1s connected by edges in a nonempty rectangular binary grid. You may modify the grid. Use integer cells for this walkthrough.",
  example: "[[1,1,0], [0,1,0], [1,0,1]] → 3",
  hint: "Flood each new island and mark its land as water.",
  walk: "Start at the upper left and erase its two connected neighbors too. The bottom corners are only diagonal to the center. Each starts a fresh flood, for three islands.",
  time: "O(rows × cols) — visit each cell at most once during floods.",
  space: "O(rows × cols) — the worklist can hold a large island.",
  python: `def islands(g):
    m, n, count = len(g), len(g[0]), 0
    for i in range(m):
        for j in range(n):
            if not g[i][j]: continue
            count += 1
            g[i][j] = 0
            st = [(i, j)]
            while st:
                r, c = st.pop()
                for x,y in [(r-1,c),(r+1,c),(r,c-1),(r,c+1)]:
                    if 0 <= x < m and 0 <= y < n and g[x][y]:
                        g[x][y] = 0
                        st.append((x, y))
    return count`,
  java: `int islands(int[][] g) {
    int m = g.length, n = g[0].length, count = 0;
    int[] d = {1, 0, -1, 0, 1};
    Deque<int[]> st = new ArrayDeque<>();
    for (int i=0; i<m; i++) for (int j=0; j<n; j++) {
        if (g[i][j] == 0) continue;
        count++;
        g[i][j] = 0;
        st.push(new int[]{i,j});
        while (!st.isEmpty()) {
            int[] p = st.pop();
            for (int k=0; k<4; k++) {
                int x=p[0]+d[k], y=p[1]+d[k+1];
                if (x>=0 && x<m && y>=0 && y<n && g[x][y]==1) {
                    g[x][y] = 0;
                    st.push(new int[]{x,y});
                }
            }
        }
    }
    return count;
}`,
  level: 1,
  minutes: 25,
  topic: 7,
  id: 200,
  slug: "number-of-islands",
  pattern: "Connected components"
},
{
  name: "Shortest Path in Binary Matrix",
  statement: "Find the shortest clear path from top left to bottom right of a square 0/1 grid using eight directions. Only zeros are open. Count visited cells or return −1 if impossible. You may change the grid.",
  example: "[[0, 1], [1, 0]] → 2",
  hint: "A FIFO queue explores paths in order of distance.",
  walk: "Start at the open upper left with distance 1. Both direct neighbors are blocked, but the diagonal reaches the goal at distance 2. Mark cells on enqueue so each enters once.",
  time: "O(n²) — check eight neighbors per cell.",
  space: "O(n²) — queue capacity.",
  python: `from collections import deque

def shortest(g):
    n = len(g)
    if g[0][0]: return -1
    q = deque([(0,0,1)])
    g[0][0] = 1
    while q:
        i,j,d = q.popleft()
        if i == j == n-1: return d
        for x in range(max(0,i-1), min(n,i+2)):
            for y in range(max(0,j-1), min(n,j+2)):
                if not g[x][y]:
                    g[x][y] = 1
                    q.append((x,y,d+1))
    return -1`,
  java: `int shortest(int[][] g) {
    int n=g.length;
    if (g[0][0]==1) return -1;
    Queue<int[]> q = new ArrayDeque<>();
    q.add(new int[]{0,0,1});
    g[0][0]=1;
    while (!q.isEmpty()) {
        int[] p=q.remove();
        if (p[0]==n-1 && p[1]==n-1) return p[2];
        for (int x=Math.max(0,p[0]-1); x<Math.min(n,p[0]+2); x++)
            for (int y=Math.max(0,p[1]-1); y<Math.min(n,p[1]+2); y++)
                if (g[x][y]==0) {
                    g[x][y]=1;
                    q.add(new int[]{x,y,p[2]+1});
                }
    }
    return -1;
}`,
  level: 1,
  minutes: 25,
  topic: 7,
  id: 1091,
  slug: "shortest-path-in-binary-matrix",
  pattern: "Breadth-first search"
},
{
  name: "Non-overlapping Intervals",
  statement: "Remove the fewest intervals to eliminate overlaps. Touching endpoints are allowed.",
  example: "[[1, 4], [2, 3], [3, 5], [5, 7]] → 1",
  hint: "Which first meeting leaves the most time available?",
  walk: "Sort by end. Choose [2, 3], skip [1, 4], then take [3, 5] and [5, 7]. Replacing a schedule’s first meeting with an earlier finishing one preserves every later choice. Keep three and remove one.",
  time: "O(n log n) — sort by finish time.",
  space: "O(n) — sorting workspace.",
  python: `def meetings(a):
    end, count = float('-inf'), 0
    for l, r in sorted(a, key=lambda p: p[1]):
        if l >= end:
            count += 1
            end = r
    return len(a)-count`,
  java: `int meetings(int[][] a) {
    Arrays.sort(a, Comparator.comparingInt(p -> p[1]));
    int end = Integer.MIN_VALUE, count = 0;
    for (int[] p : a) if (p[0] >= end) {
        count++;
        end = p[1];
    }
    return a.length-count;
}`,
  level: 1,
  minutes: 25,
  topic: 8,
  id: 435,
  slug: "non-overlapping-intervals",
  pattern: "Earliest finish"
},
{
  name: "Jump Game",
  statement: "Each nonnegative entry gives your maximum jump from that index. Can you reach the last index from index 0 of a nonempty array?",
  example: "[3, 2, 1, 0, 4] → false",
  hint: "Track the farthest reachable position.",
  walk: "Index 0 reaches 3. Neither 1 nor 2 extends that boundary. Index 3 has zero jump length. Index 4 is outside the reachable prefix, so the answer is false.",
  time: "O(n) — one scan.",
  space: "O(1) — one frontier.",
  python: `def reachable(a):
    far = 0
    for i, x in enumerate(a):
        if i > far: return False
        far = max(far, i+x)
    return True`,
  java: `boolean reachable(int[] a) {
    long far = 0;
    for (int i = 0; i < a.length; i++) {
        if (i > far) return false;
        far = Math.max(far, (long)i+a[i]);
    }
    return true;
}`,
  level: 1,
  minutes: 25,
  topic: 8,
  id: 55,
  slug: "jump-game",
  pattern: "Greedy reach"
},
{
  name: "House Robber",
  statement: "Maximize the sum of nonadjacent values in an array of nonnegative house amounts.",
  example: "[2, 7, 9, 3, 1] → 12",
  hint: "Either skip each house or take it and add the best sum from two houses back.",
  walk: "The best totals after each house are 2, 7, 11, 11 and 12. At the last house take 1 plus the best through house three. The chosen values are 2, 9 and 1.",
  time: "O(n) — two choices per house.",
  space: "O(1) — two previous totals.",
  python: `def rob(a):
    prev = best = 0
    for x in a:
        prev, best = best, max(best, prev+x)
    return best`,
  java: `int rob(int[] a) {
    int prev = 0, best = 0;
    for (int x : a) {
        int next = Math.max(best, prev+x);
        prev = best;
        best = next;
    }
    return best;
}`,
  level: 1,
  minutes: 25,
  topic: 9,
  id: 198,
  slug: "house-robber",
  pattern: "Rolling DP"
},
{
  name: "Coin Change",
  statement: "Find the fewest coins needed for a nonnegative amount using unlimited copies of positive denominations. Return −1 if impossible.",
  example: "coins = [1, 3, 4], amount = 6 → 2",
  hint: "Try every possible last coin for each smaller total.",
  walk: "Start with zero coins for 0. The best counts for 1 through 5 are 1, 2, 1, 1 and 2. For 6, ending with 3 gives 1 + dp[3] = 2, beating the greedy choice 4 + 1 + 1.",
  time: "O(amount × number of coins) — try each denomination per total.",
  space: "O(amount) — one count per total.",
  python: `def change(coins, amount):
    dp = [0] + [amount+1]*amount
    for x in range(1, amount+1):
        for c in coins:
            if c <= x:
                dp[x] = min(dp[x], 1+dp[x-c])
    return dp[amount] if dp[amount] <= amount else -1`,
  java: `int change(int[] coins, int amount) {
    int[] dp = new int[amount+1];
    Arrays.fill(dp, amount+1);
    dp[0] = 0;
    for (int x = 1; x <= amount; x++)
        for (int c : coins) if (c <= x)
            dp[x] = Math.min(dp[x], 1+dp[x-c]);
    return dp[amount] <= amount ? dp[amount] : -1;
}`,
  level: 1,
  minutes: 25,
  topic: 9,
  id: 322,
  slug: "coin-change",
  pattern: "Unbounded knapsack"
},
{
  name: "Largest Number",
  statement: "Arrange nonnegative integers so their concatenation forms the largest possible number. Return a string. Assume nonempty input.",
  example: "[3, 30, 34, 5, 9] → 9534330",
  hint: "Compare two strings by concatenating them in both orders.",
  walk: "Place 3 before 30 since 330 beats 303. Place 34 before 3 since 343 beats 334. Ordering every pair this way yields 9, 5, 34, 3, 30. Collapse an all-zero result to one zero.",
  time: "O(d · n log n) — each comparison uses up to twice the maximum digit length d.",
  space: "O(n · d) — converted strings and result.",
  python: `from functools import cmp_to_key

def largest(a):
    def compare(x, y):
        return (x+y < y+x) - (x+y > y+x)
    parts = sorted(map(str, a), key=cmp_to_key(compare))
    return '0' if parts[0] == '0' else ''.join(parts)`,
  java: `String largest(int[] a) {
    String[] s = new String[a.length];
    for (int i=0; i<a.length; i++) s[i] = ""+a[i];
    Arrays.sort(s, (x,y) -> (y+x).compareTo(x+y));
    return s[0].equals("0") ? "0" : String.join("", s);
}`,
  level: 1,
  minutes: 25,
  topic: 0,
  id: 179,
  slug: "largest-number",
  pattern: "Custom ordering"
},
{
  name: "Count of Smaller Numbers After Self",
  statement: "For every position, count the strictly smaller elements to its right.",
  example: "[5, 2, 6, 1] → [2, 1, 1, 0]",
  hint: "Merge sorted indices and count right-side entries already taken.",
  walk: "The halves contribute one smaller value each for 5 and 6. In the final merge, 1 moves ahead of 2 and 5. Add one to both of their counts. Taking the left index first on ties avoids counting equals.",
  time: "O(n log n) — linear merging at each level.",
  space: "O(n) — temporary arrays and logarithmic recursion.",
  python: `def smaller(a):
    out = [0]*len(a)
    def sort(ids):
        if len(ids) < 2: return ids
        m = len(ids)//2
        l, r = sort(ids[:m]), sort(ids[m:])
        i = j = 0
        for k in range(len(ids)):
            if j == len(r) or (i < len(l) and a[l[i]] <= a[r[j]]):
                out[l[i]] += j
                ids[k] = l[i]
                i += 1
            else:
                ids[k] = r[j]
                j += 1
        return ids
    sort(list(range(len(a))))
    return out`,
  java: `int[] smaller(int[] a) {
    int[] out=new int[a.length], ids=new int[a.length];
    for (int i=0; i<a.length; i++) ids[i]=i;
    sort(a, ids, out);
    return out;
}
void sort(int[] a, int[] ids, int[] out) {
    if (ids.length<2) return;
    int m=ids.length/2;
    int[] l=Arrays.copyOfRange(ids,0,m);
    int[] r=Arrays.copyOfRange(ids,m,ids.length);
    sort(a,l,out);
    sort(a,r,out);
    int i=0, j=0;
    for (int k=0; k<ids.length; k++) {
        if (j==r.length || (i<l.length && a[l[i]]<=a[r[j]])) {
            out[l[i]]+=j;
            ids[k]=l[i++];
        } else ids[k]=r[j++];
    }
}`,
  level: 2,
  minutes: 40,
  topic: 0,
  id: 315,
  slug: "count-of-smaller-numbers-after-self",
  pattern: "Merge and count"
},
{
  name: "Koko Eating Bananas",
  statement: "Eat from one pile per hour at integer speed k, finishing partial piles in a full hour. Find the smallest speed that clears all positive piles in h hours. Assume h ≥ number of piles ≥ 1.",
  example: "[3, 6, 7, 11], h = 8 → 4",
  hint: "Total hours never increase as speed rises.",
  walk: "At speed 3 the piles need 1 + 2 + 3 + 4 = 10 hours. At 4 they need 1 + 2 + 2 + 3 = 8. Binary search for the first feasible speed between 1 and the largest pile.",
  time: "O(n log(M + 1)) — scan n piles per probe up to maximum M.",
  space: "O(1) — bounds and running sum.",
  python: `def speed(a, h):
    l, r = 1, max(a)
    while l < r:
        k = (l+r)//2
        if sum((x+k-1)//k for x in a) <= h: r = k
        else: l = k+1
    return l`,
  java: `int speed(int[] a, int h) {
    int l = 1, r = Arrays.stream(a).max().getAsInt();
    while (l < r) {
        int k = l+(r-l)/2;
        long hours = 0;
        for (int x : a) hours += 1+(x-1)/k;
        if (hours <= h) r = k;
        else l = k+1;
    }
    return l;
}`,
  level: 1,
  minutes: 25,
  topic: 1,
  id: 875,
  slug: "koko-eating-bananas",
  pattern: "Binary search on answer"
},
{
  name: "Split Array Largest Sum",
  statement: "Split a nonnegative array into k nonempty contiguous parts. Minimize the largest part sum, with 1 ≤ k ≤ n.",
  example: "[7, 2, 5, 10, 8], k = 2 → 18",
  hint: "For a proposed limit, pack each part as far as it fits.",
  walk: "At limit 17 the greedy groups are [7, 2, 5], [10], [8]. At 18 the last two fit together. Packing the longest valid prefix minimizes group count. Extra splits are safe because entries are nonnegative.",
  time: "O(n log(S + 1) + n) — scan per probe up to total S.",
  space: "O(1) — running sum and count.",
  python: `def split(a, k):
    l, r = max(a), sum(a)
    while l < r:
        cap = (l+r)//2
        groups, total = 1, 0
        for x in a:
            if total+x > cap:
                groups += 1
                total = 0
            total += x
        if groups <= k: r = cap
        else: l = cap+1
    return l`,
  java: `long split(int[] a, int k) {
    long l = 0, r = 0;
    for (int x : a) { l = Math.max(l,x); r += x; }
    while (l < r) {
        long cap = l+(r-l)/2, sum = 0;
        int groups = 1;
        for (int x : a) {
            if (sum+x > cap) { groups++; sum = 0; }
            sum += x;
        }
        if (groups <= k) r = cap;
        else l = cap+1;
    }
    return l;
}`,
  level: 2,
  minutes: 40,
  topic: 1,
  id: 410,
  slug: "split-array-largest-sum",
  pattern: "Binary search on answer"
},
{
  name: "Combination Sum",
  statement: "Find unique combinations of distinct positive candidates summing to a target from 1 to 100. You may reuse a candidate.",
  example: "[2, 3, 6, 7], target = 7 → [[2, 2, 3], [7]]",
  hint: "Recurse from the chosen index to allow reuse without changing order.",
  walk: "After two 2s the remainder is 3, completed by one 3. Backtrack to try other starting values. Choosing 7 immediately completes the second path. Never revisit earlier indices.",
  time: "O(n · (D + 1) · nᴰ) loose upper bound for n candidates and depth D = ⌊target / minimum⌋.",
  space: "O(D) path and recursion, excluding returned combinations.",
  python: `def combinations(a, target):
    out, path = [], []
    def visit(i, left):
        if left == 0:
            out.append(path.copy())
            return
        for j in range(i, len(a)):
            if a[j] <= left:
                path.append(a[j])
                visit(j, left-a[j])
                path.pop()
    visit(0, target)
    return out`,
  java: `List<List<Integer>> combinations(int[] a, int target) {
    List<List<Integer>> out = new ArrayList<>();
    visit(a, 0, target, new ArrayList<>(), out);
    return out;
}
void visit(int[] a, int i, int left, List<Integer> path,
           List<List<Integer>> out) {
    if (left == 0) { out.add(new ArrayList<>(path)); return; }
    for (int j=i; j<a.length; j++) if (a[j]<=left) {
        path.add(a[j]);
        visit(a, j, left-a[j], path, out);
        path.remove(path.size()-1);
    }
}`,
  level: 1,
  minutes: 25,
  topic: 2,
  id: 39,
  slug: "combination-sum",
  pattern: "Choose and undo"
},
{
  name: "N-Queens II",
  statement: "Count ways to place n queens on an n by n board without sharing a row, column or diagonal. Use 1 ≤ n ≤ 12.",
  example: "n = 4 → 2",
  hint: "The two diagonals through (r, c) have fixed r + c and r − c.",
  walk: "Place one queen per row and mark its column and diagonals. Undo the marks when a branch ends. For four rows the only valid column sequences are [1, 3, 0, 2] and [2, 0, 3, 1].",
  time: "O(n · n!) upper bound — scan n columns per partial permutation.",
  space: "O(n) — three marker arrays and recursion.",
  python: `def queens(n):
    col, up, down = set(), set(), set()
    def visit(r):
        if r == n: return 1
        total = 0
        for c in range(n):
            if c in col or r+c in up or r-c in down: continue
            col.add(c)
            up.add(r+c)
            down.add(r-c)
            total += visit(r+1)
            col.remove(c)
            up.remove(r+c)
            down.remove(r-c)
        return total
    return visit(0)`,
  java: `int queens(int n) {
    return visit(0, new boolean[n], new boolean[2*n],
                 new boolean[2*n]);
}
int visit(int r, boolean[] cols, boolean[] up, boolean[] down) {
    int n = cols.length, total = 0;
    if (r == n) return 1;
    for (int c=0; c<n; c++) {
        int a = r+c, b = r-c+n;
        if (cols[c] || up[a] || down[b]) continue;
        cols[c] = up[a] = down[b] = true;
        total += visit(r+1, cols, up, down);
        cols[c] = up[a] = down[b] = false;
    }
    return total;
}`,
  level: 2,
  minutes: 40,
  topic: 2,
  id: 52,
  slug: "n-queens-ii",
  pattern: "Choose and undo"
},
{
  name: "Linked List Cycle II",
  statement: "Return the node where a linked list cycle begins, or null when there is no cycle.",
  example: "1 → 2 → 3 → 4 → node 2 again returns node 2",
  hint: "After the two-speed meeting, reset one pointer to the head.",
  walk: "The pointers meet at 4 after three slow steps, a multiple of the cycle length. Walk from 1 and 4 at equal speed. Both reach 2 after one step. The remaining distance to the entry matches the prefix length modulo the cycle length.",
  time: "O(n) — one meeting phase and one prefix walk.",
  space: "O(1) — two pointers.",
  python: `def entry(head):
    a = b = head
    while b and b.next:
        a, b = a.next, b.next.next
        if a is b:
            a = head
            while a is not b:
                a, b = a.next, b.next
            return a
    return None`,
  java: `Node entry(Node head) {
    Node a = head, b = head;
    while (b != null && b.next != null) {
        a = a.next;
        b = b.next.next;
        if (a == b) {
            a = head;
            while (a != b) { a = a.next; b = b.next; }
            return a;
        }
    }
    return null;
}`,
  level: 1,
  minutes: 25,
  topic: 3,
  id: 142,
  slug: "linked-list-cycle-ii",
  pattern: "Fast and slow pointers"
},
{
  name: "Remove Nth Node From End of List",
  statement: "Remove the nth node from the end of an acyclic linked list in one pass. Assume 1 ≤ n ≤ length.",
  example: "[1, 2, 3, 4, 5], n = 2 → [1, 2, 3, 5]",
  hint: "Create an n-node gap starting from a dummy node.",
  walk: "Move fast two links ahead of the dummy. Advance both until fast reaches 5. Slow now points to 3, so bypass 4. The dummy also handles removing the head.",
  time: "O(n) in list length — one forward scan.",
  space: "O(1) — fixed pointers.",
  python: `def remove(head, n):
    dummy = Node(0)
    dummy.next = head
    slow = fast = dummy
    for _ in range(n): fast = fast.next
    while fast.next:
        slow, fast = slow.next, fast.next
    slow.next = slow.next.next
    return dummy.next`,
  java: `Node remove(Node head, int n) {
    Node dummy = new Node(0);
    dummy.next = head;
    Node slow = dummy, fast = dummy;
    while (n-- > 0) fast = fast.next;
    while (fast.next != null) {
        slow = slow.next;
        fast = fast.next;
    }
    slow.next = slow.next.next;
    return dummy.next;
}`,
  level: 1,
  minutes: 25,
  topic: 3,
  id: 19,
  slug: "remove-nth-node-from-end-of-list",
  pattern: "Fixed pointer gap"
},
{
  name: "Remove K Digits",
  statement: "Remove exactly k digits from a nonnegative decimal string to minimize the number. Strip leading zeros and return 0 for an empty result. Assume 0 ≤ k ≤ length.",
  example: "1432219, k = 3 → 1219",
  hint: "A smaller next digit can replace a larger earlier one.",
  walk: "On seeing 3, remove 4. The next 2 removes 3. The later 1 removes the last 2. This spends the budget and leaves 1219. If removals remain on a nondecreasing sequence, trim from the end.",
  time: "O(n) — push and pop at most once per digit.",
  space: "O(n) — digit stack.",
  python: `def smallest(s, k):
    st = []
    for c in s:
        while k and st and st[-1] > c:
            st.pop()
            k -= 1
        st.append(c)
    if k: del st[-k:]
    return ''.join(st).lstrip('0') or '0'`,
  java: `String smallest(String s, int k) {
    StringBuilder st = new StringBuilder();
    for (char c : s.toCharArray()) {
        while (k>0 && st.length()>0 && st.charAt(st.length()-1)>c) {
            st.setLength(st.length()-1);
            k--;
        }
        st.append(c);
    }
    st.setLength(st.length()-k);
    int i = 0;
    while (i<st.length() && st.charAt(i)=='0') i++;
    return i==st.length() ? "0" : st.substring(i);
}`,
  level: 1,
  minutes: 25,
  topic: 4,
  id: 402,
  slug: "remove-k-digits",
  pattern: "Monotonic stack"
},
{
  name: "Largest Rectangle in Histogram",
  statement: "Find the maximum rectangle area under adjacent bars of nonnegative heights and unit width.",
  example: "[2, 1, 5, 6, 2, 3] → 10",
  hint: "A shorter bar fixes the right boundary for taller stacked bars.",
  walk: "Keep increasing heights by index. At height 2, pop 6 for area 6 and then 5 for area 5 × 2 = 10. The previous stack index marks the left boundary. A final zero flushes remaining positive bars.",
  time: "O(n) — each bar is pushed and popped once.",
  space: "O(n) — stack of indices.",
  python: `def rectangle(a):
    st, best = [], 0
    for i, h in enumerate(a+[0]):
        while st and a[st[-1]] > h:
            height = a[st.pop()]
            left = st[-1] if st else -1
            best = max(best, height*(i-left-1))
        st.append(i)
    return best`,
  java: `long rectangle(int[] a) {
    Deque<Integer> st = new ArrayDeque<>();
    long best = 0;
    for (int i=0; i<=a.length; i++) {
        int h = i==a.length ? 0 : a[i];
        while (!st.isEmpty() && a[st.peek()]>h) {
            long height = a[st.pop()];
            int left = st.isEmpty() ? -1 : st.peek();
            best = Math.max(best, height*(i-left-1));
        }
        st.push(i);
    }
    return best;
}`,
  level: 2,
  minutes: 40,
  topic: 4,
  id: 84,
  slug: "largest-rectangle-in-histogram",
  pattern: "Monotonic stack"
},
{
  name: "Rotting Oranges",
  statement: "In a nonempty grid, 0 is empty, 1 is fresh, and 2 is rotten. Every minute rot spreads to four neighbors. Return minutes to rot all oranges, or −1 if impossible. You may modify the grid.",
  example: "[[2,1,1], [1,1,0], [0,1,1]] → 4",
  hint: "Start a single queue with every rotten orange at time zero.",
  walk: "At minute 1 the two direct neighbors rot. At minute 2 the top right and center rot. The bottom middle follows at 3 and the bottom right at 4. Decrement the fresh count as soon as each orange joins the queue.",
  time: "O(rows × cols) — visit each cell a constant number of times.",
  space: "O(rows × cols) — queue of cells.",
  python: `from collections import deque

def rot(g):
    m, n = len(g), len(g[0])
    q, fresh, t = deque(), 0, 0
    for i in range(m):
        for j in range(n):
            if g[i][j] == 2: q.append((i,j,0))
            if g[i][j] == 1: fresh += 1
    while q:
        i,j,t = q.popleft()
        for x,y in [(i-1,j),(i+1,j),(i,j-1),(i,j+1)]:
            if 0 <= x < m and 0 <= y < n and g[x][y] == 1:
                g[x][y] = 2
                fresh -= 1
                q.append((x,y,t+1))
    return -1 if fresh else t`,
  java: `int rot(int[][] g) {
    int m=g.length, n=g[0].length, fresh=0, t=0;
    Queue<int[]> q = new ArrayDeque<>();
    int[] d = {1,0,-1,0,1};
    for (int i=0; i<m; i++) for (int j=0; j<n; j++) {
        if (g[i][j]==2) q.add(new int[]{i,j,0});
        if (g[i][j]==1) fresh++;
    }
    while (!q.isEmpty()) {
        int[] p=q.remove();
        t=p[2];
        for (int k=0; k<4; k++) {
            int x=p[0]+d[k], y=p[1]+d[k+1];
            if (x>=0 && x<m && y>=0 && y<n && g[x][y]==1) {
                g[x][y]=2;
                fresh--;
                q.add(new int[]{x,y,t+1});
            }
        }
    }
    return fresh>0 ? -1 : t;
}`,
  level: 1,
  minutes: 25,
  topic: 5,
  id: 994,
  slug: "rotting-oranges",
  pattern: "Multi-source BFS"
},
{
  name: "Sliding Window Maximum",
  statement: "Return the largest value in each consecutive window of length k, with 1 ≤ k ≤ n.",
  example: "[1, 3, −1, −3, 5, 3], k = 3 → [3, 3, 5, 5]",
  hint: "Keep candidate indices in decreasing order of value.",
  walk: "The first 3 removes 1 since it is larger and expires later. It leads both initial windows. When 5 arrives it replaces all smaller candidates. Remove expired indices from the front before reporting each maximum.",
  time: "O(n) — each index enters and leaves once.",
  space: "O(k) deque plus O(n − k + 1) output.",
  python: `from collections import deque

def maxima(a, k):
    q, out = deque(), []
    for i, x in enumerate(a):
        if q and q[0] <= i-k: q.popleft()
        while q and a[q[-1]] <= x: q.pop()
        q.append(i)
        if i >= k-1: out.append(a[q[0]])
    return out`,
  java: `int[] maxima(int[] a, int k) {
    Deque<Integer> q = new ArrayDeque<>();
    int[] out = new int[a.length-k+1];
    for (int i=0; i<a.length; i++) {
        if (!q.isEmpty() && q.peekFirst()<=i-k) q.removeFirst();
        while (!q.isEmpty() && a[q.peekLast()]<=a[i]) q.removeLast();
        q.addLast(i);
        if (i>=k-1) out[i-k+1] = a[q.peekFirst()];
    }
    return out;
}`,
  level: 2,
  minutes: 40,
  topic: 5,
  id: 239,
  slug: "sliding-window-maximum",
  pattern: "Monotonic deque"
},
{
  name: "Diameter of Binary Tree",
  statement: "Return the largest number of edges on any simple path in a binary tree. An empty tree has diameter 0.",
  example: "[1, 2, 3, 4, 5] → 3",
  hint: "At each node, add the heights of its two subtrees.",
  walk: "At 2, the path 4–2–5 spans two edges. At 1, subtree heights are 2 and 1, giving three edges via 4–2–1–3. Return only the longer downward height to the parent.",
  time: "O(n) — one postorder pass.",
  space: "O(h) — recursive stack.",
  python: `def diameter(root):
    best = 0
    def height(u):
        nonlocal best
        if not u: return 0
        l, r = height(u.left), height(u.right)
        best = max(best, l+r)
        return 1+max(l, r)
    height(root)
    return best`,
  java: `int diameter(Node root) {
    int[] best = {0};
    height(root, best);
    return best[0];
}
int height(Node u, int[] best) {
    if (u==null) return 0;
    int l=height(u.left,best), r=height(u.right,best);
    best[0]=Math.max(best[0],l+r);
    return 1+Math.max(l,r);
}`,
  level: 0,
  minutes: 15,
  topic: 6,
  id: 543,
  slug: "diameter-of-binary-tree",
  pattern: "Postorder DFS"
},
{
  name: "Binary Tree Maximum Path Sum",
  statement: "In a nonempty binary tree with signed values, find the largest sum along any nonempty simple path.",
  example: "[−10, 9, 20, null, null, 15, 7] → 42",
  hint: "A complete path can join two branches. Only one branch can extend upward.",
  walk: "At 20, combine both positive branches to obtain 15 + 20 + 7 = 42. Return 35 upward. At −10 the best path through the root is 34. Track a real node as the initial best so negative trees also work.",
  time: "O(n) — process each node once.",
  space: "O(h) — recursion follows tree height.",
  python: `def path_sum(root):
    best = root.val
    def gain(u):
        nonlocal best
        if not u: return 0
        l, r = max(0, gain(u.left)), max(0, gain(u.right))
        best = max(best, u.val+l+r)
        return u.val+max(l, r)
    gain(root)
    return best`,
  java: `long pathSum(Node root) {
    long[] best = {root.val};
    gain(root, best);
    return best[0];
}
long gain(Node u, long[] best) {
    if (u==null) return 0;
    long l=Math.max(0,gain(u.left,best));
    long r=Math.max(0,gain(u.right,best));
    best[0]=Math.max(best[0],u.val+l+r);
    return u.val+Math.max(l,r);
}`,
  level: 2,
  minutes: 40,
  topic: 6,
  id: 124,
  slug: "binary-tree-maximum-path-sum",
  pattern: "Postorder DFS"
},
{
  name: "Course Schedule",
  statement: "Given an adjacency list of directed edges from prerequisites to courses, can every course be finished? Convert each [course, prerequisite] pair to a prerequisite → course edge first.",
  example: "[[1], [2], [1]] → false",
  hint: "Remove courses with zero incoming edges.",
  walk: "Initially only 0 is available. Removing it leaves 1 waiting on 2 and 2 waiting on 1. The queue empties with two courses left, proving that a cycle blocks completion.",
  time: "O(V + E) — count and remove each edge once.",
  space: "O(V) — incoming counts and queue.",
  python: `from collections import deque

def finish(g):
    deg = [0]*len(g)
    for row in g:
        for v in row: deg[v] += 1
    q = deque(i for i,d in enumerate(deg) if not d)
    done = 0
    while q:
        done += 1
        for v in g[q.popleft()]:
            deg[v] -= 1
            if not deg[v]: q.append(v)
    return done == len(g)`,
  java: `boolean finish(int[][] g) {
    int[] deg = new int[g.length];
    for (int[] row : g) for (int v : row) deg[v]++;
    Queue<Integer> q = new ArrayDeque<>();
    for (int i=0; i<g.length; i++) if (deg[i]==0) q.add(i);
    int done = 0;
    while (!q.isEmpty()) {
        done++;
        for (int v : g[q.remove()]) if (--deg[v]==0) q.add(v);
    }
    return done == g.length;
}`,
  level: 1,
  minutes: 25,
  topic: 7,
  id: 207,
  slug: "course-schedule",
  pattern: "Topological sort"
},
{
  name: "Longest Increasing Path in a Matrix",
  statement: "Find the maximum number of cells in a strictly increasing path through a nonempty matrix, moving up, down, left or right.",
  example: "[[9,9,4], [6,6,8], [2,1,1]] → 4",
  hint: "Treat moves toward larger values as directed edges. Remove minima in layers.",
  walk: "Count smaller neighbors for each cell. Queue those with zero. After removing one layer, release cells whose smaller neighbors are all gone. A cell waits for its longest predecessor chain, so the path 1, 2, 6, 9 takes four layers.",
  time: "O(rows × cols) — inspect four directions per cell twice.",
  space: "O(rows × cols) — degree matrix and queue.",
  python: `from collections import deque

def longest(g):
    m, n = len(g), len(g[0])
    def near(i, j):
        for x,y in [(i-1,j),(i+1,j),(i,j-1),(i,j+1)]:
            if 0 <= x < m and 0 <= y < n:
                yield x,y
    deg = [[0]*n for _ in range(m)]
    q, steps = deque(), 0
    for i in range(m):
        for j in range(n):
            deg[i][j] = sum(g[x][y] < g[i][j] for x,y in near(i,j))
            if not deg[i][j]: q.append((i,j))
    while q:
        steps += 1
        for _ in range(len(q)):
            i,j = q.popleft()
            for x,y in near(i,j):
                if g[x][y] > g[i][j]:
                    deg[x][y] -= 1
                    if not deg[x][y]: q.append((x,y))
    return steps`,
  java: `int longest(int[][] g) {
    int m=g.length, n=g[0].length, steps=0;
    int[][] deg=new int[m][n];
    int[] d={1,0,-1,0,1};
    Queue<int[]> q = new ArrayDeque<>();
    for (int i=0; i<m; i++) for (int j=0; j<n; j++) {
        for (int k=0; k<4; k++) {
            int x=i+d[k], y=j+d[k+1];
            if (x>=0 && x<m && y>=0 && y<n && g[x][y]<g[i][j])
                deg[i][j]++;
        }
        if (deg[i][j]==0) q.add(new int[]{i,j});
    }
    while (!q.isEmpty()) {
        steps++;
        for (int size=q.size(); size>0; size--) {
            int[] p=q.remove();
            for (int k=0; k<4; k++) {
                int x=p[0]+d[k], y=p[1]+d[k+1];
                if (x>=0 && x<m && y>=0 && y<n &&
                    g[x][y]>g[p[0]][p[1]] && --deg[x][y]==0)
                    q.add(new int[]{x,y});
            }
        }
    }
    return steps;
}`,
  level: 2,
  minutes: 40,
  topic: 7,
  id: 329,
  slug: "longest-increasing-path-in-a-matrix",
  pattern: "Topological sort"
},
{
  name: "Gas Station",
  statement: "Given equal nonempty arrays of fuel available and travel cost, find any starting index to finish a circular trip with an initially empty tank, or −1.",
  example: "fuel = [1, 2, 4], cost = [2, 3, 2] → 2",
  hint: "When the tank becomes negative, discard the entire attempted starting segment.",
  walk: "The first station loses 1, so try index 1. It also loses 1. Index 2 gains 2 and covers both losses. When a prefix first fails, starting later inside it cannot help because that removes a nonnegative prefix. Total fuel must cover total cost.",
  time: "O(n) — one scan.",
  space: "O(1) — candidate and two totals.",
  python: `def circuit(fuel, cost):
    start = tank = total = 0
    for i, x in enumerate(fuel):
        tank += x-cost[i]
        total += x-cost[i]
        if tank < 0:
            start, tank = i+1, 0
    return start if total >= 0 else -1`,
  java: `int circuit(int[] fuel, int[] cost) {
    int start = 0;
    long tank = 0, total = 0;
    for (int i=0; i<fuel.length; i++) {
        tank += fuel[i]-cost[i];
        total += fuel[i]-cost[i];
        if (tank<0) { start = i+1; tank = 0; }
    }
    return total>=0 ? start : -1;
}`,
  level: 1,
  minutes: 25,
  topic: 8,
  id: 134,
  slug: "gas-station",
  pattern: "Greedy reset"
},
{
  name: "Jump Game II",
  statement: "Given a nonempty array of nonnegative maximum jump lengths, find the fewest jumps from the first to the last index. Return −1 if impossible.",
  example: "[2, 3, 1, 1, 4] → 2",
  hint: "Group reachable indices by the number of jumps required.",
  walk: "One jump reaches indices 1 and 2. While scanning both, the farthest next reach becomes 4 from index 1. At the boundary commit one more jump. If a boundary cannot expand, the target is unreachable.",
  time: "O(n) — scan each reachable index once.",
  space: "O(1) — two boundaries and a counter.",
  python: `def jumps(a):
    end = far = count = 0
    for i in range(len(a)-1):
        far = max(far, i+a[i])
        if i == end:
            if far == end: return -1
            count += 1
            end = far
    return count`,
  java: `int jumps(int[] a) {
    int count = 0;
    long end = 0, far = 0;
    for (int i=0; i<a.length-1; i++) {
        far = Math.max(far, (long)i+a[i]);
        if (i==end) {
            if (far==end) return -1;
            count++;
            end = far;
        }
    }
    return count;
}`,
  level: 1,
  minutes: 25,
  topic: 8,
  id: 45,
  slug: "jump-game-ii",
  pattern: "Greedy reach"
},
{
  name: "Longest Increasing Subsequence",
  statement: "Return the length of the longest strictly increasing subsequence. Elements may be skipped.",
  example: "[10, 9, 2, 5, 3, 7, 101, 18] → 4",
  hint: "Keep the smallest possible tail for every achievable length.",
  walk: "Replace 10 by 9 then 2. Append 5, improve it to 3, append 7 and 101, then improve 101 to 18. Replacing the first tail at least as large as x preserves future options and prevents duplicates from extending a sequence.",
  time: "O(n log n) — binary search per element.",
  space: "O(n) — at most n tails.",
  python: `from bisect import bisect_left

def lis(a):
    tails = []
    for x in a:
        i = bisect_left(tails, x)
        if i == len(tails): tails.append(x)
        else: tails[i] = x
    return len(tails)`,
  java: `int lis(int[] a) {
    int[] tails = new int[a.length];
    int size = 0;
    for (int x : a) {
        int l=0, r=size;
        while (l<r) {
            int m=l+(r-l)/2;
            if (tails[m]<x) l=m+1;
            else r=m;
        }
        tails[l]=x;
        if (l==size) size++;
    }
    return size;
}`,
  level: 1,
  minutes: 25,
  topic: 9,
  id: 300,
  slug: "longest-increasing-subsequence",
  pattern: "Lower bound"
},
{
  name: "Edit Distance",
  statement: "Find the fewest single-letter insertions, deletions or replacements to convert one lowercase word to another.",
  example: "horse → ros requires 3 edits",
  hint: "Compare prefixes. A mismatch has three possible last edits.",
  walk: "Replace h with r to get rorse, delete the second r to get rose, then delete e. Build a table of prefix distances. Matching letters inherit the diagonal. Otherwise add one to the minimum of the left, upper and diagonal cells.",
  time: "O((m + 1)(n + 1)) — constant work per prefix pair.",
  space: "O((m + 1)(n + 1)) — full distance table.",
  python: `def edits(a, b):
    m, n = len(a), len(b)
    dp = [[0]*(n+1) for _ in range(m+1)]
    for i in range(m+1): dp[i][0] = i
    for j in range(n+1): dp[0][j] = j
    for i in range(1,m+1):
        for j in range(1,n+1):
            if a[i-1] == b[j-1]:
                dp[i][j] = dp[i-1][j-1]
            else:
                dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1],
                                    dp[i-1][j-1])
    return dp[m][n]`,
  java: `int edits(String a, String b) {
    int m=a.length(), n=b.length();
    int[][] dp=new int[m+1][n+1];
    for (int i=0; i<=m; i++) dp[i][0]=i;
    for (int j=0; j<=n; j++) dp[0][j]=j;
    for (int i=1; i<=m; i++) for (int j=1; j<=n; j++) {
        if (a.charAt(i-1)==b.charAt(j-1))
            dp[i][j]=dp[i-1][j-1];
        else dp[i][j]=1+Math.min(dp[i-1][j-1],
                         Math.min(dp[i-1][j],dp[i][j-1]));
    }
    return dp[m][n];
}`,
  level: 1,
  minutes: 25,
  topic: 9,
  id: 72,
  slug: "edit-distance",
  pattern: "Prefix DP"
}
]
