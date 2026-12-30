const concepts={
  "Insertion sort": [
    "A small or nearly sorted list needs ordering.",
    "Grow a sorted prefix. Save the next value, shift larger neighbors right, and drop the saved value into the gap. Comparing strictly greater values preserves equal items’ order."
  ],
  "Two pointers": [
    "Two ordered sequences must become one.",
    "Point at the smallest unused item in each sequence and consume the smaller one. If writing into the first array, work backwards from the larger ends so unread input stays safe."
  ],
  "Binary search": [
    "A comparison rules out a whole sorted range.",
    "Choose the middle index. Eliminate only the part that cannot contain the answer. In a rotated array first identify which half is sorted. Check the final one-item range too."
  ],
  "Lower bound": [
    "You need the first valid position in sorted order.",
    "Keep a half-open range [left, right). When the middle qualifies, keep it as the upper boundary. Otherwise skip it. The result may equal the array length."
  ],
  "Choose and undo": [
    "The task asks for every valid choice, arrangement or count.",
    "Build one partial answer. Check a choice before taking it, recurse, then restore the state before trying a sibling. Copy the path when recording a result."
  ],
  "Pointer reversal": [
    "A linked chain must change direction in place.",
    "Split the list into a reversed prefix and an untouched suffix. Save the next node before redirecting the current link, then advance both boundaries."
  ],
  "Fast and slow pointers": [
    "The list length is unknown or a link might loop.",
    "Advance one pointer by one node and the other by two. The faster one either reaches the end or laps the slower one. Compare identities because different nodes can hold equal values."
  ],
  "Matching stack": [
    "Recent unmatched items must cancel in reverse order.",
    "Push the unmatched items. The stack top holds the only item that can match the next closing character or duplicate. Handle an empty stack before looking at its top."
  ],
  "Queue simulation": [
    "Items wait in arrival order and some return to the back.",
    "Remove from the front and append waiting items at the back. Identify a stopping condition for a complete round without progress to avoid looping forever."
  ],
  "Frequency counting": [
    "The result depends on repeats and original order.",
    "Count occurrences with a map or a fixed alphabet array. Keep candidate positions in order, then reject any whose final count exceeds one."
  ],
  "Postorder DFS": [
    "A parent needs its children’s answers first.",
    "Define what a subtree returns for an empty node. Visit both children, combine their answers, and return one result upward. A global best may combine both branches even when a parent can only extend one."
  ],
  "Inorder DFS": [
    "A binary tree needs left-to-right processing.",
    "Visit the left subtree, process the current node once, then visit the right. In a binary search tree this visits values in sorted order."
  ],
  "Breadth-first search": [
    "You need levels, reachability or a shortest path with equal edge costs.",
    "Enqueue the start and mark it seen immediately. Repeatedly dequeue the oldest vertex, then enqueue its unseen neighbors. This visits closer vertices before farther ones."
  ],
  "Connected components": [
    "The task counts disconnected groups or islands.",
    "Scan every potential starting point. Each unseen member starts one new group. Mark its entire reachable region with a stack or queue before resuming the scan."
  ],
  "Greedy matching": [
    "Each resource can satisfy at most one requirement.",
    "Sort both sides. Serve the smallest remaining need with the smallest adequate resource. This reserves larger resources for later needs and safely discards unusable items."
  ],
  "Running minimum": [
    "A later value must be paired with an earlier minimum.",
    "Scan once, retaining the lowest value seen. Evaluate the current gain against that minimum and keep the best gain so far. Check an entirely declining input."
  ],
  "Rolling DP": [
    "Each answer depends only on a few previous states.",
    "Write the recurrence in words. Set the base cases, compute the new value before overwriting older values, then roll the pair forward. Check inputs of length zero and one."
  ],
  "Three-way partition": [
    "Values fall into three categories.",
    "Maintain a low prefix, a middle region, an unknown interval and a high suffix. A swap from the far end brings in an unknown value. Inspect it before advancing."
  ],
  "Interval merging": [
    "Ranges may overlap or touch.",
    "Sort by the left endpoint. Compare each start with the previous merged end. Extend that end using the larger endpoint or begin a new interval if separated."
  ],
  "Monotonic stack": [
    "Each item needs a nearest larger or smaller neighbor.",
    "Keep unresolved indices ordered by value. Pop indices when the current item resolves them. Decide whether equal values count. Each index can leave only once."
  ],
  "Two stacks": [
    "A first-in-first-out queue must be built from last-in-first-out stacks.",
    "Push incoming items onto one stack. Only when the output stack is empty, transfer the input stack into it. Reversing the order exposes the oldest item first."
  ],
  "Sliding window": [
    "You need information about a moving contiguous range.",
    "Add the newest item, then remove items from the front until the window is valid again. For an inclusive time limit, keep events exactly on the boundary."
  ],
  "Bounds propagation": [
    "Each descendant must obey every ancestor’s restriction.",
    "Pass an allowed range down the tree. A left turn tightens the upper limit and a right turn tightens the lower one. A strict binary search tree rejects equality."
  ],
  "Earliest finish": [
    "You want the most disjoint intervals or fewest removals.",
    "Choose the interval ending earliest, then skip conflicts. Replacing the first compatible interval with an earlier finish never blocks a later choice."
  ],
  "Greedy reach": [
    "Many possible jumps cover a continuous range.",
    "Track the farthest index reachable so far. An index beyond it cannot be reached. To count jumps, commit a new jump only after scanning the current layer."
  ],
  "Unbounded knapsack": [
    "You may reuse a choice as often as needed.",
    "Let dp[x] be the best result for total x. Start with dp[0], mark impossible totals, and process increasing x. A smaller solved total can already contain the same item."
  ],
  "Custom ordering": [
    "The natural numeric order fails for a combined result.",
    "Compare the result of placing x before y against y before x. Prefer the larger concatenation. Equal results can appear in either order."
  ],
  "Merge and count": [
    "An item needs counts of smaller values later in the array.",
    "Split by original position and sort both halves recursively. During the merge, each right item taken early contributes to later left items. Keep original indices to update the correct counts."
  ],
  "Binary search on answer": [
    "A limit works and every larger limit works too.",
    "Write a yes-or-no feasibility check. Find a range containing the first feasible answer. Test its midpoint, keeping feasible values on the right and rejecting an infeasible prefix."
  ],
  "Fixed pointer gap": [
    "You need a position measured from the end of a list.",
    "Create a fixed gap of n nodes between two pointers. Move them together until the leader reaches the last node. A dummy first node lets you remove the head safely."
  ],
  "Multi-source BFS": [
    "Several sources start spreading at the same instant.",
    "Seed a FIFO queue with every starting cell at distance zero. Claim each neighbor when enqueuing it. Its first arrival comes from a closest source."
  ],
  "Monotonic deque": [
    "A fixed-size window needs a maximum after every move.",
    "Keep indices in decreasing order of value. Expire old indices at the front. Discard weaker candidates from the back because the new item lasts longer. The front is the maximum."
  ],
  "Topological sort": [
    "Progress depends on satisfying prerequisites.",
    "Count incoming edges. Enqueue all zero-count vertices. Remove each processed vertex’s outgoing edges and queue newly ready vertices. Leftover vertices reveal a cycle."
  ],
  "Greedy reset": [
    "A failed running balance rules out an entire group of starts.",
    "Maintain a total and a candidate balance. On the first negative balance, discard the attempted segment and restart after it. Finally check that the global total can fund the whole route."
  ],
  "Prefix DP": [
    "A transformation compares two growing prefixes.",
    "Define a table indexed by prefix lengths. Fill the empty-prefix row and column first. Compare the last characters and combine the left, upper and diagonal answers."
  ]
}
const basics=[
['Start here · Data and algorithms','A data structure organizes values. An algorithm is a sequence of steps that transforms an input into an answer. First work out one tiny example by hand. Then state what stays true after each step, write the code and test an edge case.','To find 7 in [2, 4, 7], a scan checks each slot. Binary search checks 4, discards the left half and checks 7. The second method needs sorted data.',2],
['Big O · Time and space','Let n be the input size. Count how the work grows when n doubles. O(1) stays fixed, O(log n) usually adds one halving step, O(n) doubles and O(n²) roughly quadruples. Extra memory includes temporary arrays and recursive calls.','For n = 8, one scan uses 8 visits. Comparing every ordered pair uses 64 visits. In-place operations can use constant extra space even while the input grows.',0],
['Arrays, strings and sorting','Arrays keep values in numbered slots starting at index 0. Read an index in O(1). Inserting near the front can require shifting O(n) items. Strings are immutable in Java and Python, so accumulate edits in a builder or list.','In [4, 1, 3], a[1] is 1. To insert 1 before 4, save 1, shift 4 right and write 1 into slot 0.',0],
['Searching sorted data','A linear scan works on unsorted data. A binary search requires ordered data or a condition that switches once. Pick inclusive or exclusive bounds and keep them consistent.','In [1, 4, 6, 9], the first value at least 5 is at index 2. A target above 9 has insertion index 4.',3],
['Recursion and backtracking','A recursive call solves a smaller version of a task. A base case ends the calls. Backtracking adds a choice, explores its consequences and removes it before exploring another choice.','The choices for 1 and 2 are take or skip. Two choices twice give four subsets. Store a copy so undoing a choice does not erase a previous answer.',5],
['Linked lists','Each node stores a value and a link to the next node. The head is the entry point. Following links to the kth node takes O(k). Once you know the previous node, bypassing its successor takes O(1).','For 1 → 2 → 3, setting the first node’s next link to node 3 removes 2 from the chain.',6],
['Stacks and queues','A stack removes the newest entry first (LIFO). A queue removes the oldest first (FIFO). A deque supports both ends. Match nested brackets with a stack and visit graph levels with a queue.','Insert A then B. A stack gives B first. A queue gives A first. Always check for an empty container before removing an item.',30],
['Hashing and membership','A set answers whether a key exists. A map connects keys to values, such as letters to counts. A good hash distribution gives expected O(1) lookup. A hash map does not promise sorted keys.','In aabc, counting gives a=2, b=1 and c=1. A second scan in original order finds b first.',11],
['Trees and graphs','A rooted tree organizes nodes into parents and children. Graphs can include cycles and disconnected groups. DFS follows a branch deeply. BFS finishes a distance layer first. Mark graph vertices to avoid revisiting cycles.','Edges 0–1, 0–2, 1–3 give BFS order 0, 1, 2, 3. A left-first DFS can give 0, 1, 3, 2.',14],
['Greedy choices','A greedy algorithm commits to one local choice. Justify why that choice preserves an optimal solution. Try swapping it with the first choice in an optimal answer.','An earlier finishing meeting leaves at least as much time for later meetings. By contrast, taking the largest coin first fails for [1,3,4] and amount 6.',36],
['Dynamic programming','When subproblems repeat, record their answers. Define the state, write base cases and identify which smaller answers each state needs. Memoization caches recursive calls. Tabulation fills a table in dependency order.','For stairs, ways(4) = ways(3) + ways(2) = 3 + 2. The two terms represent a final step of size 1 or 2.',18]]
const collections=[
['ArrayList','A growable indexed list. Access is O(1). Appending is amortized O(1). Removing from the middle shifts later entries.','List<Integer> a = new ArrayList<>();|a.add(6);|a.add(9);|int x = a.get(0);|a.remove(Integer.valueOf(6));','x is 6. The list now contains [9]. Passing 6 directly to remove would mean index 6.',5],
['HashMap','Store a value for each key. Use getOrDefault to count without a separate first-occurrence branch. Expected O(1) get and put.','Map<Character, Integer> freq = new HashMap<>();|for (char c : "aab".toCharArray()) {|    freq.put(c, freq.getOrDefault(c, 0) + 1);|}|int count = freq.get(\'a\');','count is 2. Each put replaces the old count for that letter.',11],
['HashSet','Remember distinct keys or visited vertices. Expected O(1) for add, contains and remove.','Set<Integer> seen = new HashSet<>();|boolean first = seen.add(7);|boolean again = seen.add(7);','first is true and again is false. Use add’s return value to queue a vertex only once.',14],
['ArrayDeque as a stack','Push, peek and pop at the front. Push and pop take amortized O(1). Check isEmpty before pop.','Deque<Integer> st = new ArrayDeque<>();|st.push(4);|st.push(8);|int top = st.peek();|int removed = st.pop();','Both values are 8. The stack now holds 4.',8],
['ArrayDeque as a queue','Use offer at the back and poll at the front for FIFO order. Both take amortized O(1). Poll returns null on an empty queue.','Queue<Integer> q = new ArrayDeque<>();|q.offer(4);|q.offer(8);|Integer first = q.poll();|Integer next = q.peek();','first is 4 and next is 8. Use a Deque with offerLast and pollFirst when you also need access to both ends.',32],
['LinkedList','Use as a list or deque when frequently linking and unlinking at the ends. Endpoint operations are O(1). Indexed access walks links.','LinkedList<Integer> a = new LinkedList<>();|a.addLast(2);|a.addFirst(1);|a.addLast(3);|int front = a.removeFirst();','front is 1 and the remaining chain is 2 → 3. LeetCode node questions typically provide their own node class.',27],
['PriorityQueue','A heap returns the smallest item by default. Peek takes O(1), offer and poll take O(log n). A reverse comparator gives a max-heap.','Queue<Integer> heap = new PriorityQueue<>();|heap.offer(7);|heap.offer(2);|heap.offer(4);|int smallest = heap.poll();','smallest is 2 and the next head is 4. Iterating over the heap does not give sorted order. Compare this with a deque for window maxima.',51],
['TreeMap and TreeSet','Use sorted keys for floor, ceiling and range lookups. Core insert, remove and search operations take O(log n).','TreeSet<Integer> s = new TreeSet<>();|s.addAll(List.of(3, 6, 9));|Integer low = s.floor(5);|Integer high = s.ceiling(5);|TreeMap<Integer, String> m = new TreeMap<>();|m.put(6, "six");','low is 3 and high is 6. A TreeMap also associates a value with each sorted key.',3],
['Collections and Comparator','Collections provides algorithms for lists. Comparator defines the ordering. Use Arrays.sort for arrays.','List<Integer> a = new ArrayList<>(List.of(4, 1, 3));|Collections.sort(a);|int i = Collections.binarySearch(a, 3);|a.sort(Comparator.reverseOrder());','The ascending list gives index 1. After the reverse sort the list is [4, 3, 1]. Search with the same ordering used by the sort.',40]]
let learnTab=0
function practiceLink(i){
 const p=problems[i]
 return `<button class="practiceLink" data-act="solve" data-i="${i}">${icon('code',17)}<span>#${p.id} · ${p.name}</span>${state.done[i]?icon('check',17):''}</button>`
}
function lessonBlock(name,body){
 return `<details class="learnBlock"><summary>${name}${icon('down')}</summary><div>${body}</div></details>`
}
function learn(){
 let items=''
 if(learnTab===0)items=basics.map(([title,desc,eg,i])=>lessonBlock(title,`<p>${desc}</p><p class="example">${eg}</p>${practiceLink(i)}`)).join('')
 if(learnTab===1)items=Object.entries(concepts).map(([pattern,[cue,idea]])=>{
  let ids=problems.map((p,i)=>p.pattern===pattern?i:-1).filter(i=>i>=0)
  return lessonBlock(pattern,`<b>Look for this clue</b><p>${cue}</p><b>How to solve it</b><p>${idea}</p><button class="secondary" data-act="demo" data-i="${ids[0]}">Visualize pattern</button><div class="links">${ids.map(practiceLink).join('')}</div>`) 
 }).join('')
 if(learnTab===2)items='<p>Start with <code>import java.util.*;</code> and put these snippets inside a method. Use wrapper types like Integer in generic collections. Each link opens a related exercise.</p>'+collections.map(([title,desc,code,eg,i])=>lessonBlock(title,`<p>${desc}</p><pre><code>${escapeHtml(code.split('|').join('\n'))}</code></pre><p>${eg}</p>${practiceLink(i)}`)).join('')
 return `<h1>Learn</h1><p>Learn the basics, recognize a pattern and watch a solution run.</p><div class="filters">${['DSA basics','Patterns','Java Collections'].map((name,i)=>`<button class="${learnTab===i?'chosen':''}" data-act="learnTab" data-i="${i}">${name}</button>`).join('')}</div><section class="learnList">${items}</section>`
}
