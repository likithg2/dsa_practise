const topics=['Sorting','Binary Search','Backtracking','Linked Lists','Stacks','Queues','Trees','Graphs','Greedy Algorithms','Dynamic Programming']
const phases=['Foundations','Core patterns','Interview challenges']
const problems=[]
function add(name,statement,example,hint,walk,time,space,python,java){
  const i=problems.length, round=Math.floor(i/20)
  const level=round===0?([5,11,15].includes(i)?1:0):round===1?1:([41,43,45,49,51,53,55,59].includes(i)?2:1)
  problems.push({name,statement,example,hint,walk,time,space,python,java,level,minutes:[15,25,40][level],topic:Math.floor(i/2)%10})
}
add("Sort an Array","Sort an array of integers in ascending order using insertion sort.","[5, 2, 4, 1] → [1, 2, 4, 5]","Keep the left side sorted. Where should the next value go?","Save 2, shift 5 right, and insert 2 to get [2, 5, 4, 1]. Insert 4 between 2 and 5. Finally shift all three larger values to insert 1 at the front. Each step grows the sorted prefix by one.","O(n²) worst case, O(n) if sorted — each insertion can shift the entire prefix.","O(1) — only a saved value and indices.",`def sort_array(a):
    for i in range(1, len(a)):
        x, j = a[i], i
        while j > 0 and a[j-1] > x:
            a[j] = a[j-1]
            j -= 1
        a[j] = x
    return a`,`int[] sortArray(int[] a) {
    for (int i = 1; i < a.length; i++) {
        int x = a[i], j = i;
        while (j > 0 && a[j-1] > x) {
            a[j] = a[j-1];
            j--;
        }
        a[j] = x;
    }
    return a;
}`)
add("Merge Two Sorted Arrays","Merge two sorted integer arrays into a single sorted array. Keep duplicates.","[1, 3, 5], [2, 3, 6] → [1, 2, 3, 3, 5, 6]","Compare the first unused elements of both arrays.","Take 1 from the left, then 2 from the right. The two 3s tie, so take the left 3 first, then the right 3. Take 5 and append the remaining 6. The smaller head is always the smallest unused value.","O(n + m) — each element moves once.","O(n + m) for the result, O(1) extra.",`def merge(a, b):
    out = []
    i = j = 0
    while i < len(a) or j < len(b):
        if j == len(b) or (i < len(a) and a[i] <= b[j]):
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    return out`,`int[] merge(int[] a, int[] b) {
    int[] out = new int[a.length + b.length];
    int i = 0, j = 0;
    for (int k = 0; k < out.length; k++) {
        if (j == b.length || (i < a.length && a[i] <= b[j]))
            out[k] = a[i++];
        else out[k] = b[j++];
    }
    return out;
}`)
add("Find a Target","Return the zero-based index of a target in a sorted array of distinct integers, or −1 if absent.","[2, 4, 7, 9, 12], target = 9 → 3","Compare the target with the middle element.","The middle value 7 is too small. Discard indices 0 through 2. The new middle is index 3, which holds 9. Stop with −1 if the range becomes empty.","O(log n) — halve the range each step.","O(1) — three indices.",`def find(a, target):
    l, r = 0, len(a)-1
    while l <= r:
        m = (l+r)//2
        if a[m] == target: return m
        if a[m] < target: l = m+1
        else: r = m-1
    return -1`,`int find(int[] a, int target) {
    int l = 0, r = a.length-1;
    while (l <= r) {
        int m = l + (r-l)/2;
        if (a[m] == target) return m;
        if (a[m] < target) l = m+1;
        else r = m-1;
    }
    return -1;
}`)
add("Search Insert Position","Find the first index with value at least the target in a sorted array. Return the length if none exists.","[1, 3, 5, 6], target = 4 → 2","Start with the length as a possible answer.","At index 2, 5 qualifies, so keep 2 as the upper boundary. At index 1, 3 is too small, so move the lower boundary to 2. Both agree on index 2.","O(log n) — each probe halves the interval.","O(1) — fixed index storage.",`def insert_pos(a, x):
    l, r = 0, len(a)
    while l < r:
        m = (l+r)//2
        if a[m] < x: l = m+1
        else: r = m
    return l`,`int insertPos(int[] a, int x) {
    int l = 0, r = a.length;
    while (l < r) {
        int m = l + (r-l)/2;
        if (a[m] < x) l = m+1;
        else r = m;
    }
    return l;
}`)
add("Generate Binary Strings","Generate all binary strings of length n in lexicographic order, for 0 ≤ n ≤ 15.","n = 2 → [00, 01, 10, 11]","Try 0 before 1 at each position.","Fill the first slot with 0 and explore both endings, yielding 00 and 01. Overwrite the first slot with 1 and repeat for 10 and 11. Copy only complete strings.","O(n · 2ⁿ) — copy each full string.","O(n) working memory plus O(n · 2ⁿ) output.",`def binary(n):
    out, path = [], ['']*n
    def visit(i):
        if i == n:
            out.append(''.join(path))
            return
        for c in '01':
            path[i] = c
            visit(i+1)
    visit(0)
    return out`,`List<String> binary(int n) {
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
        path[i] = c;
        visit(path, i+1, out);
    }
}`)
add("List All Subsets","Return every subset of a distinct integer array, including the empty set, in any order.","[1, 2] → [[], [1], [1, 2], [2]]","After choosing an index, only consider later indices.","Record the empty path. Choose 1 and record [1], then add 2 to record [1, 2]. Undo both choices and start from 2. Increasing indices prevent duplicates.","O(n · 2ⁿ) — copy up to n values per subset.","O(n) path and recursion plus O(n · 2ⁿ) output.",`def subsets(a):
    out, path = [], []
    def visit(i):
        out.append(path.copy())
        for j in range(i, len(a)):
            path.append(a[j])
            visit(j+1)
            path.pop()
    visit(0)
    return out`,`List<List<Integer>> subsets(int[] a) {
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
}`)
add("Reverse a Linked List","Reverse an acyclic singly linked list in place and return its new head.","1 → 2 → 3 becomes 3 → 2 → 1","Save the next pointer before changing it.","Start with an empty reversed list. Point 1 at null, 2 at 1 and 3 at 2. Each time, move to the saved next node. The last processed node is the new head.","O(n) — visit each node once.","O(1) — three pointers.",`def reverse(head):
    prev = None
    while head:
        nxt = head.next
        head.next = prev
        prev, head = head, nxt
    return prev`,`Node reverse(Node head) {
    Node prev = null;
    while (head != null) {
        Node next = head.next;
        head.next = prev;
        prev = head;
        head = next;
    }
    return prev;
}`)
add("Middle of a Linked List","Return the middle node of an acyclic list. For even lengths, return the second middle.","1 → 2 → 3 → 4 returns node 3","Move one pointer twice as fast as another.","Slow starts at 1. When fast reaches 3, slow reaches 2. When fast leaves the list, slow reaches 3. Two fast steps correspond to one slow step.","O(n) — one traversal.","O(1) — two pointers.",`def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow`,`Node middle(Node head) {
    Node slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}`)
add("Valid Parentheses","Check if a string containing only ()[]{} has correctly nested, matching brackets.","{[()]} → true, ([)] → false","The latest unmatched opening bracket must close first.","Push {, [ and (. The closing ) removes (, then ] removes [ and } removes {. Accept only an empty stack at the end. A mismatch fails immediately.","O(n) — inspect every character once.","O(n) — all brackets may be open.",`def valid(s):
    stack = []
    pairs = {')':'(', ']':'[', '}':'{'}
    for c in s:
        if c in pairs:
            if not stack or stack.pop() != pairs[c]:
                return False
        else:
            stack.append(c)
    return not stack`,`boolean valid(String s) {
    Deque<Character> st = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        int i = ")]}".indexOf(c);
        if (i < 0) st.push(c);
        else if (st.isEmpty() || st.pop() != "([{".charAt(i))
            return false;
    }
    return st.isEmpty();
}`)
add("Remove Adjacent Duplicates","Repeatedly delete adjacent pairs of equal letters from a lowercase string until no pair remains.","abbaca → ca","The stack top is the last surviving character.","Push a and b. The second b cancels b, exposing a. The next a cancels it. Push c and a, leaving ca. Each cancellation reveals the next possible match.","O(n) — one push or pop per letter.","O(n) — store surviving letters.",`def clean(s):
    st = []
    for c in s:
        if st and st[-1] == c: st.pop()
        else: st.append(c)
    return ''.join(st)`,`String clean(String s) {
    StringBuilder st = new StringBuilder();
    for (char c : s.toCharArray()) {
        int n = st.length();
        if (n > 0 && st.charAt(n-1) == c)
            st.setLength(n-1);
        else st.append(c);
    }
    return st.toString();
}`)
add("Rotate a Queue","Move the front item to the back k times and return the queue in order. Assume k ≥ 0.","[1, 2, 3, 4], k = 6 → [3, 4, 1, 2]","A full rotation leaves the queue unchanged.","Four moves restore the original order, so only 6 mod 4 = 2 moves matter. Move 1 and then 2 to the back. Handle the empty queue before taking a remainder.","O(n) — build the queue and make fewer than n moves.","O(n) — a queue copy.",`from collections import deque

def rotate(a, k):
    q = deque(a)
    if q:
        for _ in range(k % len(q)):
            q.append(q.popleft())
    return list(q)`,`Queue<Integer> rotate(int[] a, int k) {
    Queue<Integer> q = new ArrayDeque<>();
    for (int x : a) q.add(x);
    if (!q.isEmpty()) {
        for (int i = k % q.size(); i > 0; i--)
            q.add(q.remove());
    }
    return q;
}`)
add("First Unique Character in a Stream","For every prefix of a lowercase English string, report its first nonrepeating letter or #.","aabc → a#bb","Queue letters on their first occurrence. Remove repeated letters at the front.","The first a is unique. The second makes its count two, so discard it and emit #. Add b, then c. The front remains b for both prefixes.","O(n) — each letter enters and leaves at most once.","O(1) working space for 26 letters, O(n) output.",`from collections import deque

def unique(s):
    q, count, out = deque(), {}, []
    for c in s:
        count[c] = count.get(c, 0)+1
        if count[c] == 1: q.append(c)
        while q and count[q[0]] > 1: q.popleft()
        out.append(q[0] if q else '#')
    return ''.join(out)`,`String unique(String s) {
    Queue<Character> q = new ArrayDeque<>();
    int[] count = new int[26];
    StringBuilder out = new StringBuilder();
    for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);
        if (++count[c-'a'] == 1) q.add(c);
        while (!q.isEmpty() && count[q.peek()-'a'] > 1)
            q.remove();
        out.append(q.isEmpty() ? '#' : q.peek());
    }
    return out.toString();
}`)
add("Maximum Tree Depth","Count the nodes on the longest root-to-leaf path of a binary tree. An empty tree has depth zero.","[3, 9, 20, null, null, 15, 7] → 3","Compare the depths of the left and right subtrees.","Leaves 9, 15 and 7 each have depth 1. Node 20 adds one to reach 2. Root 3 adds one to the greater child depth and gives 3.","O(n) — each node contributes once.","O(h) — recursion follows a path of height h.",`def depth(root):
    if not root: return 0
    return 1 + max(depth(root.left), depth(root.right))`,`int depth(Node root) {
    if (root == null) return 0;
    return 1 + Math.max(depth(root.left), depth(root.right));
}`)
add("Inorder Traversal","Return the values of a binary tree in left, root, right order.","[2, 1, 3] → [1, 2, 3]","Use a helper that writes into the same list.","Visit the left subtree first to record 1. Append root 2. Visit the right subtree to record 3. The same order applies inside every subtree.","O(n) — one append per node.","O(h) recursion plus O(n) output.",`def inorder(root):
    out = []
    def visit(node):
        if node:
            visit(node.left)
            out.append(node.val)
            visit(node.right)
    visit(root)
    return out`,`List<Integer> inorder(Node root) {
    List<Integer> out = new ArrayList<>();
    visit(root, out);
    return out;
}
void visit(Node node, List<Integer> out) {
    if (node == null) return;
    visit(node.left, out);
    out.add(node.val);
    visit(node.right, out);
}`)
add("Breadth-First Traversal","Given a nonempty adjacency list, visit all vertices reachable from vertex 0 in breadth-first order. Keep neighbor order.","[[1, 2], [3], [3], []] → [0, 1, 2, 3]","Mark each vertex when you enqueue it.","Remove 0 and queue 1 and 2. Process 1 and add 3. Vertex 2 also reaches 3, but 3 is already marked. Process 3 last.","O(V + E) — visit vertices and scan incident edges.","O(V) — queue and visited flags.",`from collections import deque

def bfs(g):
    q, seen, out = deque([0]), {0}, []
    while q:
        u = q.popleft()
        out.append(u)
        for v in g[u]:
            if v not in seen:
                seen.add(v)
                q.append(v)
    return out`,`List<Integer> bfs(int[][] g) {
    Queue<Integer> q = new ArrayDeque<>();
    boolean[] seen = new boolean[g.length];
    List<Integer> out = new ArrayList<>();
    q.add(0);
    seen[0] = true;
    while (!q.isEmpty()) {
        int u = q.remove();
        out.add(u);
        for (int v : g[u]) if (!seen[v]) {
            seen[v] = true;
            q.add(v);
        }
    }
    return out;
}`)
add("Count Connected Components","Count connected groups in an undirected graph given as an adjacency list, including isolated vertices.","[[1], [0], [3], [2], []] → 3","Start a fresh traversal from every unseen vertex.","Starting from 0 marks 0 and 1. Skip 1. Starting from 2 marks 2 and 3. Vertex 4 forms its own group. Each new traversal contributes one component.","O(V + E) — each adjacency list is scanned once.","O(V) — stack and visited flags.",`def components(g):
    seen, count = set(), 0
    for start in range(len(g)):
        if start in seen: continue
        count += 1
        stack = [start]
        seen.add(start)
        while stack:
            for v in g[stack.pop()]:
                if v not in seen:
                    seen.add(v)
                    stack.append(v)
    return count`,`int components(int[][] g) {
    boolean[] seen = new boolean[g.length];
    int count = 0;
    Deque<Integer> stack = new ArrayDeque<>();
    for (int s = 0; s < g.length; s++) {
        if (seen[s]) continue;
        count++;
        stack.push(s);
        seen[s] = true;
        while (!stack.isEmpty()) {
            for (int v : g[stack.pop()]) if (!seen[v]) {
                seen[v] = true;
                stack.push(v);
            }
        }
    }
    return count;
}`)
add("Assign Cookies","Each child needs a cookie at least as large as their requirement. Maximize the number satisfied using each cookie once.","needs = [1, 2, 3], sizes = [1, 2] → 2","Use the smallest adequate cookie for the least demanding child.","Sort both arrays. Give size 1 to need 1 and size 2 to need 2. This leaves larger cookies available for larger needs. A cookie too small for the smallest unmet need cannot help anyone else.","O(n log n + m log m) — sorting dominates.","O(n + m) upper bound for sorting workspace.",`def assign(needs, sizes):
    needs.sort()
    sizes.sort()
    i = 0
    for size in sizes:
        if i < len(needs) and size >= needs[i]:
            i += 1
    return i`,`int assign(int[] needs, int[] sizes) {
    Arrays.sort(needs);
    Arrays.sort(sizes);
    int i = 0;
    for (int s : sizes)
        if (i < needs.length && s >= needs[i]) i++;
    return i;
}`)
add("Best Time to Sell Stock","Given daily prices, find the largest profit from buying once and selling on a later day. Return 0 if no gain is possible.","[7, 1, 5, 3, 6, 4] → 5","Keep the lowest price seen so far.","The best buying price drops from 7 to 1. Selling at 5 would earn 4. Selling at 6 improves the gain to 5. Every possible sell day is paired with its cheapest prior buy.","O(n) — scan once.","O(1) — track minimum and best gain.",`def profit(prices):
    low, best = float('inf'), 0
    for p in prices:
        low = min(low, p)
        best = max(best, p-low)
    return best`,`int profit(int[] prices) {
    int low = Integer.MAX_VALUE, best = 0;
    for (int p : prices) {
        low = Math.min(low, p);
        best = Math.max(best, p-low);
    }
    return best;
}`)
add("Climbing Stairs","How many ways can you climb n stairs taking 1 or 2 steps at a time? Use 0 ≤ n ≤ 40 and count the empty climb once.","n = 4 → 5","Group routes by the size of the final step.","There is one way to reach each of 0 and 1. Add the previous two counts to get 2, 3 and 5. The final move comes from one or two stairs below, so the groups never overlap.","O(n) — one update per stair.","O(1) — two rolling counts.",`def stairs(n):
    a, b = 1, 1
    for _ in range(2, n+1):
        a, b = b, a+b
    return b`,`int stairs(int n) {
    int a = 1, b = 1;
    for (int i = 2; i <= n; i++) {
        int next = a+b;
        a = b;
        b = next;
    }
    return b;
}`)
add("Minimum Cost to Climb","Start on stair 0 or 1. Pay its cost when leaving each stair and move one or two steps. Find the minimum cost to reach the top just beyond the last stair.","[10, 15, 20] → 15","It costs zero to start on either of the first two stairs.","Reaching stair 2 costs min(10, 15) = 10. The top costs min(0 + 15, 10 + 20) = 15. Starting at 1 and jumping twice the single-step distance wins.","O(n) — solve once per destination.","O(1) — keep two previous costs.",`def min_cost(cost):
    a = b = 0
    for i in range(2, len(cost)+1):
        a, b = b, min(a+cost[i-2], b+cost[i-1])
    return b`,`int minCost(int[] cost) {
    int a = 0, b = 0;
    for (int i = 2; i <= cost.length; i++) {
        int next = Math.min(a+cost[i-2], b+cost[i-1]);
        a = b;
        b = next;
    }
    return b;
}`)
add("Sort Three Colors","Sort an array containing only 0, 1 and 2 in place in one pass.","[2, 0, 2, 1, 1, 0] → [0, 0, 1, 1, 2, 2]","Maintain a zero prefix, a two suffix and an unclassified middle.","Swap the first 2 with the last 0. Inspect the new 0 before moving on. Send both 0s left and the remaining 2 right. Every iteration shrinks the unknown region by one.","O(n) — classify one item per step.","O(1) — three indices.",`def colors(a):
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
    return a`,`int[] colors(int[] a) {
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
}`)
add("Merge Overlapping Intervals","Combine closed intervals that overlap or touch, and return the sorted disjoint intervals.","[[5, 8], [1, 4], [3, 6], [10, 12]] → [[1, 8], [10, 12]]","Sort by start. Compare each interval with the last merged end.","Start with [1, 4]. The next start 3 extends it to [1, 6], then 5 extends it to [1, 8]. Start 10 is beyond 8, so it opens a new group.","O(n log n) — sort then scan.","O(n) — output and sorting.",`def merge_ranges(a):
    out = []
    for l, r in sorted(a):
        if not out or l > out[-1][1]:
            out.append([l, r])
        else:
            out[-1][1] = max(out[-1][1], r)
    return out`,`List<int[]> mergeRanges(int[][] a) {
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
}`)
add("First and Last Occurrence","Find the first and last indices of a target in a sorted array. Return [−1, −1] when absent.","[1, 2, 2, 2, 5], target = 2 → [1, 3]","Find the first index at least x and the first strictly greater than x.","The left boundary is 1. To find the right boundary, skip values equal to 2 as well. That gives 4. Subtract one to get 3. Equal boundaries mean no match.","O(log n) — two binary searches.","O(1) — fixed indices.",`def span(a, x):
    def bound(right):
        l, r = 0, len(a)
        while l < r:
            m = (l+r)//2
            if a[m] < x or (right and a[m] == x):
                l = m+1
            else: r = m
        return l
    i, j = bound(False), bound(True)
    return [i, j-1] if i < j else [-1, -1]`,`int[] span(int[] a, int x) {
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
}`)
add("Search a Rotated Array","Find the target index in a rotated ascending array of distinct values. Return −1 if absent.","[4, 5, 6, 7, 0, 1, 2], target = 0 → 4","At least one half is always sorted.","The left half from 4 to 7 is sorted and excludes 0. Search the right half [0, 1, 2]. The middle is 1, so keep the left side and find 0 at index 4.","O(log n) — discard one half per step.","O(1) — only bounds.",`def rotated(a, x):
    l, r = 0, len(a)-1
    while l <= r:
        m = (l+r)//2
        if a[m] == x: return m
        if a[l] <= a[m]:
            if a[l] <= x < a[m]: r = m-1
            else: l = m+1
        elif a[m] < x <= a[r]: l = m+1
        else: r = m-1
    return -1`,`int rotated(int[] a, int x) {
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
}`)
add("All Permutations","Generate all orderings of a distinct integer array in any order.","[1, 2] → [[1, 2], [2, 1]]","Swap each available element into the current slot, then undo the swap.","Fix 1 at the front and record [1, 2]. Restore the array and fix 2 at the front to record [2, 1]. Recursion applies the same choice to the remaining suffix.","O(n · n!) — copy n values per ordering.","O(n) stack plus O(n · n!) results.",`def permutations(a):
    out = []
    def visit(i):
        if i == len(a): out.append(a.copy())
        for j in range(i, len(a)):
            a[i], a[j] = a[j], a[i]
            visit(i+1)
            a[i], a[j] = a[j], a[i]
    visit(0)
    return out`,`List<int[]> permutations(int[] a) {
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
}`)
add("Generate Parentheses","Generate every valid string of n pairs of parentheses, for 0 ≤ n ≤ 10.","n = 2 → [(()), ()()]","Never close more pairs than you have opened.","Start with an opening bracket. Another opening forces two closings, yielding (()). Closing first leaves one fresh pair, yielding ()(). Only legal prefixes are explored.","O(n · Cₙ) — Cₙ is the nth Catalan number of valid strings.","O(n) path plus O(n · Cₙ) results.",`def generate(n):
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
    return out`,`List<String> generate(int n) {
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
}`)
add("Detect a Linked List Cycle","Determine whether following next pointers eventually revisits a node.","1 → 2 → 3 → 4 → node 2 again → true","Compare node identity, even if different nodes share a value.","Move slow once and fast twice. They visit (2, 3), (3, 2) and (4, 4). Inside a cycle the gap changes by one per step, so a meeting is inevitable. Otherwise fast reaches null.","O(n) — at most a prefix and a cycle traversal.","O(1) — two pointers.",`def cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast: return True
    return False`,`boolean cycle(Node head) {
    Node slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}`)
add("Merge Two Sorted Lists","Merge two disjoint ascending linked lists by relinking their existing nodes.","1 → 4 and 2 → 3 become 1 → 2 → 3 → 4","Keep a tail pointer behind the merged prefix.","Use a temporary dummy node. Attach 1, then 2 and 3 as each is smaller than 4. Attach the remaining list starting at 4. Return the node after the dummy.","O(n + m) — advance one list per step.","O(1) — reuse the nodes.",`def merge_lists(a, b):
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
    return dummy.next`,`Node mergeLists(Node a, Node b) {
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
}`)
add("Next Greater Element","For each value, find the first strictly larger value to its right, or −1 if none exists.","[2, 1, 3, 2] → [3, 3, −1, −1]","Stack indices that still need an answer.","Stack indices 0 and 1. When 3 arrives, it resolves both pending indices. The final 2 cannot resolve 3, so the last two entries stay −1.","O(n) — push and pop each index at most once.","O(n) — stack and answer.",`def greater(a):
    out, st = [-1]*len(a), []
    for i, x in enumerate(a):
        while st and a[st[-1]] < x:
            out[st.pop()] = x
        st.append(i)
    return out`,`int[] greater(int[] a) {
    int[] out = new int[a.length];
    Arrays.fill(out, -1);
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < a.length; i++) {
        while (!st.isEmpty() && a[st.peek()] < a[i])
            out[st.pop()] = a[i];
        st.push(i);
    }
    return out;
}`)
add("Stock Span","For each day, count consecutive days ending today with prices at most today’s price.","[100, 80, 60, 70, 60, 75] → [1, 1, 1, 2, 1, 4]","Find the nearest earlier price strictly greater than today’s.","When 70 arrives, remove 60, leaving 80 as the barrier. On the last day remove 60 and 70. The previous larger price is 80 at index 1, so the span is 5 − 1 = 4.","O(n) — each index enters and leaves once.","O(n) — decreasing stack and output.",`def stock(a):
    out, st = [], []
    for i, x in enumerate(a):
        while st and a[st[-1]] <= x: st.pop()
        out.append(i - (st[-1] if st else -1))
        st.append(i)
    return out`,`int[] stock(int[] a) {
    int[] out = new int[a.length];
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < a.length; i++) {
        while (!st.isEmpty() && a[st.peek()] <= a[i]) st.pop();
        out[i] = i - (st.isEmpty() ? -1 : st.peek());
        st.push(i);
    }
    return out;
}`)
add("Queue Using Two Stacks","Implement enqueue and dequeue using only two stacks. Assume dequeue is called only on nonempty queues.","add(4), add(7), remove(), add(8), remove() → 4, 7","Pour the input stack into the output stack only when the output stack empties.","Push 4 then 7. Transfer both to reverse their order and pop 4. Push 8 onto the input stack. Pop 7 from the still nonempty output stack to preserve arrival order.","O(1) amortized per action — each item transfers once. One removal can take O(n).","O(n) — two stacks.",`class MyQueue:
    def __init__(self):
        self.a, self.b = [], []

    def add(self, x):
        self.a.append(x)

    def remove(self):
        if not self.b:
            while self.a:
                self.b.append(self.a.pop())
        return self.b.pop()`,`class MyQueue {
    Deque<Integer> a = new ArrayDeque<>();
    Deque<Integer> b = new ArrayDeque<>();

    void add(int x) { a.push(x); }

    int remove() {
        if (b.isEmpty())
            while (!a.isEmpty()) b.push(a.pop());
        return b.pop();
    }
}`)
add("Recent Request Counts","For each increasing nonnegative timestamp t in milliseconds, count requests in the inclusive interval [t − 3000, t].","[1, 100, 3001, 3002] → [1, 2, 3, 3]","Only the oldest requests can expire.","At 3001 the threshold is 1, so all three requests count. At 3002 the threshold becomes 2. Remove timestamp 1 and keep the remaining three. Expired times never become valid again.","O(n) — enqueue and evict each time once.","O(w) queue for a peak window of w requests plus O(n) output.",`from collections import deque

def counts(times):
    q, out = deque(), []
    for t in times:
        q.append(t)
        while q[0] < t-3000: q.popleft()
        out.append(len(q))
    return out`,`int[] counts(int[] times) {
    Queue<Integer> q = new ArrayDeque<>();
    int[] out = new int[times.length];
    for (int i = 0; i < times.length; i++) {
        q.add(times[i]);
        while (q.peek() < times[i]-3000) q.remove();
        out[i] = q.size();
    }
    return out;
}`)
add("Level Order Traversal","Return binary tree values grouped by depth from left to right.","[3, 9, 20, null, null, 15, 7] → [[3], [9, 20], [15, 7]]","Freeze the queue length before starting each level.","Begin with 3. Process exactly one node and enqueue 9 and 20. Now process exactly two nodes, adding 15 and 7. Those two form the final level.","O(n) — dequeue each node once.","O(w) queue at maximum width w, plus O(n) output.",`from collections import deque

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
    return out`,`List<List<Integer>> levels(Node root) {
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
}`)
add("Validate a Binary Search Tree","Check that every node exceeds all values on its left and is below all values on its right. Reject duplicates.","[5, 1, 7, null, null, 4, 8] → false","Pass down an open interval from every ancestor.","The right subtree must exceed 5. Node 7 fits, but its left child 4 must lie between 5 and 7. It violates the lower bound inherited from the root.","O(n) — check each node once.","O(h) — recursion depth is tree height.",`def valid_bst(u, lo=float('-inf'), hi=float('inf')):
    if not u: return True
    return (lo < u.val < hi
            and valid_bst(u.left, lo, u.val)
            and valid_bst(u.right, u.val, hi))`,`boolean validBST(Node root) {
    return check(root, Long.MIN_VALUE, Long.MAX_VALUE);
}
boolean check(Node u, long lo, long hi) {
    if (u == null) return true;
    return lo < u.val && u.val < hi
        && check(u.left, lo, u.val)
        && check(u.right, u.val, hi);
}`)
add("Number of Islands","Count groups of 1s connected by edges in a nonempty rectangular binary grid. You may modify the grid.","[[1,1,0], [0,1,0], [1,0,1]] → 3","Flood each new island and mark its land as water.","Start at the upper left and erase its two connected neighbors too. The bottom corners are only diagonal to the center. Each starts a fresh flood, for three islands.","O(rows × cols) — visit each cell at most once during floods.","O(rows × cols) — the worklist can hold a large island.",`def islands(g):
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
    return count`,`int islands(int[][] g) {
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
}`)
add("Shortest Unweighted Path","Find the minimum number of edges from vertex s to vertex t in an adjacency list. Return −1 if unreachable.","[[1, 2], [3], [4], [4], []], s = 0, t = 4 → 2","A FIFO queue explores paths in order of distance.","Give 0 distance zero. Its neighbors 1 and 2 get distance one. From 1 discover 3, then from 2 discover 4 with distance two. Later routes cannot be shorter.","O(V + E) — scan each reachable edge once.","O(V) — queue and distances.",`from collections import deque

def shortest(g, s, t):
    dist = [-1]*len(g)
    dist[s] = 0
    q = deque([s])
    while q:
        u = q.popleft()
        for v in g[u]:
            if dist[v] < 0:
                dist[v] = dist[u]+1
                q.append(v)
    return dist[t]`,`int shortest(int[][] g, int s, int t) {
    int[] d = new int[g.length];
    Arrays.fill(d, -1);
    d[s] = 0;
    Queue<Integer> q = new ArrayDeque<>();
    q.add(s);
    while (!q.isEmpty()) {
        int u = q.remove();
        for (int v : g[u]) if (d[v] < 0) {
            d[v] = d[u]+1;
            q.add(v);
        }
    }
    return d[t];
}`)
add("Maximum Meetings","Select the maximum number of nonoverlapping meetings with start < end. A meeting may start when another ends.","[[1, 4], [2, 3], [3, 5], [5, 7]] → 3","Which first meeting leaves the most time available?","Sort by end. Choose [2, 3], skip [1, 4], then take [3, 5] and [5, 7]. Replacing a schedule’s first meeting with an earlier finishing one preserves every later choice.","O(n log n) — sort by finish time.","O(n) — sorting workspace.",`def meetings(a):
    end, count = float('-inf'), 0
    for l, r in sorted(a, key=lambda p: p[1]):
        if l >= end:
            count += 1
            end = r
    return count`,`int meetings(int[][] a) {
    Arrays.sort(a, Comparator.comparingInt(p -> p[1]));
    int end = Integer.MIN_VALUE, count = 0;
    for (int[] p : a) if (p[0] >= end) {
        count++;
        end = p[1];
    }
    return count;
}`)
add("Jump Game","Each nonnegative entry gives your maximum jump from that index. Can you reach the last index from index 0 of a nonempty array?","[3, 2, 1, 0, 4] → false","Track the farthest reachable position.","Index 0 reaches 3. Neither 1 nor 2 extends that boundary. Index 3 has zero jump length. Index 4 is outside the reachable prefix, so the answer is false.","O(n) — one scan.","O(1) — one frontier.",`def reachable(a):
    far = 0
    for i, x in enumerate(a):
        if i > far: return False
        far = max(far, i+x)
    return True`,`boolean reachable(int[] a) {
    long far = 0;
    for (int i = 0; i < a.length; i++) {
        if (i > far) return false;
        far = Math.max(far, (long)i+a[i]);
    }
    return true;
}`)
add("House Robber","Maximize the sum of nonadjacent values in an array of nonnegative house amounts.","[2, 7, 9, 3, 1] → 12","Either skip each house or take it and add the best sum from two houses back.","The best totals after each house are 2, 7, 11, 11 and 12. At the last house take 1 plus the best through house three. The chosen values are 2, 9 and 1.","O(n) — two choices per house.","O(1) — two previous totals.",`def rob(a):
    prev = best = 0
    for x in a:
        prev, best = best, max(best, prev+x)
    return best`,`int rob(int[] a) {
    int prev = 0, best = 0;
    for (int x : a) {
        int next = Math.max(best, prev+x);
        prev = best;
        best = next;
    }
    return best;
}`)
add("Coin Change","Find the fewest coins needed for a nonnegative amount using unlimited copies of positive denominations. Return −1 if impossible.","coins = [1, 3, 4], amount = 6 → 2","Try every possible last coin for each smaller total.","Start with zero coins for 0. The best counts for 1 through 5 are 1, 2, 1, 1 and 2. For 6, ending with 3 gives 1 + dp[3] = 2, beating the greedy choice 4 + 1 + 1.","O(amount × number of coins) — try each denomination per total.","O(amount) — one count per total.",`def change(coins, amount):
    dp = [0] + [amount+1]*amount
    for x in range(1, amount+1):
        for c in coins:
            if c <= x:
                dp[x] = min(dp[x], 1+dp[x-c])
    return dp[amount] if dp[amount] <= amount else -1`,`int change(int[] coins, int amount) {
    int[] dp = new int[amount+1];
    Arrays.fill(dp, amount+1);
    dp[0] = 0;
    for (int x = 1; x <= amount; x++)
        for (int c : coins) if (c <= x)
            dp[x] = Math.min(dp[x], 1+dp[x-c]);
    return dp[amount] <= amount ? dp[amount] : -1;
}`)
add("Largest Concatenated Number","Arrange nonnegative integers so their concatenation forms the largest possible number. Return a string. Assume nonempty input.","[3, 30, 34, 5, 9] → 9534330","Compare two strings by concatenating them in both orders.","Place 3 before 30 since 330 beats 303. Place 34 before 3 since 343 beats 334. Ordering every pair this way yields 9, 5, 34, 3, 30. Collapse an all-zero result to one zero.","O(d · n log n) — each comparison uses up to twice the maximum digit length d.","O(n · d) — converted strings and result.",`from functools import cmp_to_key

def largest(a):
    def compare(x, y):
        return (x+y < y+x) - (x+y > y+x)
    parts = sorted(map(str, a), key=cmp_to_key(compare))
    return '0' if parts[0] == '0' else ''.join(parts)`,`String largest(int[] a) {
    String[] s = new String[a.length];
    for (int i=0; i<a.length; i++) s[i] = ""+a[i];
    Arrays.sort(s, (x,y) -> (y+x).compareTo(x+y));
    return s[0].equals("0") ? "0" : String.join("", s);
}`)
add("Count Inversions","Count pairs i < j with a[i] > a[j] in less than quadratic time. You may reorder the array.","[2, 4, 1, 3, 5] → 3","When merging sorted halves, how many left elements exceed a smaller right element?","Split into [2, 4] and [1, 3, 5]. Taking 1 before 2 adds two pairs because 4 is also greater. Taking 3 before 4 adds one more. Recursion counts pairs within each half.","O(n log n) — linear merging at each level.","O(n) — temporary arrays and logarithmic recursion.",`def inversions(a):
    if len(a) < 2: return 0
    m = len(a)//2
    l, r = a[:m], a[m:]
    total = inversions(l) + inversions(r)
    i = j = 0
    for k in range(len(a)):
        if j == len(r) or (i < len(l) and l[i] <= r[j]):
            a[k] = l[i]
            i += 1
        else:
            total += len(l)-i
            a[k] = r[j]
            j += 1
    return total`,`long inversions(int[] a) {
    if (a.length < 2) return 0;
    int m = a.length/2;
    int[] l = Arrays.copyOfRange(a, 0, m);
    int[] r = Arrays.copyOfRange(a, m, a.length);
    long total = inversions(l) + inversions(r);
    int i=0, j=0;
    for (int k=0; k<a.length; k++) {
        if (j==r.length || (i<l.length && l[i]<=r[j]))
            a[k] = l[i++];
        else {
            total += l.length-i;
            a[k] = r[j++];
        }
    }
    return total;
}`)
add("Minimum Eating Speed","Eat from one pile per hour at integer speed k, finishing partial piles in a full hour. Find the smallest speed that clears all positive piles in h hours. Assume h ≥ number of piles ≥ 1.","[3, 6, 7, 11], h = 8 → 4","Total hours never increase as speed rises.","At speed 3 the piles need 1 + 2 + 3 + 4 = 10 hours. At 4 they need 1 + 2 + 2 + 3 = 8. Binary search for the first feasible speed between 1 and the largest pile.","O(n log(M + 1)) — scan n piles per probe up to maximum M.","O(1) — bounds and running sum.",`def speed(a, h):
    l, r = 1, max(a)
    while l < r:
        k = (l+r)//2
        if sum((x+k-1)//k for x in a) <= h: r = k
        else: l = k+1
    return l`,`int speed(int[] a, int h) {
    int l = 1, r = Arrays.stream(a).max().getAsInt();
    while (l < r) {
        int k = l+(r-l)/2;
        long hours = 0;
        for (int x : a) hours += 1+(x-1)/k;
        if (hours <= h) r = k;
        else l = k+1;
    }
    return l;
}`)
add("Split Array Largest Sum","Split a nonnegative array into k nonempty contiguous parts. Minimize the largest part sum, with 1 ≤ k ≤ n.","[7, 2, 5, 10, 8], k = 2 → 18","For a proposed limit, pack each part as far as it fits.","At limit 17 the greedy groups are [7, 2, 5], [10], [8]. At 18 the last two fit together. Packing the longest valid prefix minimizes group count. Extra splits are safe because entries are nonnegative.","O(n log(S + 1) + n) — scan per probe up to total S.","O(1) — running sum and count.",`def split(a, k):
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
    return l`,`long split(int[] a, int k) {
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
}`)
add("Combination Sum","Find unique combinations of distinct positive candidates summing to a target from 1 to 100. You may reuse a candidate.","[2, 3, 6, 7], target = 7 → [[2, 2, 3], [7]]","Recurse from the chosen index to allow reuse without changing order.","After two 2s the remainder is 3, completed by one 3. Backtrack to try other starting values. Choosing 7 immediately completes the second path. Never revisit earlier indices.","O(n · (D + 1) · nᴰ) loose upper bound for n candidates and depth D = ⌊target / minimum⌋.","O(D) path and recursion, excluding returned combinations.",`def combinations(a, target):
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
    return out`,`List<List<Integer>> combinations(int[] a, int target) {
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
}`)
add("N-Queens","Count ways to place n queens on an n by n board without sharing a row, column or diagonal. Use 1 ≤ n ≤ 12.","n = 4 → 2","The two diagonals through (r, c) have fixed r + c and r − c.","Place one queen per row and mark its column and diagonals. Undo the marks when a branch ends. For four rows the only valid column sequences are [1, 3, 0, 2] and [2, 0, 3, 1].","O(n · n!) upper bound — scan n columns per partial permutation.","O(n) — three marker arrays and recursion.",`def queens(n):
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
    return visit(0)`,`int queens(int n) {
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
}`)
add("Find the Cycle Entry","Return the node where a linked list cycle begins, or null when there is no cycle.","1 → 2 → 3 → 4 → node 2 again returns node 2","After the two-speed meeting, reset one pointer to the head.","The pointers meet at 4 after three slow steps, a multiple of the cycle length. Walk from 1 and 4 at equal speed. Both reach 2 after one step. The remaining distance to the entry matches the prefix length modulo the cycle length.","O(n) — one meeting phase and one prefix walk.","O(1) — two pointers.",`def entry(head):
    a = b = head
    while b and b.next:
        a, b = a.next, b.next.next
        if a is b:
            a = head
            while a is not b:
                a, b = a.next, b.next
            return a
    return None`,`Node entry(Node head) {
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
}`)
add("Remove the Nth Node from the End","Remove the nth node from the end of an acyclic linked list in one pass. Assume 1 ≤ n ≤ length.","[1, 2, 3, 4, 5], n = 2 → [1, 2, 3, 5]","Create an n-node gap starting from a dummy node.","Move fast two links ahead of the dummy. Advance both until fast reaches 5. Slow now points to 3, so bypass 4. The dummy also handles removing the head.","O(n) in list length — one forward scan.","O(1) — fixed pointers.",`def remove(head, n):
    dummy = Node(0)
    dummy.next = head
    slow = fast = dummy
    for _ in range(n): fast = fast.next
    while fast.next:
        slow, fast = slow.next, fast.next
    slow.next = slow.next.next
    return dummy.next`,`Node remove(Node head, int n) {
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
}`)
add("Remove K Digits","Remove exactly k digits from a nonnegative decimal string to minimize the number. Strip leading zeros and return 0 for an empty result. Assume 0 ≤ k ≤ length.","1432219, k = 3 → 1219","A smaller next digit can replace a larger earlier one.","On seeing 3, remove 4. The next 2 removes 3. The later 1 removes the last 2. This spends the budget and leaves 1219. If removals remain on a nondecreasing sequence, trim from the end.","O(n) — push and pop at most once per digit.","O(n) — digit stack.",`def smallest(s, k):
    st = []
    for c in s:
        while k and st and st[-1] > c:
            st.pop()
            k -= 1
        st.append(c)
    if k: del st[-k:]
    return ''.join(st).lstrip('0') or '0'`,`String smallest(String s, int k) {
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
}`)
add("Largest Rectangle in a Histogram","Find the maximum rectangle area under adjacent bars of nonnegative heights and unit width.","[2, 1, 5, 6, 2, 3] → 10","A shorter bar fixes the right boundary for taller stacked bars.","Keep increasing heights by index. At height 2, pop 6 for area 6 and then 5 for area 5 × 2 = 10. The previous stack index marks the left boundary. A final zero flushes remaining positive bars.","O(n) — each bar is pushed and popped once.","O(n) — stack of indices.",`def rectangle(a):
    st, best = [], 0
    for i, h in enumerate(a+[0]):
        while st and a[st[-1]] > h:
            height = a[st.pop()]
            left = st[-1] if st else -1
            best = max(best, height*(i-left-1))
        st.append(i)
    return best`,`long rectangle(int[] a) {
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
}`)
add("Rotting Oranges","In a nonempty grid, 0 is empty, 1 is fresh, and 2 is rotten. Every minute rot spreads to four neighbors. Return minutes to rot all oranges, or −1 if impossible. You may modify the grid.","[[2,1,1], [1,1,0], [0,1,1]] → 4","Start a single queue with every rotten orange at time zero.","At minute 1 the two direct neighbors rot. At minute 2 the top right and center rot. The bottom middle follows at 3 and the bottom right at 4. Decrement the fresh count as soon as each orange joins the queue.","O(rows × cols) — visit each cell a constant number of times.","O(rows × cols) — queue of cells.",`from collections import deque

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
    return -1 if fresh else t`,`int rot(int[][] g) {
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
}`)
add("Sliding Window Maximum","Return the largest value in each consecutive window of length k, with 1 ≤ k ≤ n.","[1, 3, −1, −3, 5, 3], k = 3 → [3, 3, 5, 5]","Keep candidate indices in decreasing order of value.","The first 3 removes 1 since it is larger and expires later. It leads both initial windows. When 5 arrives it replaces all smaller candidates. Remove expired indices from the front before reporting each maximum.","O(n) — each index enters and leaves once.","O(k) deque plus O(n − k + 1) output.",`from collections import deque

def maxima(a, k):
    q, out = deque(), []
    for i, x in enumerate(a):
        if q and q[0] <= i-k: q.popleft()
        while q and a[q[-1]] <= x: q.pop()
        q.append(i)
        if i >= k-1: out.append(a[q[0]])
    return out`,`int[] maxima(int[] a, int k) {
    Deque<Integer> q = new ArrayDeque<>();
    int[] out = new int[a.length-k+1];
    for (int i=0; i<a.length; i++) {
        if (!q.isEmpty() && q.peekFirst()<=i-k) q.removeFirst();
        while (!q.isEmpty() && a[q.peekLast()]<=a[i]) q.removeLast();
        q.addLast(i);
        if (i>=k-1) out[i-k+1] = a[q.peekFirst()];
    }
    return out;
}`)
add("Diameter of a Binary Tree","Return the largest number of edges on any simple path in a binary tree. An empty tree has diameter 0.","[1, 2, 3, 4, 5] → 3","At each node, add the heights of its two subtrees.","At 2, the path 4–2–5 spans two edges. At 1, subtree heights are 2 and 1, giving three edges via 4–2–1–3. Return only the longer downward height to the parent.","O(n) — one postorder pass.","O(h) — recursive stack.",`def diameter(root):
    best = 0
    def height(u):
        nonlocal best
        if not u: return 0
        l, r = height(u.left), height(u.right)
        best = max(best, l+r)
        return 1+max(l, r)
    height(root)
    return best`,`int diameter(Node root) {
    int[] best = {0};
    height(root, best);
    return best[0];
}
int height(Node u, int[] best) {
    if (u==null) return 0;
    int l=height(u.left,best), r=height(u.right,best);
    best[0]=Math.max(best[0],l+r);
    return 1+Math.max(l,r);
}`)
add("Maximum Path Sum","In a nonempty binary tree with signed values, find the largest sum along any nonempty simple path.","[−10, 9, 20, null, null, 15, 7] → 42","A complete path can join two branches. Only one branch can extend upward.","At 20, combine both positive branches to obtain 15 + 20 + 7 = 42. Return 35 upward. At −10 the best path through the root is 34. Track a real node as the initial best so negative trees also work.","O(n) — process each node once.","O(h) — recursion follows tree height.",`def path_sum(root):
    best = root.val
    def gain(u):
        nonlocal best
        if not u: return 0
        l, r = max(0, gain(u.left)), max(0, gain(u.right))
        best = max(best, u.val+l+r)
        return u.val+max(l, r)
    gain(root)
    return best`,`long pathSum(Node root) {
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
}`)
add("Course Schedule","Given an adjacency list of directed edges from prerequisites to courses, can every course be finished?","[[1], [2], [1]] → false","Remove courses with zero incoming edges.","Initially only 0 is available. Removing it leaves 1 waiting on 2 and 2 waiting on 1. The queue empties with two courses left, proving that a cycle blocks completion.","O(V + E) — count and remove each edge once.","O(V) — incoming counts and queue.",`from collections import deque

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
    return done == len(g)`,`boolean finish(int[][] g) {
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
}`)
add("Longest Increasing Path","Find the maximum number of cells in a strictly increasing path through a nonempty matrix, moving up, down, left or right.","[[9,9,4], [6,6,8], [2,1,1]] → 4","Treat moves toward larger values as directed edges. Remove minima in layers.","Count smaller neighbors for each cell. Queue those with zero. After removing one layer, release cells whose smaller neighbors are all gone. A cell waits for its longest predecessor chain, so the path 1, 2, 6, 9 takes four layers.","O(rows × cols) — inspect four directions per cell twice.","O(rows × cols) — degree matrix and queue.",`from collections import deque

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
    return steps`,`int longest(int[][] g) {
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
}`)
add("Gas Station Circuit","Given equal nonempty arrays of fuel available and travel cost, find any starting index to finish a circular trip with an initially empty tank, or −1.","fuel = [1, 2, 4], cost = [2, 3, 2] → 2","When the tank becomes negative, discard the entire attempted starting segment.","The first station loses 1, so try index 1. It also loses 1. Index 2 gains 2 and covers both losses. When a prefix first fails, starting later inside it cannot help because that removes a nonnegative prefix. Total fuel must cover total cost.","O(n) — one scan.","O(1) — candidate and two totals.",`def circuit(fuel, cost):
    start = tank = total = 0
    for i, x in enumerate(fuel):
        tank += x-cost[i]
        total += x-cost[i]
        if tank < 0:
            start, tank = i+1, 0
    return start if total >= 0 else -1`,`int circuit(int[] fuel, int[] cost) {
    int start = 0;
    long tank = 0, total = 0;
    for (int i=0; i<fuel.length; i++) {
        tank += fuel[i]-cost[i];
        total += fuel[i]-cost[i];
        if (tank<0) { start = i+1; tank = 0; }
    }
    return total>=0 ? start : -1;
}`)
add("Minimum Jumps","Given a nonempty array of nonnegative maximum jump lengths, find the fewest jumps from the first to the last index. Return −1 if impossible.","[2, 3, 1, 1, 4] → 2","Group reachable indices by the number of jumps required.","One jump reaches indices 1 and 2. While scanning both, the farthest next reach becomes 4 from index 1. At the boundary commit one more jump. If a boundary cannot expand, the target is unreachable.","O(n) — scan each reachable index once.","O(1) — two boundaries and a counter.",`def jumps(a):
    end = far = count = 0
    for i in range(len(a)-1):
        far = max(far, i+a[i])
        if i == end:
            if far == end: return -1
            count += 1
            end = far
    return count`,`int jumps(int[] a) {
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
}`)
add("Longest Increasing Subsequence","Return the length of the longest strictly increasing subsequence. Elements may be skipped.","[10, 9, 2, 5, 3, 7, 101, 18] → 4","Keep the smallest possible tail for every achievable length.","Replace 10 by 9 then 2. Append 5, improve it to 3, append 7 and 101, then improve 101 to 18. Replacing the first tail at least as large as x preserves future options and prevents duplicates from extending a sequence.","O(n log n) — binary search per element.","O(n) — at most n tails.",`from bisect import bisect_left

def lis(a):
    tails = []
    for x in a:
        i = bisect_left(tails, x)
        if i == len(tails): tails.append(x)
        else: tails[i] = x
    return len(tails)`,`int lis(int[] a) {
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
}`)
add("Edit Distance","Find the fewest single-letter insertions, deletions or replacements to convert one lowercase word to another.","horse → ros requires 3 edits","Compare prefixes. A mismatch has three possible last edits.","Replace h with r to get rorse, delete the second r to get rose, then delete e. Build a table of prefix distances. Matching letters inherit the diagonal. Otherwise add one to the minimum of the left, upper and diagonal cells.","O((m + 1)(n + 1)) — constant work per prefix pair.","O((m + 1)(n + 1)) — full distance table.",`def edits(a, b):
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
    return dp[m][n]`,`int edits(String a, String b) {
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
}`)
