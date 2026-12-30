"""Run all worked examples and record debugger snapshots. Requires Node, JDK 21 and Python 3."""
import json,inspect,re,sys,subprocess,tempfile,pathlib,collections
root=pathlib.Path(__file__).resolve().parents[1]
code=(root/'dist/problems.js').read_text()
bank=json.loads(subprocess.check_output(['node','-e',code+';console.log(JSON.stringify(problems))']))
args=[
[[5,2,4,1]],[[1,3,5,0,0,0],3,[2,3,6],3],[[2,4,7,9,12],9],[[1,3,5,6],4],[2],[[1,2]],['L123'],['L1234'],['{[()]}'],['abbaca'],
[[1,0,1],[0,0,1]],['aabc'],['T0'],['T1'],[4,[[0,1],[0,2],[1,3]],0,3],[[[1,1,0],[1,1,0],[0,0,1]]],[[1,2,3],[1,2]],[[7,1,5,3,6,4]],[4],[[10,15,20]],
[[2,0,2,1,1,0]],[[[5,8],[1,4],[3,6],[10,12]]],[[1,2,2,2,5],2],[[4,5,6,7,0,1,2],0],[[1,2]],[2],['C'],['L14','L23'],[[2,1,3,2]],[[100,80,60,70,60,75]],
[],[[1,100,3001,3002]],['T0'],['T2'],[[[1,1,0],[0,1,0],[1,0,1]]],[[[0,1],[1,0]]],[[[1,4],[2,3],[3,5],[5,7]]],[[3,2,1,0,4]],[[2,7,9,3,1]],[[1,3,4],6],
[[3,30,34,5,9]],[[5,2,6,1]],[[3,6,7,11],8],[[7,2,5,10,8],2],[[2,3,6,7],7],[4],['C'],['L12345',2],['1432219',3],[[2,1,5,6,2,3]],
[[[2,1,1],[1,1,0],[0,1,1]]],[[1,3,-1,-3,5,3],3],['T3'],['T4'],[[[1],[2],[1]]],[[[9,9,4],[6,6,8],[2,1,1]]],[[1,2,4],[2,3,2]],[[2,3,1,1,4]],[[10,9,2,5,3,7,101,18]],['horse','ros']]
trees=[[3,9,20,None,None,15,7],[2,1,3],[5,1,7,None,None,4,8],[1,2,3,4,5],[-10,9,20,None,None,15,7]]
class Node:
    def __init__(self,val):
        self.val=val
        self.left=self.right=self.next=None
def node(x):
    if type(x)!=str:return x
    if x.startswith('T'):
        a=[Node(i) if i!=None else None for i in trees[int(x[1])]]
        for j in range(1,len(a)):setattr(a[(j-1)//2],'right' if j%2==0 else 'left',a[j])
        return a[0]
    if x.startswith('L') or x=='C':
        a=list(map(lambda i:Node(int(i)),'1234' if x=='C' else x[1:]))
        for u,v in zip(a,a[1:]):u.next=v
        if x=='C':a[-1].next=a[1]
        return a[0]
    return x
def fmt(x):
    if isinstance(x,Node):
        if x.left or x.right:return 'node '+str(x.val)
        path=[]
        while x and len(path)<6:
            path.append(str(x.val))
            x=x.next
        return ' → '.join(path)+(' …' if x else '')
    if isinstance(x,dict):return str(x)
    if isinstance(x,(list,tuple,set,collections.deque)):return [fmt(y) for y in x]
    if hasattr(x,'a') and hasattr(x,'b'):return [x.a.copy(),x.b.copy()]
    if isinstance(x,(int,bool,str)) or x==None:return x
    return str(x)
def trace(f,event,arg):
    if f.f_code.co_filename=='lesson' and event=='line':
        vals={k:fmt(v) for k,v in f.f_locals.items() if not callable(v) and not k.startswith('.') and not inspect.ismodule(v)}
        steps.append([f.f_lineno,vals])
    return trace
def java_arg(x):
    if isinstance(x,list):return 'new int[]'+('[]' if type(x[0])==list else '')+str(x).replace('[','{').replace(']','}')
    if isinstance(x,str) and x[0]=='T':return 'tree('+str(trees[int(x[1])])[1:-1].replace('None','null')+')'
    if isinstance(x,str) and (x.startswith('L') or x=='C'):return 'chain("'+x+'")'
    return json.dumps(x)
work=tempfile.TemporaryDirectory()
folder=pathlib.Path(work.name)
java="""import java.util.*;
class Cases {
static class Node {
    int val;
    Node next,left,right;
    Node(int x) { val=x; }
}
static Node chain(String x) {
    Node head=new Node(0), tail=head;
    for (char c:(x.equals("C")?"1234":x.substring(1)).toCharArray()) {
        tail.next=new Node(c-'0'); tail=tail.next;
    }
    if(x.equals("C")) tail.next=head.next.next;
    return head.next;
}
static Node tree(Integer... a) {
    Node[] t=new Node[a.length];
    for (int i=0;i<a.length;i++) if(a[i]!=null) {
        t[i]=new Node(a[i]);
        if(i>0) { if(i%2==1)t[(i-1)/2].left=t[i];else t[(i-1)/2].right=t[i]; }
    }
    return t[0];
}
static String show(Object x) {
    if(x instanceof Node v){
        String s=""; int n=0;
        while(v!=null && n++<6){s+=(s.isEmpty()?"":" → ")+v.val;v=v.next;}
        return s+(v==null?"":" …");
    }
    if(x instanceof Collection<?> c) return show(c.toArray());
    if(x instanceof Object[] a) return Arrays.toString(Arrays.stream(a).map(Cases::show).toArray());
    if(x instanceof int[] a) return Arrays.toString(a);
    return ""+x;
}
"""
frames=[]
calls=[]
offsets=[]
for i,p in enumerate(bank):
    ja=p['java']
    jaArgs=', '.join(map(java_arg,args[i]))
    java+='static class P'+str(i)+' {\n'
    offsets.append([java.count('\n'),ja.count('\n')+1])
    java+=ja+'\n}\n'
    obj=f'new P{i}()'
    call=obj+'.'+ja.split('(')[0].split()[-1]+'('+jaArgs+')'
    if i==1:calls.append('int[] a=new int[]{1,3,5,0,0,0}; new P1().merge(a,3,new int[]{2,3,6},3);');call='a'
    if i==30:calls.append('P30.MyQueue q=new P30().new MyQueue(); q.push(4);q.push(7);int first=q.pop();q.push(8);');call='new int[]{first,q.pop()}'
    calls.append('System.out.println(show('+call+'));')
    ns={'Node':Node}
    exec(compile(p['python'],'lesson','exec'),ns)
    pyArgs=list(map(node,args[i]))
    steps=[]
    sys.settrace(trace)
    if i==30:
        q=ns['MyQueue']()
        q.push(4);q.push(7);first=q.pop();q.push(8);answer=[first,q.pop()]
    else:
        answer=ns[re.search('^def (\\w+)',p['python'],re.M)[1]](*pyArgs)
        if i==1:answer=pyArgs[0]
    sys.settrace(None)
    frames.append({'python':steps,'java':[],'result':fmt(answer)})
java+='public static void main(String[] args) {\n'+'\n'.join(calls)+'\n}}'
(folder/'Cases.java').write_text(java)
subprocess.run(['java','--add-modules','jdk.jdi',str(root/'tools/Recorder.java')],cwd=folder,check=True)
for l in (folder/'events').read_text().splitlines():
    i,ln,values=json.loads(l)
    n,size=offsets[i]
    if n<ln<=n+size:frames[i]['java'].append([ln-n,values])
def plain(s):return str(s).replace("'",'').replace(' ','').lower()
answers=(folder/'answers').read_text().splitlines()
assert len(answers)==len(bank)==60
for i,f in enumerate(frames):
    assert f['java'] and f['python'],i
    assert plain(answers[i])==plain(f['result']),(i,answers[i],f['result'])
    print(i,answers[i],len(f['java']),len(f['python']))
(root/'dist/steps.js').write_text('const recordings=[\n'+',\n'.join(json.dumps(f,ensure_ascii=False,separators=(',',':')) for f in frames)+'\n]\n')

