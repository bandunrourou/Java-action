window.JAVA_BOOKS = [
  { id: 'basic', name: '第1-2章 语言基础', short: '基础', desc: '第一个程序、类型转换、运算符', color: '#39ff8b' },
  { id: 'flow', name: '第3章 流程控制', short: '流程', desc: 'Scanner、分支、循环、break', color: '#5ad1ff' },
  { id: 'oop', name: '第4-5章 类与继承', short: '对象', desc: '方法、构造、this、super、多态', color: '#ffcf5a' },
  { id: 'api', name: '第6-7章 接口与常用类', short: 'API', desc: '抽象、接口、内部类、String', color: '#ff8a8a' },
  { id: 'collection', name: '第8章 集合与泛型', short: '集合', desc: 'ArrayList、Set、Map、泛型', color: '#c59bff' },
  { id: 'exception', name: '第9章 异常处理', short: '异常', desc: 'try/catch/finally、自定义异常', color: '#7dffcf' },
  { id: 'concurrent', name: '第10章 多线程', short: '线程', desc: 'Thread、Runnable、同步与调度', color: '#ff9d5c' },
  { id: 'io', name: '第11章 File与IO', short: 'IO', desc: 'File、字节流、字符流、数据流', color: '#8fd3ff' },
  { id: 'gui', name: '第12章 图形界面', short: 'GUI', desc: 'JFrame、布局、事件、对话框', color: '#ffa8d2' }
];

window.JAVA_QUESTIONS = [
 {
  "id": "b01",
  "book": "basic",
  "type": "output",
  "source": "例1-1",
  "prompt": "下面程序输出什么？",
  "code": "public class HelloJava {\n  public static void main(String[] args){\n    System.out.println(\"Hello Java!\");\n  }\n}",
  "options": [
   "Hello Java!",
   "HelloJava",
   "编译错误",
   "没有任何输出"
  ],
  "answer": 0,
  "explain": "例1-1：println 输出字符串并换行，结果是 Hello Java!。"
 },
 {
  "id": "b02",
  "book": "basic",
  "type": "output",
  "source": "例2-1",
  "prompt": "num2 的输出是什么？",
  "code": "int num1 = 100;\ndouble num2 = num1;\nSystem.out.println(\"num2 = \" + num2);",
  "options": [
   "num2 = 100",
   "num2 = 100.0",
   "num2 = 100.00",
   "编译错误"
  ],
  "answer": 1,
  "explain": "例2-1：int 赋给 double 发生自动类型转换，100 变成 100.0。"
 },
 {
  "id": "b03",
  "book": "basic",
  "type": "output",
  "source": "例2-2",
  "prompt": "强制类型转换后 num2 的值是？",
  "code": "double num1 = 3.14159;\nint num2 = (int)num1;\nSystem.out.println(num2);",
  "options": [
   "3.14159",
   "3",
   "4",
   "编译错误"
  ],
  "answer": 1,
  "explain": "例2-2：(int) 直接截断小数部分，得到 3。"
 },
 {
  "id": "b04",
  "book": "basic",
  "type": "output",
  "source": "例2-4",
  "prompt": "变量 i2 的值是多少？",
  "code": "int x = 10;\nint i1 = x++;\nint i2 = ++x;",
  "options": [
   "10",
   "11",
   "12",
   "13"
  ],
  "answer": 2,
  "explain": "例2-4：x++ 先取 10 再变 11；++x 先变 12 再取，所以 i2 = 12。"
 },
 {
  "id": "b05",
  "book": "basic",
  "type": "fill",
  "source": "例2-13",
  "prompt": "补全三元运算符，取两者中较大的值。",
  "code": "int b1 = 2, b2 = 4;\nint b = b1 > b2 ? b1 : ___;\nSystem.out.println(b);",
  "options": [
   "b1",
   "b2",
   "0",
   "1"
  ],
  "answer": 1,
  "explain": "例2-13：条件 b1 > b2 为假，取冒号后的 b2，输出 4。"
 },
 {
  "id": "b06",
  "book": "basic",
  "type": "output",
  "source": "例2-11",
  "prompt": "表达式 x << 2 的结果是多少？",
  "code": "int x = 10;\nSystem.out.println(x << 2);",
  "options": [
   "20",
   "40",
   "5",
   "0"
  ],
  "answer": 1,
  "explain": "例2-11：左移 2 位相当于乘以 4，10 << 2 = 40。"
 },
 {
  "id": "b07",
  "book": "basic",
  "type": "output",
  "source": "例2-14",
  "prompt": "表达式 result 的值是多少？",
  "code": "int result = 10 + 2 * 6 / (4 - 2) % 3;\nSystem.out.println(result);",
  "options": [
   "10",
   "12",
   "16",
   "0"
  ],
  "answer": 0,
  "explain": "例2-14：先括号 4-2=2，再 2*6/2=6，6%3=0，最后 10+0=10。"
 },
 {
  "id": "b08",
  "book": "basic",
  "type": "choice",
  "source": "例2-1",
  "prompt": "把 int 变量赋给 double 变量属于哪种转换？",
  "code": "int num1 = 100;\ndouble num2 = num1;",
  "options": [
   "自动类型转换",
   "强制类型转换",
   "对象类型转换",
   "编译错误"
  ],
  "answer": 0,
  "explain": "例2-1：取值范围小的类型赋给取值范围大的类型，自动提升。"
 },
 {
  "id": "f01",
  "book": "flow",
  "type": "fill",
  "source": "例3-1",
  "prompt": "补全读取一行字符串的方法。",
  "code": "Scanner scanner = new Scanner(System.in);\nString name = scanner.___();",
  "options": [
   "nextLine",
   "nextInt",
   "next",
   "nextDouble"
  ],
  "answer": 0,
  "explain": "例3-1：nextLine() 读取一行输入，nextInt() 读取整数。"
 },
 {
  "id": "f02",
  "book": "flow",
  "type": "output",
  "source": "例3-2",
  "prompt": "这段代码的输出是？",
  "code": "int x = 3, y = 5;\nSystem.out.println(\"x=\" + x + \", y=\" + y);",
  "options": [
   "x=3, y=5",
   "x=3 y=5",
   "x + y = 8",
   "编译错误"
  ],
  "answer": 0,
  "explain": "例3-2：println 输出拼接后的字符串：x=3, y=5。"
 },
 {
  "id": "f03",
  "book": "flow",
  "type": "fill",
  "source": "例3-4",
  "prompt": "补全格式化输出中保留两位小数的格式符。",
  "code": "System.out.printf(\"成绩：___\", score);",
  "options": [
   "%d",
   "%s",
   "%.2f",
   "%f"
  ],
  "answer": 2,
  "explain": "例3-4：%.2f 表示输出浮点数并保留两位小数。"
 },
 {
  "id": "f04",
  "book": "flow",
  "type": "output",
  "source": "例3-6",
  "prompt": "score 为 85 时输出什么？",
  "code": "int score = 85;\nif (score >= 60) {\n  System.out.println(\"及格了！\");\n}",
  "options": [
   "及格了！",
   "不及格",
   "没有任何输出",
   "编译错误"
  ],
  "answer": 0,
  "explain": "例3-6：85 >= 60 条件成立，输出“及格了！”。"
 },
 {
  "id": "f05",
  "book": "flow",
  "type": "output",
  "source": "例3-10",
  "prompt": "dayOfWeek 为 5 时输出什么？",
  "code": "int dayOfWeek = 5;\nswitch (dayOfWeek) {\n  case 5: dayName = \"Friday\"; break;\n  default: dayName = \"Invalid day\";\n}\nSystem.out.println(\"The day is \" + dayName);",
  "options": [
   "The day is Friday",
   "The day is 5",
   "The day is Invalid day",
   "编译错误"
  ],
  "answer": 0,
  "explain": "例3-10：匹配 case 5，得到 Friday 后 break 跳出。"
 },
 {
  "id": "f06",
  "book": "flow",
  "type": "output",
  "source": "例3-11",
  "prompt": "循环最后一次输出是？",
  "code": "for (int i = 1; i <= 5; i++) {\n  System.out.println(\"Iteration \" + i);\n}",
  "options": [
   "Iteration 1",
   "Iteration 4",
   "Iteration 5",
   "Iteration 6"
  ],
  "answer": 2,
  "explain": "例3-11：i 从 1 到 5，最后一次是 Iteration 5。"
 },
 {
  "id": "f07",
  "book": "flow",
  "type": "output",
  "source": "例3-13",
  "prompt": "1 到 10 的和是多少？",
  "code": "int sum = 0;\nfor (int num = 1; num <= 10; num++) {\n  sum += num;\n}\nSystem.out.println(sum);",
  "options": [
   "45",
   "50",
   "55",
   "65"
  ],
  "answer": 2,
  "explain": "例3-13：1+2+…+10 = 55。"
 },
 {
  "id": "f08",
  "book": "flow",
  "type": "output",
  "source": "例3-19",
  "prompt": "这段循环输出什么？",
  "code": "for (int i = 1; i <= 10; i++) {\n  if (i == 5) break;\n  System.out.print(i + \" \");\n}",
  "options": [
   "1 2 3 4 ",
   "1 2 3 4 5 ",
   "5 6 7 8 9 10 ",
   "没有任何输出"
  ],
  "answer": 0,
  "explain": "例3-19：i 等于 5 时 break 跳出循环，只输出 1 到 4。"
 },
 {
  "id": "o01",
  "book": "oop",
  "type": "choice",
  "source": "例4-2",
  "prompt": "方法重载的正确条件是？",
  "code": "void show(int a) {}\nvoid show(String s) {}",
  "options": [
   "方法名相同，参数列表不同",
   "方法名不同，参数相同",
   "返回值不同即可",
   "必须在不同类中"
  ],
  "answer": 0,
  "explain": "例4-2：重载要求同一类中方法名相同、参数列表不同。"
 },
 {
  "id": "o02",
  "book": "oop",
  "type": "fill",
  "source": "例4-8",
  "prompt": "补全构造方法声明。",
  "code": "class Circle {\n  public ___ Circle(double r) {\n    this.r = r;\n  }\n}",
  "options": [
   "new",
   "void",
   "Circle",
   "init"
  ],
  "answer": 2,
  "explain": "例4-8：构造方法名必须与类名相同，且没有返回值类型。"
 },
 {
  "id": "o03",
  "book": "oop",
  "type": "choice",
  "source": "例4-15",
  "prompt": "static 修饰的成员变量具有什么特点？",
  "code": "static int count;",
  "options": [
   "每个对象各有一份",
   "所有对象共享一份",
   "只能被方法访问",
   "不能再被修改"
  ],
  "answer": 1,
  "explain": "例4-15：静态成员属于类，被该类的所有对象共享。"
 },
 {
  "id": "o04",
  "book": "oop",
  "type": "fill",
  "source": "例5-1",
  "prompt": "补全 Dog 类继承 Animal 类。",
  "code": "class Dog ___ Animal {\n}",
  "options": [
   "implements",
   "extends",
   "super",
   "inherit"
  ],
  "answer": 1,
  "explain": "例5-1：类继承类使用 extends。"
 },
 {
  "id": "o05",
  "book": "oop",
  "type": "output",
  "source": "例5-2",
  "prompt": "创建子类对象时的输出顺序是？",
  "code": "class A { A() { System.out.print(\"A\"); } }\nclass B extends A { B() { System.out.print(\"B\"); } }\nnew B();",
  "options": [
   "AB",
   "BA",
   "A",
   "B"
  ],
  "answer": 0,
  "explain": "例5-2：子类构造会先隐式调用父类构造，所以先 A 后 B。"
 },
 {
  "id": "o06",
  "book": "oop",
  "type": "fill",
  "source": "例5-5",
  "prompt": "在子类中调用父类的成员方法，使用哪个关键字？",
  "code": "void eat() {\n  ___.eat();\n}",
  "options": [
   "this",
   "super",
   "parent",
   "base"
  ],
  "answer": 1,
  "explain": "例5-5：super 表示父类对象，可调用被覆盖的父类方法。"
 },
 {
  "id": "o07",
  "book": "oop",
  "type": "choice",
  "source": "例5-8",
  "prompt": "子类重新定义父类方法称为？",
  "code": "@Override\nvoid speak() { }",
  "options": [
   "方法重载",
   "方法重写",
   "方法隐藏",
   "方法引用"
  ],
  "answer": 1,
  "explain": "例5-8：子类提供与父类签名相同的方法实现，称为重写（Override）。"
 },
 {
  "id": "o08",
  "book": "oop",
  "type": "choice",
  "source": "例5-9",
  "prompt": "下面哪一句是向上转型？",
  "code": "Animal a = new Dog();",
  "options": [
   "Animal a = new Dog();",
   "Dog d = new Animal();",
   "Dog d = (Dog)a;",
   "Object o = new Object();"
  ],
  "answer": 0,
  "explain": "例5-9：父类引用指向子类对象是向上转型，自动完成。"
 },
 {
  "id": "a01",
  "book": "api",
  "type": "fill",
  "source": "例6-1",
  "prompt": "补全抽象方法声明。",
  "code": "abstract class Shape {\n  public ___ double area();\n}",
  "options": [
   "abstract",
   "static",
   "final",
   "default"
  ],
  "answer": 0,
  "explain": "例6-1：抽象方法用 abstract 修饰，没有方法体。"
 },
 {
  "id": "a02",
  "book": "api",
  "type": "fill",
  "source": "例6-5",
  "prompt": "接口中带默认实现的方法使用哪个关键字？",
  "code": "interface I {\n  ___ void hello() { System.out.println(\"hi\"); }\n}",
  "options": [
   "default",
   "static",
   "abstract",
   "final"
  ],
  "answer": 0,
  "explain": "例6-5：Java 8 允许接口使用 default 方法提供默认实现。"
 },
 {
  "id": "a03",
  "book": "api",
  "type": "fill",
  "source": "例6-4",
  "prompt": "补全类实现接口的声明。",
  "code": "class Circle ___ Shape {\n}",
  "options": [
   "extends",
   "implements",
   "import",
   "with"
  ],
  "answer": 1,
  "explain": "例6-4：类实现接口用 implements。"
 },
 {
  "id": "a04",
  "book": "api",
  "type": "choice",
  "source": "例6-16",
  "prompt": "Lambda 表达式适用于哪种接口？",
  "code": "(x) -> x * x",
  "options": [
   "函数式接口",
   "标记接口",
   "所有接口",
   "抽象类"
  ],
  "answer": 0,
  "explain": "例6-16：只有一个抽象方法的函数式接口才能使用 Lambda。"
 },
 {
  "id": "a05",
  "book": "api",
  "type": "output",
  "source": "例7-1",
  "prompt": "数组第一个输出的元素是？",
  "code": "int[] array = {1, 2, 3, 4, 5};\nfor (int i = 0; i < array.length; i++) {\n  System.out.println(array[i]);\n}",
  "options": [
   "0",
   "1",
   "5",
   "编译错误"
  ],
  "answer": 1,
  "explain": "例7-1：数组下标从 0 开始，第一个元素是 1。"
 },
 {
  "id": "a06",
  "book": "api",
  "type": "output",
  "source": "例7-2",
  "prompt": "第二行输出的第一个数字是？",
  "code": "int[][] matrix = {{1,2,3}, {4,5,6}};\nfor (int i = 0; i < matrix.length; i++) {\n  for (int j = 0; j < matrix[i].length; j++) {\n    System.out.print(matrix[i][j] + \" \");\n  }\n  System.out.println();\n}",
  "options": [
   "1",
   "3",
   "4",
   "6"
  ],
  "answer": 2,
  "explain": "例7-2：二维数组第二行是 {4,5,6}，先输出 4。"
 },
 {
  "id": "a07",
  "book": "api",
  "type": "output",
  "source": "例7-5",
  "prompt": "重写 toString 后输出什么？",
  "code": "public String toString() {\n  return \"Person{name='\" + name + \"', age=\" + age + \"}\";\n}\nPersonString p = new PersonString(\"Mandy\", 20);\nSystem.out.println(p.toString());",
  "options": [
   "Person{name=Mandy, age=20}",
   "Person{name='Mandy', age=20}",
   "编译错误",
   "Mandy20"
  ],
  "answer": 1,
  "explain": "例7-5：按重写后的方法返回 Person{name='Mandy', age=20}。"
 },
 {
  "id": "a08",
  "book": "api",
  "type": "output",
  "source": "例7-10",
  "prompt": "执行 insert(5, \",\") 后字符串是？",
  "code": "StringBuffer sb = new StringBuffer(\"Hello World\");\nsb.insert(5, \",\");\nSystem.out.println(sb.toString());",
  "options": [
   "Hello World",
   "Hello, World",
   "Hell,o World",
   "编译错误"
  ],
  "answer": 1,
  "explain": "例7-10：在下标 5 处插入逗号，得到 Hello, World。"
 },
 {
  "id": "c01",
  "book": "collection",
  "type": "output",
  "source": "例8-1",
  "prompt": "indexOf(\"2nd\") 返回什么？",
  "code": "ArrayList alst = new ArrayList();\nalst.add(\"1st\");\nalst.add(\"2nd\");\nalst.add(\"2nd\");\nSystem.out.println(alst.indexOf(\"2nd\"));",
  "options": [
   "0",
   "1",
   "2",
   "-1"
  ],
  "answer": 1,
  "explain": "例8-1：ArrayList 允许重复元素，indexOf 返回第一次出现的下标 1。"
 },
 {
  "id": "c02",
  "book": "collection",
  "type": "choice",
  "source": "例8-5",
  "prompt": "HashSet 判断两个 Student 是否重复主要依赖？",
  "code": "class Student {\n  @Override public boolean equals(Object o) { ... }\n}",
  "options": [
   "只依赖 equals",
   "只依赖 hashCode",
   "equals 和 hashCode",
   "对象地址"
  ],
  "answer": 2,
  "explain": "例8-5：HashSet 用 hashCode 定位、equals 判等，两者都要正确重写。"
 },
 {
  "id": "c03",
  "book": "collection",
  "type": "output",
  "source": "例8-6",
  "prompt": "TreeSet 输出的第一个元素是？",
  "code": "Set tree = new TreeSet();\ndouble[] datas = {223, -99.36, 82.8f, 0, 3e7};\nfor (double d : datas) tree.add(d);\nSystem.out.println(tree);",
  "options": [
   "223.0",
   "-99.36",
   "0.0",
   "3.0E7"
  ],
  "answer": 1,
  "explain": "例8-6：TreeSet 按自然顺序排序，最小的是 -99.36。"
 },
 {
  "id": "c04",
  "book": "collection",
  "type": "output",
  "source": "例8-10",
  "prompt": "containsKey(\"two\") 的结果？",
  "code": "Map map1 = new HashMap();\nmap1.put(\"one\", 1);\nmap1.put(\"two\", 2);\nmap1.put(\"three\", 3);\nSystem.out.println(map1.containsKey(\"two\"));",
  "options": [
   "true",
   "false",
   "2",
   "编译错误"
  ],
  "answer": 0,
  "explain": "例8-10：HashMap 中存在键 \"two\"，containsKey 返回 true。"
 },
 {
  "id": "c05",
  "book": "collection",
  "type": "fill",
  "source": "例8-11",
  "prompt": "补全：获取 Map 中键的集合。",
  "code": "for (String key : map.___()) {\n  System.out.println(key);\n}",
  "options": [
   "keySet",
   "values",
   "entrySet",
   "keys"
  ],
  "answer": 0,
  "explain": "例8-11：keySet() 返回所有键的 Set 视图。"
 },
 {
  "id": "c06",
  "book": "collection",
  "type": "fill",
  "source": "例8-13",
  "prompt": "补全泛型类声明。",
  "code": "class OneClass<___> {\n  public void display(E[] value) { ... }\n}",
  "options": [
   "E",
   "T",
   "Object",
   "?"
  ],
  "answer": 0,
  "explain": "例8-13：类声明 OneClass<E>，E 是类型参数，方法中使用 E。"
 },
 {
  "id": "c07",
  "book": "collection",
  "type": "output",
  "source": "例8-16",
  "prompt": "reverse 之后列表的第一个元素是？",
  "code": "List<Integer> list = new ArrayList<>();\nlist.add(12); list.add(6); list.add(-3); list.add(0); list.add(0x12);\nCollections.reverse(list);\nSystem.out.println(list);",
  "options": [
   "12",
   "18",
   "-3",
   "0"
  ],
  "answer": 1,
  "explain": "例8-16：原列表 [12,6,-3,0,18]，翻转后第一个是 18（0x12）。"
 },
 {
  "id": "c08",
  "book": "collection",
  "type": "choice",
  "source": "例8-18",
  "prompt": "Arrays.sort(arrays) 的作用？",
  "code": "int arrays[] = {23, 14, 36, 26, -23};\nArrays.sort(arrays);",
  "options": [
   "升序排序",
   "降序排序",
   "反转数组",
   "复制数组"
  ],
  "answer": 0,
  "explain": "例8-18：Arrays.sort 对数组按自然顺序升序排序。"
 },
 {
  "id": "e01",
  "book": "exception",
  "type": "output",
  "source": "第9章 finally示例",
  "prompt": "这段代码最终输出什么？",
  "code": "try {\n  System.out.println(method1(-1));\n  System.out.println(\"end\");\n} catch (Exception e) {\n  System.out.println(\"Wrong\");\n} finally {\n  System.out.println(\"Finally\");\n}",
  "options": [
   "WrongFinally",
   "WrongendFinally",
   "Finally",
   "endFinally"
  ],
  "answer": 0,
  "explain": "method1(-1) 抛异常，catch 输出 Wrong，finally 总会执行输出 Finally；end 不会执行。"
 },
 {
  "id": "e02",
  "book": "exception",
  "type": "fill",
  "source": "第9章 try-catch示例",
  "prompt": "补全捕获异常的关键字。",
  "code": "try {\n  readFile();\n} ___ (IOException e) {\n  e.printStackTrace();\n}",
  "options": [
   "catch",
   "finally",
   "throw",
   "throws"
  ],
  "answer": 0,
  "explain": "catch 块用于捕获并处理 try 中抛出的异常。"
 },
 {
  "id": "e03",
  "book": "exception",
  "type": "fill",
  "source": "第9章 自定义异常",
  "prompt": "自定义异常类通常继承哪个父类？",
  "code": "class AnswerWrongException ___ Exception {\n}",
  "options": [
   "extends",
   "implements",
   "super",
   "with"
  ],
  "answer": 0,
  "explain": "自定义异常通过 extends Exception（或 RuntimeException）定义。"
 },
 {
  "id": "e04",
  "book": "exception",
  "type": "choice",
  "source": "第9章 获得异常信息",
  "prompt": "打印异常堆栈信息的方法是？",
  "code": "e.printStackTrace();",
  "options": [
   "printStackTrace",
   "printMessage",
   "showError",
   "toString"
  ],
  "answer": 0,
  "explain": "printStackTrace() 输出异常类型、消息和调用栈。"
 },
 {
  "id": "e05",
  "book": "exception",
  "type": "fill",
  "source": "第9章 自定义异常",
  "prompt": "补全方法签名上声明抛出异常的关键字。",
  "code": "void test(int x) ___ AnswerWrongException { }",
  "options": [
   "throw",
   "throws",
   "catch",
   "finally"
  ],
  "answer": 1,
  "explain": "throws 用在方法声明上；throw 用于在代码中抛出一个异常对象。"
 },
 {
  "id": "e06",
  "book": "exception",
  "type": "choice",
  "source": "第9章 finally子句",
  "prompt": "关于 finally 说法正确的是？",
  "code": "try { ... } finally { ... }",
  "options": [
   "只有异常时执行",
   "只有正常时执行",
   "通常无论是否异常都执行",
   "必须与 catch 同时使用"
  ],
  "answer": 2,
  "explain": "finally 用于释放资源，除非 System.exit 等极端情况都会执行。"
 },
 {
  "id": "t01",
  "book": "concurrent",
  "type": "fill",
  "source": "例10-1",
  "prompt": "补全 MyTask 实现 Runnable。",
  "code": "class MyTask ___ Runnable {\n  public void run() { }\n}",
  "options": [
   "implements",
   "extends",
   "inherit",
   "with"
  ],
  "answer": 0,
  "explain": "例10-1：实现 Runnable 接口并重写 run() 方法。"
 },
 {
  "id": "t02",
  "book": "concurrent",
  "type": "choice",
  "source": "例10-1",
  "prompt": "要真正启动新线程，应调用哪个方法？",
  "code": "Thread thread = new Thread(mytask);\nthread.___();",
  "options": [
   "start",
   "run",
   "begin",
   "execute"
  ],
  "answer": 0,
  "explain": "例10-1：start() 会创建新线程并自动调用 run()；直接 run() 只是普通调用。"
 },
 {
  "id": "t03",
  "book": "concurrent",
  "type": "fill",
  "source": "例10-3",
  "prompt": "补全为线程设置名称的方法。",
  "code": "thread1.___(\"线程a1\");",
  "options": [
   "setName",
   "setTitle",
   "name",
   "setLabel"
  ],
  "answer": 0,
  "explain": "例10-3：Thread 的 setName() 用于设置线程名称，getName() 读取。"
 },
 {
  "id": "t04",
  "book": "concurrent",
  "type": "fill",
  "source": "例10-6",
  "prompt": "补全等待 t1 执行结束的方法。",
  "code": "t1.start();\nt1.___();",
  "options": [
   "join",
   "wait",
   "sleep",
   "yield"
  ],
  "answer": 0,
  "explain": "例10-6：join() 让当前线程等待 t1 结束后再继续执行。"
 },
 {
  "id": "t05",
  "book": "concurrent",
  "type": "choice",
  "source": "例10-7",
  "prompt": "Thread.yield() 的作用是？",
  "code": "if (i % 4 == 0) Thread.yield();",
  "options": [
   "让出当前 CPU 执行机会",
   "终止线程",
   "休眠固定时间",
   "等待其他线程 join"
  ],
  "answer": 0,
  "explain": "例10-7：yield() 提示调度器当前线程愿意让出 CPU，但不保证立即切换。"
 },
 {
  "id": "t06",
  "book": "concurrent",
  "type": "choice",
  "source": "例10-9",
  "prompt": "多个线程同时订票且未同步，最可能出现什么问题？",
  "code": "private static int number = 100;\nif (n <= number) { ... number = number - n; }",
  "options": [
   "超卖（剩余票数为负）",
   "编译错误",
   "线程自动串行",
   "数据自动加锁"
  ],
  "answer": 0,
  "explain": "例10-9：共享数据未加同步，多个线程同时判断和修改会导致超卖。"
 },
 {
  "id": "i01",
  "book": "io",
  "type": "output",
  "source": "例11-1",
  "prompt": "file.getName() 返回什么？",
  "code": "File file = new File(\"d:/Java2024/myfile.txt\");\nSystem.out.println(file.getName());",
  "options": [
   "d:/Java2024/myfile.txt",
   "myfile.txt",
   "d:/Java2024",
   "Java2024"
  ],
  "answer": 1,
  "explain": "例11-1：getName() 只返回最后一级文件名 myfile.txt。"
 },
 {
  "id": "i02",
  "book": "io",
  "type": "fill",
  "source": "例11-2",
  "prompt": "补全创建目录的方法。",
  "code": "File file = new File(\"d:/java2024/dir\");\nfile.___();",
  "options": [
   "mkdir",
   "create",
   "make",
   "newDir"
  ],
  "answer": 0,
  "explain": "例11-2：mkdir() 创建单层目录，mkdirs() 可创建多级目录。"
 },
 {
  "id": "i03",
  "book": "io",
  "type": "choice",
  "source": "例11-3",
  "prompt": "递归列目录时，判断子项是否为目录的方法是？",
  "code": "if (childs[i].___()) tree(childs[i], level + 1);",
  "options": [
   "isDirectory",
   "isFile",
   "exists",
   "canRead"
  ],
  "answer": 0,
  "explain": "例11-3：isDirectory() 判断 File 对象是否为目录，再递归。"
 },
 {
  "id": "i04",
  "book": "io",
  "type": "fill",
  "source": "例11-4",
  "prompt": "补全向文件写入字节的方法。",
  "code": "OutputStream fos = new FileOutputStream(\"file1.txt\");\nfos.___(bytes);",
  "options": [
   "write",
   "read",
   "print",
   "append"
  ],
  "answer": 0,
  "explain": "例11-4：OutputStream 用 write(byte[]) 写入字节数组。"
 },
 {
  "id": "i05",
  "book": "io",
  "type": "output",
  "source": "例11-8",
  "prompt": "readInt() 读出的值是多少？",
  "code": "DataOutputStream dos = new DataOutputStream(fos);\ndos.writeInt(100931);\ndos.close();\nDataInputStream dis = new DataInputStream(fis);\nSystem.out.println(dis.readInt());",
  "options": [
   "100931",
   "0",
   "编译错误",
   "乱码"
  ],
  "answer": 0,
  "explain": "例11-8：DataOutputStream/DataInputStream 成对读写基本类型，值不变。"
 },
 {
  "id": "i06",
  "book": "io",
  "type": "choice",
  "source": "例11-14",
  "prompt": "FileWriter 构造函数的第二个参数 true 表示？",
  "code": "new FileWriter(\"d:/java2024/log.log\", true)",
  "options": [
   "追加写入",
   "覆盖写入",
   "只读打开",
   "创建目录"
  ],
  "answer": 0,
  "explain": "例11-14：append 参数为 true 时在文件末尾追加，不会清空原内容。"
 },
 {
  "id": "g01",
  "book": "gui",
  "type": "fill",
  "source": "例12-1",
  "prompt": "补全关闭窗口时的退出行为。",
  "code": "f.setDefaultCloseOperation(JFrame.___);",
  "options": [
   "EXIT_ON_CLOSE",
   "HIDE_ON_CLOSE",
   "DISPOSE_ON_CLOSE",
   "DO_NOTHING"
  ],
  "answer": 0,
  "explain": "例12-1：EXIT_ON_CLOSE 表示关闭窗口时退出应用程序。"
 },
 {
  "id": "g02",
  "book": "gui",
  "type": "choice",
  "source": "例12-2",
  "prompt": "给 JFrame 设置背景色的正确做法是？",
  "code": "this.getContentPane().setBackground(Color.yellow);",
  "options": [
   "直接调用 setBackground",
   "通过 getContentPane() 设置",
   "调用 setColor",
   "使用 repaint"
  ],
  "answer": 1,
  "explain": "例12-2：JFrame 的直接背景设置无效，需先取得内容面板。"
 },
 {
  "id": "g03",
  "book": "gui",
  "type": "fill",
  "source": "例12-3",
  "prompt": "补全：让文本区支持滚动。",
  "code": "JTextArea jta = new JTextArea(12, 28);\nJScrollPane jsp = new ___ (jta);",
  "options": [
   "JScrollPane",
   "JPanel",
   "JScrollBar",
   "JFrame"
  ],
  "answer": 0,
  "explain": "例12-3：用 JScrollPane 包裹 JTextArea，再添加到窗体。"
 },
 {
  "id": "g04",
  "book": "gui",
  "type": "fill",
  "source": "例12-7",
  "prompt": "补全流布局居中对齐。",
  "code": "FlowLayout f = new FlowLayout(FlowLayout.___, 10, 10);",
  "options": [
   "CENTER",
   "LEFT",
   "RIGHT",
   "LEADING"
  ],
  "answer": 0,
  "explain": "例12-7：FlowLayout.CENTER 表示组件居中排列。"
 },
 {
  "id": "g05",
  "book": "gui",
  "type": "fill",
  "source": "例12-8",
  "prompt": "补全把组件放到窗体北侧。",
  "code": "add(new JTextField(\"Black\"), BorderLayout.___);",
  "options": [
   "NORTH",
   "SOUTH",
   "WEST",
   "CENTER"
  ],
  "answer": 0,
  "explain": "例12-8：BorderLayout 用方位常量指定组件位置。"
 },
 {
  "id": "g06",
  "book": "gui",
  "type": "choice",
  "source": "例12-14",
  "prompt": "btn.addActionListener(new ActionListener(){...}) 使用了什么？",
  "code": "btn.addActionListener(new ActionListener() {\n  public void actionPerformed(ActionEvent e) { System.exit(0); }\n});",
  "options": [
   "匿名内部类",
   "静态内部类",
   "Lambda 表达式",
   "方法引用"
  ],
  "answer": 0,
  "explain": "例12-14：在参数位置直接 new 接口并重写方法，是匿名内部类写法。"
 },
 {
  "id": "a16",
  "book": "api",
  "type": "output",
  "source": "在线·菜鸟教程 字符串比较",
  "prompt": "下面两行分别输出什么？",
  "code": "String s1 = \"runoob\";\nString s2 = new String(\"runoob\");\nSystem.out.println(s1 == s2);\nSystem.out.println(s1.equals(s2));",
  "options": [
   "false 然后 true",
   "true 然后 true",
   "false 然后 false",
   "编译错误"
  ],
  "answer": 0,
  "explain": "== 比较对象地址，new 出来的 s2 与字面量 s1 地址不同；equals 比较内容，都为 runoob 所以相等。"
 },
 {
  "id": "f13",
  "book": "flow",
  "type": "fill",
  "source": "在线·菜鸟教程 数字求和",
  "prompt": "补全累加运算符，输出是多少？",
  "code": "int[] num = {1, 2, 3, 4, 5};\nint sum = 0;\nfor (int n : num) {\n  sum ___ n;\n}\nSystem.out.println(sum);",
  "options": [
   "+=",
   "=",
   "-=",
   "*="
  ],
  "answer": 0,
  "explain": "sum += n 逐步累加，1+2+3+4+5 = 15。"
 },
 {
  "id": "a17",
  "book": "api",
  "type": "output",
  "source": "在线·菜鸟教程 数组长度",
  "prompt": "数组 length 输出多少？",
  "code": "int[] a = new int[10];\nSystem.out.println(a.length);",
  "options": [
   "10",
   "9",
   "11",
   "编译错误"
  ],
  "answer": 0,
  "explain": "数组 length 属性返回元素个数，new int[10] 长度为 10。"
 },
 {
  "id": "f09",
  "book": "flow",
  "type": "output",
  "source": "在线·菜鸟教程 九九乘法表",
  "prompt": "第 3 行会打印几个式子？",
  "code": "for (int i = 1; i <= 9; i++) {\n  for (int j = 1; j <= i; j++) {\n    System.out.print(j + \"*\" + i + \"=\" + i*j + \"\\t\");\n  }\n  System.out.println();\n}",
  "options": [
   "2",
   "3",
   "4",
   "9"
  ],
  "answer": 1,
  "explain": "内层循环 j 从 1 到 i，第 3 行 i=3，打印 3 个式子。"
 },
 {
  "id": "f10",
  "book": "flow",
  "type": "output",
  "source": "在线·菜鸟教程 斐波那契数列",
  "prompt": "fibonacci(10) 返回多少？",
  "code": "public static long fibonacci(long n) {\n  if (n == 0 || n == 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}\nSystem.out.println(fibonacci(10));",
  "options": [
   "34",
   "55",
   "89",
   "21"
  ],
  "answer": 1,
  "explain": "0,1,1,2,3,5,8,13,21,34,55，第 10 项是 55。"
 },
 {
  "id": "f11",
  "book": "flow",
  "type": "fill",
  "source": "在线·菜鸟教程 阶乘",
  "prompt": "补全递归求阶乘，输出是多少？",
  "code": "public static long factorial(long n) {\n  if (n <= 1) return 1;\n  return n ___ factorial(n - 1);\n}\nSystem.out.println(factorial(5));",
  "options": [
   "+",
   "*",
   "-",
   "/"
  ],
  "answer": 1,
  "explain": "n! = n × (n-1)!，5! = 5×4×3×2×1 = 120。"
 },
 {
  "id": "f12",
  "book": "flow",
  "type": "output",
  "source": "在线·菜鸟教程 continue 关键字",
  "prompt": "这段循环输出什么？",
  "code": "for (int i = 0; i < 5; i++) {\n  if (i == 2) continue;\n  System.out.print(i + \" \");\n}",
  "options": [
   "0 1 2 3 4 ",
   "0 1 3 4 ",
   "0 1 ",
   "2 "
  ],
  "answer": 1,
  "explain": "continue 跳过本次循环剩余语句，i=2 时不打印，其余打印。"
 },
 {
  "id": "a09",
  "book": "api",
  "type": "output",
  "source": "在线·菜鸟教程 字符串反转",
  "prompt": "reverse 之后输出什么？",
  "code": "String string = \"runoob\";\nString reverse = new StringBuffer(string).reverse().toString();\nSystem.out.println(reverse);",
  "options": [
   "runoob",
   "boonur",
   "nuoob",
   "编译错误"
  ],
  "answer": 1,
  "explain": "StringBuffer 的 reverse() 把字符顺序颠倒，runoob 变成 boonur。"
 },
 {
  "id": "a10",
  "book": "api",
  "type": "output",
  "source": "在线·菜鸟教程 字符串分割",
  "prompt": "temp[1] 是什么？",
  "code": "String str = \"www-runoob-com\";\nString[] temp = str.split(\"-\");\nSystem.out.println(temp[1]);",
  "options": [
   "www",
   "runoob",
   "com",
   "www-runoob-com"
  ],
  "answer": 1,
  "explain": "按 \"-\" 分割得到 [\"www\",\"runoob\",\"com\"]，下标 1 是 runoob。"
 },
 {
  "id": "a11",
  "book": "api",
  "type": "output",
  "source": "在线·菜鸟教程 数组反转",
  "prompt": "反转后列表输出什么？",
  "code": "Integer[] arr = {10, 20, 30, 40, 50};\nCollections.reverse(Arrays.asList(arr));\nSystem.out.println(Arrays.asList(arr));",
  "options": [
   "[10, 20, 30, 40, 50]",
   "[50, 40, 30, 20, 10]",
   "[50, 40, 30, 20]",
   "编译错误"
  ],
  "answer": 1,
  "explain": "Collections.reverse 原地翻转列表，得到 [50, 40, 30, 20, 10]。"
 },
 {
  "id": "a12",
  "book": "api",
  "type": "fill",
  "source": "在线·菜鸟教程 数组最大值",
  "prompt": "补全比较符，输出是多少？",
  "code": "int[] num = {1, 2, 3, 4, 5};\nint max = num[0];\nfor (int n : num) {\n  if (n ___ max) max = n;\n}\nSystem.out.println(max);",
  "options": [
   ">",
   "<",
   "==",
   "!="
  ],
  "answer": 0,
  "explain": "当 n 大于当前 max 时更新，遍历完得到最大值 5。"
 },
 {
  "id": "c09",
  "book": "collection",
  "type": "output",
  "source": "在线·菜鸟教程 HashMap遍历",
  "prompt": "遍历了多少个元素？",
  "code": "HashMap<String, String> hMap = new HashMap<>();\nhMap.put(\"1\", \"1st\");\nhMap.put(\"2\", \"2nd\");\nhMap.put(\"3\", \"3rd\");\nCollection cl = hMap.values();\nIterator itr = cl.iterator();\nint count = 0;\nwhile (itr.hasNext()) { itr.next(); count++; }\nSystem.out.println(count);",
  "options": [
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": 2,
  "explain": "values() 返回所有值的集合，遍历 3 次，count = 3。"
 },
 {
  "id": "c10",
  "book": "collection",
  "type": "output",
  "source": "在线·菜鸟教程 栈的实现",
  "prompt": "pop() 返回什么？",
  "code": "MyStack theStack = new MyStack(10);\ntheStack.push(10);\ntheStack.push(20);\ntheStack.push(30);\nSystem.out.println(theStack.pop());",
  "options": [
   "10",
   "20",
   "30",
   "40"
  ],
  "answer": 2,
  "explain": "栈后进先出，最后压入的 30 最先弹出。"
 },
 {
  "id": "c11",
  "book": "collection",
  "type": "output",
  "source": "在线·菜鸟教程 集合反转",
  "prompt": "反转后第一个元素是？",
  "code": "List<String> list = new ArrayList<>();\nlist.add(\"a\"); list.add(\"b\"); list.add(\"c\");\nCollections.reverse(list);\nSystem.out.println(list.get(0));",
  "options": [
   "a",
   "b",
   "c",
   "编译错误"
  ],
  "answer": 2,
  "explain": "翻转后列表为 [c, b, a]，下标 0 是 c。"
 },
 {
  "id": "c12",
  "book": "collection",
  "type": "choice",
  "source": "在线·菜鸟教程 集合打乱顺序",
  "prompt": "Collections.shuffle(list) 的作用是？",
  "code": "Collections.shuffle(list);",
  "options": [
   "随机打乱集合元素顺序",
   "按升序排序",
   "反转集合",
   "清空集合"
  ],
  "answer": 0,
  "explain": "shuffle() 使用随机源打乱列表元素顺序。"
 },
 {
  "id": "e07",
  "book": "exception",
  "type": "output",
  "source": "在线·菜鸟教程 异常处理方法",
  "prompt": "getMessage() 输出什么？",
  "code": "try {\n  throw new Exception(\"My Exception\");\n} catch (Exception e) {\n  System.out.println(e.getMessage());\n}",
  "options": [
   "My Exception",
   "Exception",
   "java.lang.Exception: My Exception",
   "编译错误"
  ],
  "answer": 0,
  "explain": "getMessage() 返回构造异常时传入的消息字符串。"
 },
 {
  "id": "e08",
  "book": "exception",
  "type": "choice",
  "source": "在线·菜鸟教程 多个catch",
  "prompt": "为什么具体的异常 catch 要写在前面？",
  "code": "try { ... }\ncatch (ArrayIndexOutOfBoundsException e) { ... }\ncatch (Exception e) { ... }",
  "options": [
   "父类放前面会让后面的具体分支不可达",
   "顺序完全无所谓",
   "具体异常必须先声明",
   "这样编译更快"
  ],
  "answer": 0,
  "explain": "Exception 是父类，放前面会捕获所有异常，后面的具体 catch 永远不会执行，编译报错。"
 },
 {
  "id": "e09",
  "book": "exception",
  "type": "fill",
  "source": "在线·菜鸟教程 自定义异常",
  "prompt": "补全自定义异常的类声明。",
  "code": "class MyException ___ Exception {\n  public MyException(String msg) { super(msg); }\n}",
  "options": [
   "extends",
   "implements",
   "super",
   "with"
  ],
  "answer": 0,
  "explain": "自定义异常类通过 extends Exception（或 RuntimeException）继承。"
 },
 {
  "id": "t07",
  "book": "concurrent",
  "type": "output",
  "source": "在线·菜鸟教程 获取当前线程名称",
  "prompt": "在 main 方法中输出什么？",
  "code": "Thread t = Thread.currentThread();\nSystem.out.println(t.getName());",
  "options": [
   "main",
   "Thread-0",
   "Thread-1",
   "current"
  ],
  "answer": 0,
  "explain": "程序启动的主线程名字默认是 main。"
 },
 {
  "id": "t08",
  "book": "concurrent",
  "type": "choice",
  "source": "在线·菜鸟教程 线程优先级",
  "prompt": "Java 线程优先级的取值范围是？",
  "code": "thread.setPriority(Thread.MAX_PRIORITY);",
  "options": [
   "1 - 10",
   "0 - 10",
   "1 - 100",
   "0 - 1"
  ],
  "answer": 0,
  "explain": "Thread 的优先级从 MIN_PRIORITY(1) 到 MAX_PRIORITY(10)，默认 5。"
 },
 {
  "id": "t09",
  "book": "concurrent",
  "type": "choice",
  "source": "在线·菜鸟教程 查看线程是否存活",
  "prompt": "isAlive() 返回 true 表示？",
  "code": "thread.isAlive();",
  "options": [
   "线程已启动且尚未终止",
   "线程正在睡眠",
   "线程已经终止",
   "线程优先级最高"
  ],
  "answer": 0,
  "explain": "isAlive() 判断线程是否处于活动状态，即已启动且未结束。"
 },
 {
  "id": "i07",
  "book": "io",
  "type": "output",
  "source": "在线·菜鸟教程 读取文件内容",
  "prompt": "test.log 有两行内容，循环会打印几行？",
  "code": "// test.log 内容：菜鸟教程 / www.runoob.com\nBufferedReader in = new BufferedReader(new FileReader(\"test.log\"));\nString str;\nwhile ((str = in.readLine()) != null) {\n  System.out.println(str);\n}",
  "options": [
   "1 行",
   "2 行",
   "3 行",
   "编译错误"
  ],
  "answer": 1,
  "explain": "readLine() 每次读一行，读到文件末尾返回 null，两行内容都会被打印。"
 },
 {
  "id": "i08",
  "book": "io",
  "type": "fill",
  "source": "在线·菜鸟教程 文件写入",
  "prompt": "补全写入字符串的方法。",
  "code": "FileWriter fw = new FileWriter(\"test.txt\");\nfw.___(\"hello\");\nfw.close();",
  "options": [
   "write",
   "read",
   "print",
   "append"
  ],
  "answer": 0,
  "explain": "Writer 用 write(String) 写入字符；追加可用带 true 参数的构造函数。"
 }
];
