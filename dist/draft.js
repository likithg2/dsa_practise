// A small, bounded interpreter. Drafts never run as scripts or leave the browser.
const sampleDraft={
 java:'int[] a = {4, 1, 3};\nint total = 0;\nfor (int i = 0; i < a.length; i++) {\n    total += a[i];\n}\nSystem.out.println(total);',
 python:'a = [4, 1, 3]\ntotal = 0\nfor i in range(len(a)):\n    total += a[i]\nprint(total)'
}
function draftTrace(code,lang) {
 const java=lang==='java',vars=Object.create(null),frames=[],out=[]
 let line=1
 function error(message='Unsupported syntax. Use one simple statement per line.'){throw new Error('Line '+line+' · '+message)}
 if(code.length>6000)error('Please use a shorter snippet.')
 function record(n){
  line=n
  if(frames.length>=600||Object.keys(vars).length>30||JSON.stringify(vars).length>2000)error('Visualization limit reached. Try smaller input or check the loop.')
  frames.push([line,JSON.parse(JSON.stringify(vars))])
 }
 function read(k){if(!Object.hasOwn(vars,k))error('Define '+k+' first.');return vars[k]}
 function index(a,i){if(!Array.isArray(a)||!Number.isInteger(i)||i<0||i>=a.length)error('Index outside the array.');return a[i]}
 function calc(s){
  const tokens=s.match(/[A-Za-z_]\w*|\d+|<=|>=|!=|==|\/\/|\S/g)||[]
  if(tokens.length>130)error('Use a shorter expression.')
  let pos=0
  const eat=t=>{if(tokens[pos]===t){pos++;return true}return false}
  function expr(min=0){
   let n
   if(eat('(')){n=expr();if(!eat(')'))error()}
   else if(eat('-'))n=-expr(4)
   else if(eat('len')){if(!eat('('))error();const a=read(tokens[pos++]);if(!Array.isArray(a)||!eat(')'))error();n=a.length}
   else {
    const key=tokens[pos++]
    if(!key)error()
    n=/^\d+$/.test(key)?Number(key):read(key)
    if(eat('[')){n=index(n,expr());if(!eat(']'))error()}
    if(eat('.')){if(!eat('length')||!Array.isArray(n))error();n=n.length}
   }
   if(typeof n!=='number')error('Use integer expressions.')
   while(pos<tokens.length){
    const op=tokens[pos],rank=({'<':1,'>':1,'==':1,'!=':1,'<=':1,'>=':1,'+':2,'-':2,'*':3,'/':3,'//':3,'%':3})[op]
    if(typeof rank!=='number'||rank<min)break
    pos++
    const r=expr(rank+1)
    if((op==='/'||op==='//'||op==='%')&&!r)error('Division by zero.')
    if(op==='/'&&!java)error('Use // for integer division.')
    n=({'+':n+r,'-':n-r,'*':n*r,'/':Math.trunc(n/r),'//':Math.floor(n/r),'%':java?n%r:((n%r)+r)%r,'<':+(n<r),'>':+(n>r),'==':+(n===r),'!=':+(n!==r),'<=':+(n<=r),'>=':+(n>=r)})[op]
   }
   if(!Number.isSafeInteger(n)||java&&(n>2147483647||n< -2147483648))error('Integer out of range.')
   return n
  }
  const r=expr()
  if(pos!==tokens.length)error()
  return r
 }
 function assign(s){
  s=s.replace(/^int(?:\[\])?\s+/,'').replace(/^(\w+)\+\+$/,'$1 += 1').replace(/^(\w+)--$/,'$1 -= 1')
  const print=s.match(/^(?:print|System\.out\.println)\((.*)\)$/)
  if(print){out.push(calc(print[1]));return}
  const m=s.match(/^([A-Za-z_]\w*)(?:\[(.+?)\])?\s*([+\-*]?=)\s*(.+)$/)
  if(!m)error()
  const [,k,sub,op,rhs]=m
  if(!sub&&op==='='&&/^(?:new int\[\]\s*)?[\[{].*[\]}]$/.test(rhs)){
   const body=rhs.replace(/^new int\[\]\s*/,'').slice(1,-1)
   vars[k]=body.trim()?body.split(',').map(calc):[]
   return
  }
  let dest=vars,idx=k
  if(sub){dest=read(k);idx=calc(sub);index(dest,idx)}
  if(op!=='='&&typeof dest[idx]!=='number')error('Initialize the integer first.')
  dest[idx]=calc(op==='='?rhs:String(dest[idx])+op[0]+'('+rhs+')')
 }
 const root=[],stack=[{block:root,indent:-1}]
 code.split('\n').forEach((raw,j)=>{
  line=j+1
  let s=raw.split(java?'//':'#')[0].trim().replace(/;$/,'')
  if(!s)return
  const indent=raw.search(/\S/)
  if(java&&s==='}'){if(stack.length===1)error();stack.pop();return}
  if(!java)while(indent<=stack.at(-1).indent)stack.pop()
  const item={line,s,block:[]}
  stack.at(-1).block.push(item)
  if(java?s.endsWith('{'):s.endsWith(':'))stack.push({block:item.block,indent})
  if(stack.length>15)error('Too many nested loops.')
 })
 if(java&&stack.length>1)error('Missing closing brace.')
 function run(block){
  for(const item of block){
   let s=item.s
   record(item.line)
   if(!item.block.length){assign(s);continue}
   s=s.slice(0,-1).trim()
   const control=s.match(/^(if|while)\s*(.+)$/)
   if(control){
    while(calc(control[2])){
     run(item.block)
     if(control[1]==='if')break
     record(item.line)
    }
   }else if(java){
    const parts=s.match(/^for\s*\((.+);(.+);(.+)\)$/)
    if(!parts)error()
    assign(parts[1].trim())
    while(calc(parts[2])){run(item.block);record(item.line);assign(parts[3].trim())}
   }else{
    const parts=s.match(/^for\s+(\w+)\s+in\s+range\((.+)\)$/)
    if(!parts)error()
    const bounds=parts[2].split(',').map(calc)
    if(bounds.length>2)error()
    for(let i=bounds.length===2?bounds[0]:0;i<bounds.at(-1);i++){vars[parts[1]]=i;run(item.block);record(item.line)}
   }
  }
 }
 run(root)
 if(!frames.length)error('Write a snippet or try the example.')
 frames.push([line,JSON.parse(JSON.stringify(vars))])
 return {code,frames,result:out.length?out:'See final variables'}
}
function showDraft(){
 const code=$('textarea').value
 const lang=state.lang
 if(code.trim()===problems[selected][lang].trim()){visualize(selected,lang);return}
 try{const data=draftTrace(code,lang);visualize(selected,lang,data)}
 catch(err){openDialog('Draft visualizer','<p>'+escapeHtml(err.message)+'</p>'+draftHelp())}
}
function draftHelp(){
 return '<p>Use standalone integer statements, zero-based arrays, arithmetic, comparisons, if, while, print and '+(state.lang==='java'?'braced for loops.':'range loops with one or two arguments.')+' Write one statement per line, without a class or function wrapper. This teaching tool supports up to 600 steps. Use LeetCode to run full submissions.</p><pre>'+escapeHtml(sampleDraft[state.lang])+'</pre><button data-act="sample" class="secondary">Try this example</button>'
}
