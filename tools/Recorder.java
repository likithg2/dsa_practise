import javax.tools.ToolProvider;
import java.io.*;
import java.util.*;
import com.sun.jdi.*;
import com.sun.jdi.event.*;
import com.sun.jdi.request.*;

class Recorder {
    static String quote(String s) {
        return "\""+s.replace("\\","\\\\").replace("\"","\\\"").replace("\n","\\n").replace("\0","_")+"\"";
    }
    static Value field(ObjectReference ref,String name) {
        var f=ref.referenceType().fieldByName(name);
        return f==null ? null : ref.getValue(f);
    }
    static String describe(Value v, int depth) {
        if(v==null)return "null";
        if(v instanceof CharValue c)return quote(""+c.value());
        if(v instanceof PrimitiveValue)return v.toString();
        if(v instanceof StringReference s)return quote(s.value());
        if(depth>4)return quote("…");
        if(v instanceof ArrayReference a){
            StringJoiner j=new StringJoiner(",","[","]");
            for(Value x:a.getValues())j.add(describe(x,depth+1));
            return j.toString();
        }
        ObjectReference r=(ObjectReference)v;
        String name=r.referenceType().name();
        if(name.equals("Cases$Node")){
            if(field(r,"left")!=null||field(r,"right")!=null)return quote("node "+field(r,"val"));
            StringJoiner join=new StringJoiner(" → ");
            int n=0;
            while (r!=null && n++<6){
                join.add(field(r,"val").toString());
                r=(ObjectReference)field(r,"next");
            }
            return quote(join.toString()+(r==null?"":" …"));
        }
        if(name.equals("java.lang.Integer")||name.equals("java.lang.Character"))return describe(field(r,"value"),depth+1);
        if(name.equals("java.util.ArrayList") || name.equals("java.util.ArrayDeque") || name.equals("java.lang.StringBuilder")){
            boolean deque=name.endsWith("Deque"), string=name.endsWith("Builder");
            ArrayReference a=(ArrayReference)field(r,deque?"elements":string?"value":"elementData");
            int k=deque?((IntegerValue)field(r,"head")).value():0;
            int end=((IntegerValue)field(r,deque?"tail":string?"count":"size")).value();
            StringJoiner j=new StringJoiner(",","[","]");
            while(k!=end) {
                Value x=a.getValue(k);
                j.add(string?quote(""+(char)((ByteValue)x).value()):describe(x,depth+1));
                k=deque?(k+1)%a.length():k+1;
            }
            return j.toString();
        }
        return quote(name);
    }
    public static void main(String[] argv) throws Exception {
        if(ToolProvider.getSystemJavaCompiler().run(null,null,null,"-g","Cases.java")!=0)throw new Error("Compile failed");
        var launch=Bootstrap.virtualMachineManager().defaultConnector();
        var options=launch.defaultArguments();
        options.get("main").setValue("Cases");
        VirtualMachine vm=launch.launch(options);
        var manager=vm.eventRequestManager();
        var prep=manager.createClassPrepareRequest();
        prep.addClassFilter("Cases$P*");
        prep.enable();
        var file=new PrintWriter("events");
        boolean running=true;
        while(running){
            EventSet set=vm.eventQueue().remove();
            for(Event event:set){
                if(event instanceof ClassPrepareEvent cp){
                    if(cp.referenceType().name().contains("$$"))continue;
                    for(Location line:cp.referenceType().allLineLocations()){
                        if(!line.method().isConstructor())manager.createBreakpointRequest(line).enable();
                    }
                } else if(event instanceof BreakpointEvent bp){
                    var frame=bp.thread().frame(0);
                    String id=bp.location().declaringType().name().substring(7).split("[$]")[0];
                    var map=new StringJoiner(",","{","}");
                    for(var local:frame.visibleVariables())
                        map.add(quote(local.name())+":"+describe(frame.getValue(local),0));
                    if(id.equals("30"))for(String s:List.of("a","b"))map.add(quote(s)+":"+describe(field(frame.thisObject(),s),0));
                    file.println("["+id+","+bp.location().lineNumber()+","+map+"]");
                }else if(event instanceof VMDeathEvent || event instanceof VMDisconnectEvent) running=false;
            }
            if(running)set.resume();
        }
        file.close();
        vm.process().getErrorStream().transferTo(System.err);
        try(var out=new FileOutputStream("answers")){vm.process().getInputStream().transferTo(out);}
    }
}
