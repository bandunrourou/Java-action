window.JAVA_PPT_QUESTIONS = [
 {
  "id": "po000",
  "book": "basic",
  "type": "output",
  "source": "例1-1",
  "prompt": "该案例程序的输出是？",
  "code": "public class HelloJava {\npublic static void main(String[] args){\nSystem.out.println(\"Hello Java!\");\n}\n}",
  "options": [
   "Hello Java!",
   "编译错误",
   "运行时异常",
   "没有输出"
  ],
  "answer": 0,
  "explain": "课件例1-1：PPT 给出的运行结果为「Hello Java!」。(PPT第25页)"
 },
 {
  "id": "po001",
  "book": "basic",
  "type": "output",
  "source": "例2-1",
  "prompt": "该案例程序的输出是？",
  "code": "package ch02;\npublic class TestAutoType {\npublic static void main(String[] args) {\nint num1 = 100;\t\t// 定义一个int类型的变量\ndouble num2 = num1;\t// 将int类型的变量自动转换成了double类型的变量\nSystem.out.println(\"num1 = \" + num1);\t// 输出：num1 = 100\nSystem.out.println(\"num2 = \" + num2);\t// 输出：num2 = 100.0\n}\n}",
  "options": [
   "运行时异常",
   "num2 = 100.0",
   "num1 = 100",
   "编译错误"
  ],
  "answer": 2,
  "explain": "课件例2-1：PPT 给出的运行结果为「num1 = 100 ↵ num2 = 100.0」。(PPT第15页)"
 },
 {
  "id": "po002",
  "book": "basic",
  "type": "output",
  "source": "例2-2",
  "prompt": "该案例程序的输出是？",
  "code": "package ch02;\npublic class TestCastType {\npublic static void main(String[] args) {\ndouble num1 = 3.14159;\t// 定义一个double类型的变量\nint num2 = (int)num1;\t// 将double类型的数据强制转换成了int类型的数据\nSystem.out.println(\"num1 = \" + num1);\t// 输出：num1 = 3.14159\nSystem.out.println(\"num2 = \" + num2);\t// 输出：num2 = 3\n}\n}",
  "options": [
   "运行时异常",
   "num2 = 3",
   "编译错误",
   "num1 = 3.14159"
  ],
  "answer": 3,
  "explain": "课件例2-2：PPT 给出的运行结果为「num1 = 3.14159 ↵ num2 = 3」。(PPT第16页)"
 },
 {
  "id": "po003",
  "book": "basic",
  "type": "output",
  "source": "例2-3",
  "prompt": "该案例程序的输出是？",
  "code": "package ch02;\npublic class TestAutoCase {\npublic static void main(String[] args) {\nint num1 = 10;\t\t// 定义一个int类型的变量\ndouble num2 = 3.14;\t// 定义一个double类型的变量\ndouble result = num1 + num2;\n// 将一个int类型的变量和一个double类型的变量相加，并将结果赋值给一个double类型的变量\nSystem.out.println(\"result = \" + result);  // 输出：result = 13.14\n}\n}",
  "options": [
   "没有输出",
   "编译错误",
   "result = 13.14",
   "运行时异常"
  ],
  "answer": 2,
  "explain": "课件例2-3：PPT 给出的运行结果为「result = 13.14」。(PPT第17页)"
 },
 {
  "id": "po004",
  "book": "basic",
  "type": "output",
  "source": "例2-4",
  "prompt": "该案例程序的输出是？",
  "code": "package ch02;\npublic class TestIncDec {\npublic static void main(String [] args) {\nint x = 10;\nint y = 20;\nint i1 = x++;\nint i2 = ++x;\nint i3 = y--;\nint i4 = --y;\nSystem.out.println(\"x++ = \" + i1);\nSystem.out.println(\"++x = \" + i2);\nSystem.out.println(\"y-- = \" + i3);\nSystem.out.println(\"--y = \" + i4);\n}\n}",
  "options": [
   "++x = 12",
   "-y = 18",
   "x++ = 10",
   "y-- = 20"
  ],
  "answer": 2,
  "explain": "课件例2-4：PPT 给出的运行结果为「x++ = 10 ↵ ++x = 12 ↵ y-- = 20 ↵ -y = 18」。(PPT第24页)"
 },
 {
  "id": "po005",
  "book": "basic",
  "type": "output",
  "source": "例2-5",
  "prompt": "该案例程序的输出是？",
  "code": "package ch02;\npublic class TestRelational {\npublic static void main(String[] args) {\nint i = 10;\nint j = 20;\nchar c1 = 'A';\nchar c2 = 'B';\nSystem.out.println(\"10 == 20 : \" + (i == j));\nSystem.out.println(\"10 != 20 : \" + (i != j));\nSystem.out.println(\"A == B : \" + (c1 == c2));\nSystem.out.println(\"A >= B : \" + (c1 >= c2));\n}\n}",
  "options": [
   "10 != 20 : true",
   "A == B : false",
   "A >= B : false",
   "10 == 20 : false"
  ],
  "answer": 3,
  "explain": "课件例2-5：PPT 给出的运行结果为「10 == 20 : false ↵ 10 != 20 : true ↵ A == B : false ↵ A >= B : false」。(PPT第29页)"
 },
 {
  "id": "po006",
  "book": "basic",
  "type": "output",
  "source": "例2-6",
  "prompt": "该案例程序的输出是？",
  "code": "public class TestLogicalAnd {\npublic static void main(String[] args) {\nint age = 25;\nboolean hasExperience = true;\nSystem.out.println(\"能否参加面试：\"+ (age >= 18 \\&\\& hasExperience));\n}\n}",
  "options": [
   "编译错误",
   "没有输出",
   "能否参加面试：true",
   "运行时异常"
  ],
  "answer": 2,
  "explain": "课件例2-6：PPT 给出的运行结果为「能否参加面试：true」。(PPT第33页)"
 },
 {
  "id": "po007",
  "book": "basic",
  "type": "output",
  "source": "例2-11",
  "prompt": "该案例程序的输出是？",
  "code": "package ch02;\npublic class TestBit {\npublic static void main(String[] args) {\nint x = 10;\nint y = 20;\nSystem.out.println(\"x << 2 : \" + (x << 2));\nSystem.out.println(\"y >> 2 : \" + (y >> 2));\nSystem.out.println(\"x \\& y : \" + (x \\& y));\n}\n}",
  "options": [
   "y >> 2 : 5",
   "x \\& y : 0",
   "编译错误",
   "x << 2 : 40"
  ],
  "answer": 3,
  "explain": "课件例2-11：PPT 给出的运行结果为「x << 2 : 40 ↵ y >> 2 : 5 ↵ x \\& y : 0」。(PPT第38页)"
 },
 {
  "id": "po008",
  "book": "basic",
  "type": "output",
  "source": "例2-12",
  "prompt": "该案例程序的输出是？",
  "code": "package ch02;\npublic class TestAssignment {\npublic static void main(String[] args) {\nint b1 = 2;\nint b2 = 4;\nSystem.out.println(\"b1 += b2 = \" + (b1 += b2));\nSystem.out.println(\"b1 -= b2 = \" +  (b1 -= b2));\nSystem.out.println(\"b1 *= b2 = \" +  (b1 *= b2));\nSystem.out.println(\"b1 /= b2 = \" +  (b1 /= b2));\nSystem.out.println(\"b1 %= b2 = \" + (b1 %= b2));\n}\n}",
  "options": [
   "b1 /= b2 = 2",
   "b1 -= b2 = 2",
   "b1 += b2 = 6",
   "b1 \\*= b2 = 8"
  ],
  "answer": 2,
  "explain": "课件例2-12：PPT 给出的运行结果为「b1 += b2 = 6 ↵ b1 -= b2 = 2 ↵ b1 \\*= b2 = 8 ↵ b1 /= b2 = 2 ↵ b1 %= b2 = 2」。(PPT第40页)"
 },
 {
  "id": "po009",
  "book": "basic",
  "type": "output",
  "source": "例2-13",
  "prompt": "该案例程序的输出是？",
  "code": "package ch02;\npublic class TestTernary {\npublic static void main(String[] args) {\nint b1 = 2;\nint b2 = 4;\nint b = b1 > b2 ? b1 : b2;\nSystem.out.println(\"b1和b2中比较大的是\" + b);\n}\n}",
  "options": [
   "运行时异常",
   "没有输出",
   "b1和b2中比较大的是4",
   "编译错误"
  ],
  "answer": 2,
  "explain": "课件例2-13：PPT 给出的运行结果为「b1和b2中比较大的是4」。(PPT第43页)"
 },
 {
  "id": "po010",
  "book": "basic",
  "type": "output",
  "source": "例2-14",
  "prompt": "该案例程序的输出是？",
  "code": "package ch02;\npublic class TestMix {\npublic static void main(String[] args) {\nint result = 10 + 2 * 6 / (4 - 2) % 3;\nSystem.out.println(\"Result: \" + result);\nboolean isEqual = 5 < 7 \\&\\& 8 >= 10 \\|\\| !(4 != 4);\n// isEqual = (5 < 7) \\&\\& (8 >= 10) \\|\\| (!(4 != 4));\nSystem.out.println(\"isEqual: \" + isEqual);\nint x = 5;\nint y = 10;\nint z = 15;\nboolean result2 = (x > y) ^ (y <= z) \\|\\| (z > y) \\|\\| !(x < z);\n//  result2 = (x > y) ^ (y <= z) \\|\\| (z > y) \\|\\| (!(x < z));\nSystem.out.println(\"Result 2: \" + result2);\n}\n}",
  "options": [
   "Result: 10",
   "isEqual: true",
   "Result 2: true",
   "编译错误"
  ],
  "answer": 0,
  "explain": "课件例2-14：PPT 给出的运行结果为「Result: 10 ↵ isEqual: true ↵ Result 2: true」。(PPT第45页)"
 },
 {
  "id": "po011",
  "book": "gui",
  "type": "output",
  "source": "例12-2",
  "prompt": "该案例程序的输出是？",
  "code": "package ch12;\nimport javax.swing.*;\nimport java.awt.Color;\nclass Frame\\_a extends JFrame {\npublic Frame\\_a(String name) {\nsuper(name);        \t\t//设置窗口标题\nthis.getContentPane().setBackground(Color.yellow);\nthis.setBounds(200, 200, 300, 200); //设置窗口位置和大小\nthis.setVisible(true);    //设置窗口可见\n}\n}\npublic class TestJFrame2 {        //测试类\npublic static void main(String[] args) {\nnew Frame\\_a(\"JFrame测试\");\n}\n}",
  "options": [
   "编译错误",
   "Ø setBackground(Color c)方法是JFrame类的间接父类Component的方法。为JFrame设置背景时，直接设置背景颜色是无效的，必须使用getContentPane()方法获得内容面板，然后再设置背景颜色。",
   "Ø 例12-2还使用了java.awt.Color类的颜色常量，运行结果除了背景颜色与例12-1一致。",
   "Ø 例12-2没有应用setDefaultCloseOperation(JFrame.EXIT\\_ON\\_CLOSE)方法。程序运行时单击窗体的“关闭”按钮，只了隐藏了窗体，窗体并没有关闭，程序仍在运行。"
  ],
  "answer": 1,
  "explain": "课件例12-2：PPT 给出的运行结果为「Ø setBackground(Color c)方法是JFrame类的间接父类Component的方法。为JFrame设置背景时，直接设置背景颜色是无效的，必须使用getContentPane()方法获得内容面板，然后再设置背景颜色。 ↵ 」。(PPT第12页)"
 },
 {
  "id": "po012",
  "book": "gui",
  "type": "output",
  "source": "例12-3",
  "prompt": "该案例程序的输出是？",
  "code": "import javax.swing.*;\nclass Frame\\_b extends JFrame {\npublic Frame\\_b(String name) {\nsuper(name);     //设置标题\nJTextArea jta = new JTextArea(12, 28);\njta.setText(\"文本编辑窗口……\");\nJScrollPane jsp = new JScrollPane(jta);\nthis.add(jsp);\nthis.setBounds(200, 200, 300, 200);\nthis.setVisible(true);\n}\n}\npublic class TestJScrollPane {\npublic static void main(String[] args) {\nnew Frame\\_b(\"JScrollPane测试\");\n}\n}",
  "options": [
   "编译错误",
   "最后用add()方法将jsp对象放置于窗体中。运行结果如图12-3所示。",
   "例12-3创建一个JFrame的窗体，创建一个文本区组件JTextArea并指定文本区的大小。",
   "创建一个JScrollPane的对象jsp并将文本区组件对象添加到其中，"
  ],
  "answer": 2,
  "explain": "课件例12-3：PPT 给出的运行结果为「例12-3创建一个JFrame的窗体，创建一个文本区组件JTextArea并指定文本区的大小。 ↵ 创建一个JScrollPane的对象jsp并将文本区组件对象添加到其中， ↵ 最后用add()方法将jsp对象放置于窗体中。运行结果如图12」。(PPT第18页)"
 },
 {
  "id": "po013",
  "book": "gui",
  "type": "output",
  "source": "例12-10",
  "prompt": "该案例程序的输出是？",
  "code": "package ch12;\nimport javax.swing.*;\nimport java.awt.*;\npublic class TestCardLayout extends JFrame {\npublic static void main(String[] args) {\nnew TestCardLayout();\n}\npublic TestCardLayout() {\nsetTitle(“CardLayout示例”);   //设置标题\nCardLayout card = new CardLayout();\t//创建卡片布局管理器\nsetLayout(card);                    \t//为JFrame设置布局管理器\nadd(new JTextField(\"Red\"), \"red\");\t//添加组件\nadd(new JButton(\"Green\"), \"green\");\nadd(new JLabel(\"Blue\"), \"blue\");\ncard.show(this.getContentPane(), \"green\");//显示\"green\"卡片\nsetSize(200, 240);\nsetVisible(true);\n}\n}",
  "options": [
   "这是因为JFrame包括标题区容器和内容面板区容器两部分，所加的子控件是加在内容面板上的，",
   "需要注意的是，显示名字为“green”的卡片语句是card.show(this.getContentPane(), \" green \")，",
   "因此必须用getContentPane()方法得到内容面板容器。",
   "不是card.show(this, \" green \")。"
  ],
  "answer": 1,
  "explain": "课件例12-10：PPT 给出的运行结果为「需要注意的是，显示名字为“green”的卡片语句是card.show(this.getContentPane(), \" green \")， ↵ 不是card.show(this, \" green \")。 ↵ 这是因为JFrame包括标题区容」。(PPT第49页)"
 },
 {
  "id": "po014",
  "book": "gui",
  "type": "output",
  "source": "例12-12",
  "prompt": "该案例程序的输出是？",
  "code": "public class TestBoxLayout3 {\npublic static void main(String[] args) {\nnew Frame\\_g();\n}\n}",
  "options": [
   "运行时异常",
   "编译错误",
   "例12-12中，顶层容器JFrame设置为FlowLayout布局，两个垂直盒布局容器box1和box2依次加入JFrame。",
   "box1容器加入4个JLabel组件，box2加入4个JTextField组件，程序运行结果如图12-14所示。"
  ],
  "answer": 2,
  "explain": "课件例12-12：PPT 给出的运行结果为「例12-12中，顶层容器JFrame设置为FlowLayout布局，两个垂直盒布局容器box1和box2依次加入JFrame。 ↵ box1容器加入4个JLabel组件，box2加入4个JTextField组件，程序运行结果如图12-14所」。(PPT第56页)"
 },
 {
  "id": "po015",
  "book": "gui",
  "type": "output",
  "source": "例12-17",
  "prompt": "该案例程序的输出是？",
  "code": "class Monitor2 implements MouseListener {\n@Override\npublic void mouseClicked(MouseEvent e) {\n}\n@Override\npublic void mousePressed(MouseEvent e) {\n}\n@Override\npublic void mouseReleased(MouseEvent e) {\n}\n@Override\npublic void mouseEntered(MouseEvent e) {\ntf2.setBackground(Color.lightGray);\n}\n@Override\npublic void mouseExited(MouseEvent e) {\ntf2.setBackground(Color.white);\n}\n}\npublic static void main(String[] args) {\nnew CopyText2(\"复制\");\n}\n}",
  "options": [
   "MouseListener监听器的作用是，",
   "例12-17为文本框tf1注册了ActionListener和 MouseListener两个监听器。",
   "当鼠标进入tf1时，tf2背景为浅灰色，当鼠标离开tf1时，tf2背景恢复为白色。程序运行结果如图12-17所示。",
   "ActionListener监听的作用是，当在tf1中按回车键时，tf1的内容复制到tf2中；"
  ],
  "answer": 1,
  "explain": "课件例12-17：PPT 给出的运行结果为「例12-17为文本框tf1注册了ActionListener和 MouseListener两个监听器。 ↵ ActionListener监听的作用是，当在tf1中按回车键时，tf1的内容复制到tf2中； ↵ MouseListener监听器」。(PPT第76页)"
 },
 {
  "id": "pf016",
  "book": "basic",
  "type": "fill",
  "source": "例1-1",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "abstract",
   "interface",
   "void",
   "HelloJava"
  ],
  "answer": 3,
  "explain": "课件例1-1：PPT 案例代码中使用了 HelloJava。(PPT第25页)"
 },
 {
  "id": "pf017",
  "book": "basic",
  "type": "fill",
  "source": "例1-1",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public static void ___ (String[] args)",
  "options": [
   "main",
   "init",
   "run",
   "start"
  ],
  "answer": 0,
  "explain": "课件例1-1：PPT 案例代码中使用了 main。(PPT第25页)"
 },
 {
  "id": "pf018",
  "book": "basic",
  "type": "fill",
  "source": "例1-1",
  "prompt": "补全课件案例中的关键代码。",
  "code": "System.out.___(\"...\");",
  "options": [
   "println",
   "printf",
   "print",
   "write"
  ],
  "answer": 0,
  "explain": "课件例1-1：PPT 案例代码中使用了 println。(PPT第25页)"
 },
 {
  "id": "pf019",
  "book": "basic",
  "type": "fill",
  "source": "例1-1",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public ___ int count;",
  "options": [
   "static",
   "new",
   "void",
   "final"
  ],
  "answer": 0,
  "explain": "课件例1-1：PPT 案例代码中使用了 static。(PPT第25页)"
 },
 {
  "id": "pf020",
  "book": "basic",
  "type": "fill",
  "source": "例1-1",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ class Test {}",
  "options": [
   "public",
   "protected",
   "static",
   "private"
  ],
  "answer": 0,
  "explain": "课件例1-1：PPT 案例代码中使用了 public。(PPT第25页)"
 },
 {
  "id": "pf021",
  "book": "basic",
  "type": "fill",
  "source": "课件1.36",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ JFrame(\"窗口\");",
  "options": [
   "make",
   "new",
   "create",
   "instance"
  ],
  "answer": 1,
  "explain": "课件课件1.36：PPT 案例代码中使用了 new。(PPT第36页)"
 },
 {
  "id": "pf022",
  "book": "basic",
  "type": "fill",
  "source": "课件1.36",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ ch12;",
  "options": [
   "package",
   "import",
   "public",
   "class"
  ],
  "answer": 0,
  "explain": "课件课件1.36：PPT 案例代码中使用了 package。(PPT第36页)"
 },
 {
  "id": "pf023",
  "book": "basic",
  "type": "fill",
  "source": "课件1.36",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ javax.swing.*;",
  "options": [
   "package",
   "using",
   "import",
   "include"
  ],
  "answer": 2,
  "explain": "课件课件1.36：PPT 案例代码中使用了 import。(PPT第36页)"
 },
 {
  "id": "pf024",
  "book": "basic",
  "type": "fill",
  "source": "课件1.36",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ num = 100;",
  "options": [
   "int",
   "double",
   "String",
   "char"
  ],
  "answer": 0,
  "explain": "课件课件1.36：PPT 案例代码中使用了 int。(PPT第36页)"
 },
 {
  "id": "pf025",
  "book": "basic",
  "type": "fill",
  "source": "课件2.7",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public ___ int MAX = 10;",
  "options": [
   "final",
   "void",
   "new",
   "static"
  ],
  "answer": 0,
  "explain": "课件课件2.7：PPT 案例代码中使用了 final。(PPT第7页)"
 },
 {
  "id": "pf026",
  "book": "basic",
  "type": "fill",
  "source": "课件2.7",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ num = 3.14;",
  "options": [
   "String",
   "int",
   "double",
   "char"
  ],
  "answer": 2,
  "explain": "课件课件2.7：PPT 案例代码中使用了 double。(PPT第7页)"
 },
 {
  "id": "pf027",
  "book": "basic",
  "type": "fill",
  "source": "例2-1",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "abstract",
   "TestAutoType",
   "interface",
   "void"
  ],
  "answer": 1,
  "explain": "课件例2-1：PPT 案例代码中使用了 TestAutoType。(PPT第15页)"
 },
 {
  "id": "pf028",
  "book": "basic",
  "type": "fill",
  "source": "例2-2",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "void",
   "TestCastType",
   "abstract",
   "interface"
  ],
  "answer": 1,
  "explain": "课件例2-2：PPT 案例代码中使用了 TestCastType。(PPT第16页)"
 },
 {
  "id": "pf029",
  "book": "basic",
  "type": "fill",
  "source": "例2-3",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "void",
   "interface",
   "abstract",
   "TestAutoCase"
  ],
  "answer": 3,
  "explain": "课件例2-3：PPT 案例代码中使用了 TestAutoCase。(PPT第17页)"
 },
 {
  "id": "pf030",
  "book": "basic",
  "type": "fill",
  "source": "例2-4",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "TestIncDec",
   "abstract",
   "interface",
   "void"
  ],
  "answer": 0,
  "explain": "课件例2-4：PPT 案例代码中使用了 TestIncDec。(PPT第24页)"
 },
 {
  "id": "pf031",
  "book": "basic",
  "type": "fill",
  "source": "例2-5",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "void",
   "interface",
   "abstract",
   "TestRelational"
  ],
  "answer": 3,
  "explain": "课件例2-5：PPT 案例代码中使用了 TestRelational。(PPT第29页)"
 },
 {
  "id": "pf032",
  "book": "basic",
  "type": "fill",
  "source": "例2-6",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "interface",
   "TestLogicalAnd",
   "abstract",
   "void"
  ],
  "answer": 1,
  "explain": "课件例2-6：PPT 案例代码中使用了 TestLogicalAnd。(PPT第33页)"
 },
 {
  "id": "pf033",
  "book": "basic",
  "type": "fill",
  "source": "例2-11",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "abstract",
   "interface",
   "void",
   "TestBit"
  ],
  "answer": 3,
  "explain": "课件例2-11：PPT 案例代码中使用了 TestBit。(PPT第38页)"
 },
 {
  "id": "pf034",
  "book": "basic",
  "type": "fill",
  "source": "例2-12",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "abstract",
   "TestAssignment",
   "interface",
   "void"
  ],
  "answer": 1,
  "explain": "课件例2-12：PPT 案例代码中使用了 TestAssignment。(PPT第40页)"
 },
 {
  "id": "pf035",
  "book": "basic",
  "type": "fill",
  "source": "例2-13",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "abstract",
   "TestTernary",
   "void",
   "interface"
  ],
  "answer": 1,
  "explain": "课件例2-13：PPT 案例代码中使用了 TestTernary。(PPT第43页)"
 },
 {
  "id": "pf036",
  "book": "basic",
  "type": "fill",
  "source": "例2-14",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "void",
   "interface",
   "TestMix",
   "abstract"
  ],
  "answer": 2,
  "explain": "课件例2-14：PPT 案例代码中使用了 TestMix。(PPT第45页)"
 },
 {
  "id": "pf037",
  "book": "basic",
  "type": "fill",
  "source": "课件2.49",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "Salary",
   "interface",
   "void",
   "abstract"
  ],
  "answer": 0,
  "explain": "课件课件2.49：PPT 案例代码中使用了 Salary。(PPT第49页)"
 },
 {
  "id": "pf038",
  "book": "oop",
  "type": "fill",
  "source": "课件4.11",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ class Test {}",
  "options": [
   "static",
   "private",
   "protected",
   "public"
  ],
  "answer": 3,
  "explain": "课件课件4.11：PPT 案例代码中使用了 public。(PPT第11页)"
 },
 {
  "id": "pf039",
  "book": "oop",
  "type": "fill",
  "source": "课件4.12",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "interface",
   "void",
   "abstract",
   "Circle"
  ],
  "answer": 3,
  "explain": "课件课件4.12：PPT 案例代码中使用了 Circle。(PPT第12页)"
 },
 {
  "id": "pf040",
  "book": "oop",
  "type": "fill",
  "source": "课件4.15",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public ___ int count;",
  "options": [
   "void",
   "final",
   "static",
   "new"
  ],
  "answer": 2,
  "explain": "课件课件4.15：PPT 案例代码中使用了 static。(PPT第15页)"
 },
 {
  "id": "pf041",
  "book": "oop",
  "type": "fill",
  "source": "课件4.15",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public ___ int MAX = 10;",
  "options": [
   "final",
   "void",
   "static",
   "new"
  ],
  "answer": 0,
  "explain": "课件课件4.15：PPT 案例代码中使用了 final。(PPT第15页)"
 },
 {
  "id": "pf042",
  "book": "oop",
  "type": "fill",
  "source": "课件4.28",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ JFrame(\"窗口\");",
  "options": [
   "make",
   "instance",
   "new",
   "create"
  ],
  "answer": 2,
  "explain": "课件课件4.28：PPT 案例代码中使用了 new。(PPT第28页)"
 },
 {
  "id": "pf043",
  "book": "oop",
  "type": "fill",
  "source": "例4-11",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ name = \"Tom\";",
  "options": [
   "super.",
   "me.",
   "self.",
   "this."
  ],
  "answer": 3,
  "explain": "课件例4-11：PPT 案例代码中使用了 this.。(PPT第49页)"
 },
 {
  "id": "pf044",
  "book": "oop",
  "type": "fill",
  "source": "课件5.5",
  "prompt": "补全课件案例中的关键代码。",
  "code": "class Sub ___ Super",
  "options": [
   "extends",
   "implements",
   "new",
   "super"
  ],
  "answer": 0,
  "explain": "课件课件5.5：PPT 案例代码中使用了 extends。(PPT第5页)"
 },
 {
  "id": "pf045",
  "book": "oop",
  "type": "fill",
  "source": "课件5.20",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ ();  // 调用父类构造",
  "options": [
   "this(",
   "base(",
   "parent(",
   "super("
  ],
  "answer": 3,
  "explain": "课件课件5.20：PPT 案例代码中使用了 super(。(PPT第20页)"
 },
 {
  "id": "pf046",
  "book": "oop",
  "type": "fill",
  "source": "课件5.45",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ ch12;",
  "options": [
   "import",
   "class",
   "package",
   "public"
  ],
  "answer": 2,
  "explain": "课件课件5.45：PPT 案例代码中使用了 package。(PPT第45页)"
 },
 {
  "id": "pf047",
  "book": "gui",
  "type": "fill",
  "source": "例12-1",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "TestJFrame1",
   "interface",
   "abstract",
   "void"
  ],
  "answer": 0,
  "explain": "课件例12-1：PPT 案例代码中使用了 TestJFrame1。(PPT第11页)"
 },
 {
  "id": "pf048",
  "book": "gui",
  "type": "fill",
  "source": "例12-1",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public static void ___ (String[] args)",
  "options": [
   "run",
   "init",
   "main",
   "start"
  ],
  "answer": 2,
  "explain": "课件例12-1：PPT 案例代码中使用了 main。(PPT第11页)"
 },
 {
  "id": "pf049",
  "book": "gui",
  "type": "fill",
  "source": "例12-1",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ JFrame(\"窗口\");",
  "options": [
   "make",
   "create",
   "instance",
   "new"
  ],
  "answer": 3,
  "explain": "课件例12-1：PPT 案例代码中使用了 new。(PPT第11页)"
 },
 {
  "id": "pf050",
  "book": "gui",
  "type": "fill",
  "source": "例12-1",
  "prompt": "补全课件案例中的关键代码。",
  "code": "JFrame.___",
  "options": [
   "HIDE_ON_CLOSE",
   "EXIT_ON_CLOSE",
   "EXIT_ON_CLOSE",
   "DISPOSE_ON_CLOSE"
  ],
  "answer": 2,
  "explain": "课件例12-1：PPT 案例代码中使用了 EXIT_ON_CLOSE。(PPT第11页)"
 },
 {
  "id": "pf051",
  "book": "gui",
  "type": "fill",
  "source": "例12-1",
  "prompt": "补全课件案例中的关键代码。",
  "code": "f.___ (true);",
  "options": [
   "setVisible",
   "setLocation",
   "setTitle",
   "setSize"
  ],
  "answer": 0,
  "explain": "课件例12-1：PPT 案例代码中使用了 setVisible。(PPT第11页)"
 },
 {
  "id": "pf052",
  "book": "gui",
  "type": "fill",
  "source": "例12-1",
  "prompt": "补全课件案例中的关键代码。",
  "code": "f.___ (300,200);",
  "options": [
   "setLocation",
   "setBounds",
   "setVisible",
   "setSize"
  ],
  "answer": 3,
  "explain": "课件例12-1：PPT 案例代码中使用了 setSize。(PPT第11页)"
 },
 {
  "id": "pf053",
  "book": "gui",
  "type": "fill",
  "source": "例12-1",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ ch12;",
  "options": [
   "public",
   "import",
   "class",
   "package"
  ],
  "answer": 3,
  "explain": "课件例12-1：PPT 案例代码中使用了 package。(PPT第11页)"
 },
 {
  "id": "pf054",
  "book": "gui",
  "type": "fill",
  "source": "例12-1",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ javax.swing.*;",
  "options": [
   "using",
   "import",
   "include",
   "package"
  ],
  "answer": 1,
  "explain": "课件例12-1：PPT 案例代码中使用了 import。(PPT第11页)"
 },
 {
  "id": "pf055",
  "book": "gui",
  "type": "fill",
  "source": "例12-1",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public ___ int count;",
  "options": [
   "void",
   "static",
   "final",
   "new"
  ],
  "answer": 1,
  "explain": "课件例12-1：PPT 案例代码中使用了 static。(PPT第11页)"
 },
 {
  "id": "pf056",
  "book": "gui",
  "type": "fill",
  "source": "例12-1",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ class Test {}",
  "options": [
   "private",
   "protected",
   "static",
   "public"
  ],
  "answer": 3,
  "explain": "课件例12-1：PPT 案例代码中使用了 public。(PPT第11页)"
 },
 {
  "id": "pf057",
  "book": "gui",
  "type": "fill",
  "source": "例12-2",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "abstract",
   "interface",
   "void",
   "TestJFrame2"
  ],
  "answer": 3,
  "explain": "课件例12-2：PPT 案例代码中使用了 TestJFrame2。(PPT第12页)"
 },
 {
  "id": "pf058",
  "book": "gui",
  "type": "fill",
  "source": "例12-2",
  "prompt": "补全课件案例中的关键代码。",
  "code": "class Sub ___ Super",
  "options": [
   "implements",
   "new",
   "super",
   "extends"
  ],
  "answer": 3,
  "explain": "课件例12-2：PPT 案例代码中使用了 extends。(PPT第12页)"
 },
 {
  "id": "pf059",
  "book": "gui",
  "type": "fill",
  "source": "例12-2",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ ();  // 调用父类构造",
  "options": [
   "this(",
   "parent(",
   "super(",
   "base("
  ],
  "answer": 2,
  "explain": "课件例12-2：PPT 案例代码中使用了 super(。(PPT第12页)"
 },
 {
  "id": "pf060",
  "book": "gui",
  "type": "fill",
  "source": "例12-2",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ name = \"Tom\";",
  "options": [
   "me.",
   "self.",
   "this.",
   "super."
  ],
  "answer": 2,
  "explain": "课件例12-2：PPT 案例代码中使用了 this.。(PPT第12页)"
 },
 {
  "id": "pf061",
  "book": "gui",
  "type": "fill",
  "source": "例12-2",
  "prompt": "补全课件案例中的关键代码。",
  "code": "f.___ (200,200,300,200);",
  "options": [
   "setVisible",
   "setLocation",
   "setSize",
   "setBounds"
  ],
  "answer": 3,
  "explain": "课件例12-2：PPT 案例代码中使用了 setBounds。(PPT第12页)"
 },
 {
  "id": "pf062",
  "book": "gui",
  "type": "fill",
  "source": "例12-2",
  "prompt": "补全课件案例中的关键代码。",
  "code": "this.___ ().setBackground(...)",
  "options": [
   "getContentPane",
   "getPane",
   "getFrame",
   "getPanel"
  ],
  "answer": 0,
  "explain": "课件例12-2：PPT 案例代码中使用了 getContentPane。(PPT第12页)"
 },
 {
  "id": "pf063",
  "book": "gui",
  "type": "fill",
  "source": "课件12.15",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "abstract",
   "interface",
   "TestPanel",
   "void"
  ],
  "answer": 2,
  "explain": "课件课件12.15：PPT 案例代码中使用了 TestPanel。(PPT第15页)"
 },
 {
  "id": "pf064",
  "book": "gui",
  "type": "fill",
  "source": "课件12.15",
  "prompt": "补全课件案例中的关键代码。",
  "code": "JPanel p = new ___();",
  "options": [
   "JPanel",
   "JLabel",
   "JButton",
   "JFrame"
  ],
  "answer": 0,
  "explain": "课件课件12.15：PPT 案例代码中使用了 JPanel。(PPT第15页)"
 },
 {
  "id": "pf065",
  "book": "gui",
  "type": "fill",
  "source": "课件12.15",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ btn = new JButton(\"OK\");",
  "options": [
   "JTextField",
   "JPanel",
   "JButton",
   "JLabel"
  ],
  "answer": 2,
  "explain": "课件课件12.15：PPT 案例代码中使用了 JButton。(PPT第15页)"
 },
 {
  "id": "pf066",
  "book": "gui",
  "type": "fill",
  "source": "课件12.15",
  "prompt": "补全课件案例中的关键代码。",
  "code": "panel.___ (btn);",
  "options": [
   "set",
   "put",
   "remove",
   "add"
  ],
  "answer": 3,
  "explain": "课件课件12.15：PPT 案例代码中使用了 add。(PPT第15页)"
 },
 {
  "id": "pf067",
  "book": "gui",
  "type": "fill",
  "source": "例12-3",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "void",
   "TestJScrollPane",
   "abstract",
   "interface"
  ],
  "answer": 1,
  "explain": "课件例12-3：PPT 案例代码中使用了 TestJScrollPane。(PPT第18页)"
 },
 {
  "id": "pf068",
  "book": "gui",
  "type": "fill",
  "source": "课件12.22",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ lbl = new JLabel(\"Hi\");",
  "options": [
   "JButton",
   "JLabel",
   "JTextField",
   "JPanel"
  ],
  "answer": 1,
  "explain": "课件课件12.22：PPT 案例代码中使用了 JLabel。(PPT第22页)"
 },
 {
  "id": "pf069",
  "book": "gui",
  "type": "fill",
  "source": "例12-4",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ tf = new JTextField();",
  "options": [
   "JLabel",
   "JTextField",
   "JTextArea",
   "JButton"
  ],
  "answer": 1,
  "explain": "课件例12-4：PPT 案例代码中使用了 JTextField。(PPT第26页)"
 },
 {
  "id": "pf070",
  "book": "gui",
  "type": "fill",
  "source": "例12-4-",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "TestComponent1",
   "void",
   "interface",
   "abstract"
  ],
  "answer": 0,
  "explain": "课件例12-4-：PPT 案例代码中使用了 TestComponent1。(PPT第27页)"
 },
 {
  "id": "pf071",
  "book": "gui",
  "type": "fill",
  "source": "例12-5",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "abstract",
   "interface",
   "TestButtonGroup",
   "void"
  ],
  "answer": 2,
  "explain": "课件例12-5：PPT 案例代码中使用了 TestButtonGroup。(PPT第33页)"
 },
 {
  "id": "pf072",
  "book": "gui",
  "type": "fill",
  "source": "例12-6",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "abstract",
   "void",
   "interface",
   "TestJComboBox"
  ],
  "answer": 3,
  "explain": "课件例12-6：PPT 案例代码中使用了 TestJComboBox。(PPT第38页)"
 },
 {
  "id": "pf073",
  "book": "gui",
  "type": "fill",
  "source": "例12-7",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "void",
   "interface",
   "TestFlowLayout",
   "abstract"
  ],
  "answer": 2,
  "explain": "课件例12-7：PPT 案例代码中使用了 TestFlowLayout。(PPT第41页)"
 },
 {
  "id": "pf074",
  "book": "gui",
  "type": "fill",
  "source": "例12-7",
  "prompt": "补全课件案例中的关键代码。",
  "code": "setLayout(new ___())",
  "options": [
   "GridLayout",
   "CardLayout",
   "FlowLayout",
   "BorderLayout"
  ],
  "answer": 2,
  "explain": "课件例12-7：PPT 案例代码中使用了 FlowLayout。(PPT第41页)"
 },
 {
  "id": "pf075",
  "book": "gui",
  "type": "fill",
  "source": "例12-8",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "abstract",
   "TestBorderLayout1",
   "void",
   "interface"
  ],
  "answer": 1,
  "explain": "课件例12-8：PPT 案例代码中使用了 TestBorderLayout1。(PPT第43页)"
 },
 {
  "id": "pf076",
  "book": "gui",
  "type": "fill",
  "source": "例12-8",
  "prompt": "补全课件案例中的关键代码。",
  "code": "setLayout(new ___())",
  "options": [
   "BorderLayout",
   "GridLayout",
   "FlowLayout",
   "CardLayout"
  ],
  "answer": 0,
  "explain": "课件例12-8：PPT 案例代码中使用了 BorderLayout。(PPT第43页)"
 },
 {
  "id": "pf077",
  "book": "gui",
  "type": "fill",
  "source": "例12-9",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "void",
   "TestBorderLayout2",
   "interface",
   "abstract"
  ],
  "answer": 1,
  "explain": "课件例12-9：PPT 案例代码中使用了 TestBorderLayout2。(PPT第44页)"
 },
 {
  "id": "pf078",
  "book": "gui",
  "type": "fill",
  "source": "例12-10",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "TestCardLayout",
   "void",
   "interface",
   "abstract"
  ],
  "answer": 0,
  "explain": "课件例12-10：PPT 案例代码中使用了 TestCardLayout。(PPT第49页)"
 },
 {
  "id": "pf079",
  "book": "gui",
  "type": "fill",
  "source": "例12-11",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "interface",
   "void",
   "TestBoxLayout2",
   "abstract"
  ],
  "answer": 2,
  "explain": "课件例12-11：PPT 案例代码中使用了 TestBoxLayout2。(PPT第54页)"
 },
 {
  "id": "pf080",
  "book": "gui",
  "type": "fill",
  "source": "例12-12",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "TestBoxLayout3",
   "interface",
   "void",
   "abstract"
  ],
  "answer": 0,
  "explain": "课件例12-12：PPT 案例代码中使用了 TestBoxLayout3。(PPT第56页)"
 },
 {
  "id": "pf081",
  "book": "gui",
  "type": "fill",
  "source": "例12-13",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "abstract",
   "interface",
   "TestListener1",
   "void"
  ],
  "answer": 2,
  "explain": "课件例12-13：PPT 案例代码中使用了 TestListener1。(PPT第66页)"
 },
 {
  "id": "pf082",
  "book": "gui",
  "type": "fill",
  "source": "例12-13",
  "prompt": "补全课件案例中的关键代码。",
  "code": "class A ___ Runnable",
  "options": [
   "implements",
   "super",
   "extends",
   "with"
  ],
  "answer": 0,
  "explain": "课件例12-13：PPT 案例代码中使用了 implements。(PPT第66页)"
 },
 {
  "id": "pf083",
  "book": "gui",
  "type": "fill",
  "source": "例12-13",
  "prompt": "补全课件案例中的关键代码。",
  "code": "btn.___ (this);",
  "options": [
   "addKeyListener",
   "addMouseListener",
   "setListener",
   "addActionListener"
  ],
  "answer": 3,
  "explain": "课件例12-13：PPT 案例代码中使用了 addActionListener。(PPT第66页)"
 },
 {
  "id": "pf084",
  "book": "gui",
  "type": "fill",
  "source": "例12-14",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "interface",
   "void",
   "abstract",
   "TestListener2"
  ],
  "answer": 3,
  "explain": "课件例12-14：PPT 案例代码中使用了 TestListener2。(PPT第68页)"
 },
 {
  "id": "pf085",
  "book": "gui",
  "type": "fill",
  "source": "例12-15",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "abstract",
   "interface",
   "void",
   "TestListener3"
  ],
  "answer": 3,
  "explain": "课件例12-15：PPT 案例代码中使用了 TestListener3。(PPT第69页)"
 },
 {
  "id": "pf086",
  "book": "gui",
  "type": "fill",
  "source": "例12-16",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "abstract",
   "CopyText1",
   "interface",
   "void"
  ],
  "answer": 1,
  "explain": "课件例12-16：PPT 案例代码中使用了 CopyText1。(PPT第72页)"
 },
 {
  "id": "pf087",
  "book": "gui",
  "type": "fill",
  "source": "例12-16",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ s = \"Hi\";",
  "options": [
   "String",
   "char",
   "int",
   "double"
  ],
  "answer": 0,
  "explain": "课件例12-16：PPT 案例代码中使用了 String。(PPT第73页)"
 },
 {
  "id": "pf088",
  "book": "gui",
  "type": "fill",
  "source": "例12-17",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "void",
   "abstract",
   "CopyText2",
   "interface"
  ],
  "answer": 2,
  "explain": "课件例12-17：PPT 案例代码中使用了 CopyText2。(PPT第75页)"
 },
 {
  "id": "pf089",
  "book": "gui",
  "type": "fill",
  "source": "例12-22",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "interface",
   "void",
   "abstract",
   "TestJMenu"
  ],
  "answer": 3,
  "explain": "课件例12-22：PPT 案例代码中使用了 TestJMenu。(PPT第87页)"
 },
 {
  "id": "pf090",
  "book": "gui",
  "type": "fill",
  "source": "例12-22",
  "prompt": "补全课件案例中的关键代码。",
  "code": "JFrame.___",
  "options": [
   "EXIT_ON_CLOSE",
   "DISPOSE_ON_CLOSE",
   "DISPOSE_ON_CLOSE",
   "HIDE_ON_CLOSE"
  ],
  "answer": 2,
  "explain": "课件例12-22：PPT 案例代码中使用了 DISPOSE_ON_CLOSE。(PPT第87页)"
 },
 {
  "id": "pf091",
  "book": "gui",
  "type": "fill",
  "source": "例12-23",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "interface",
   "abstract",
   "TestJDialog",
   "void"
  ],
  "answer": 2,
  "explain": "课件例12-23：PPT 案例代码中使用了 TestJDialog。(PPT第90页)"
 },
 {
  "id": "pf092",
  "book": "gui",
  "type": "fill",
  "source": "例12-24",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "void",
   "abstract",
   "TestInputDialog",
   "interface"
  ],
  "answer": 2,
  "explain": "课件例12-24：PPT 案例代码中使用了 TestInputDialog。(PPT第96页)"
 },
 {
  "id": "pf093",
  "book": "gui",
  "type": "fill",
  "source": "例12-24",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ num = 3.14;",
  "options": [
   "int",
   "double",
   "String",
   "char"
  ],
  "answer": 1,
  "explain": "课件例12-24：PPT 案例代码中使用了 double。(PPT第97页)"
 },
 {
  "id": "pf094",
  "book": "gui",
  "type": "fill",
  "source": "例12-25",
  "prompt": "补全课件案例中的关键代码。",
  "code": "public class ___ {",
  "options": [
   "abstract",
   "void",
   "interface",
   "TestFileDialog"
  ],
  "answer": 3,
  "explain": "课件例12-25：PPT 案例代码中使用了 TestFileDialog。(PPT第100页)"
 },
 {
  "id": "pf095",
  "book": "gui",
  "type": "fill",
  "source": "例12-25",
  "prompt": "补全课件案例中的关键代码。",
  "code": "___ num = 100;",
  "options": [
   "int",
   "String",
   "double",
   "char"
  ],
  "answer": 0,
  "explain": "课件例12-25：PPT 案例代码中使用了 int。(PPT第102页)"
 },
 {
  "id": "pk096",
  "book": "basic",
  "type": "choice",
  "source": "课件·java_company",
  "prompt": "Java 语言最初由哪家公司开发？",
  "code": "",
  "options": [
   "IBM",
   "Google",
   "Sun Microsystems",
   "Microsoft"
  ],
  "answer": 2,
  "explain": "课件 ch01/ch02 知识点：Sun Microsystems（PPT ch01/ch02）"
 },
 {
  "id": "pk097",
  "book": "basic",
  "type": "choice",
  "source": "课件·java_creator",
  "prompt": "Java 语言的主导设计者被称为？",
  "code": "",
  "options": [
   "Bjarne Stroustrup",
   "James Gosling",
   "Dennis Ritchie",
   "Guido van Rossum"
  ],
  "answer": 1,
  "explain": "课件 ch01/ch02 知识点：James Gosling（PPT ch01/ch02）"
 },
 {
  "id": "pk098",
  "book": "basic",
  "type": "choice",
  "source": "课件·java_feature",
  "prompt": "Java 最突出的特性是？",
  "code": "",
  "options": [
   "直接操作内存",
   "编译速度最快",
   "仅支持面向过程",
   "平台无关性（跨平台）"
  ],
  "answer": 3,
  "explain": "课件 ch01/ch02 知识点：平台无关性（跨平台）（PPT ch01/ch02）"
 },
 {
  "id": "pk099",
  "book": "basic",
  "type": "choice",
  "source": "课件·jvm",
  "prompt": "Java 实现跨平台的关键机制是？",
  "code": "",
  "options": [
   "编译器",
   "Java 虚拟机（JVM）",
   "操作系统API",
   "解释器直接执行"
  ],
  "answer": 1,
  "explain": "课件 ch01/ch02 知识点：Java 虚拟机（JVM）（PPT ch01/ch02）"
 },
 {
  "id": "pk100",
  "book": "basic",
  "type": "choice",
  "source": "课件·main_entry",
  "prompt": "Java 应用程序的入口方法是？",
  "code": "",
  "options": [
   "main 方法",
   "start",
   "run",
   "init"
  ],
  "answer": 0,
  "explain": "课件 ch01/ch02 知识点：main 方法（PPT ch01/ch02）"
 },
 {
  "id": "pk101",
  "book": "basic",
  "type": "choice",
  "source": "课件·class_decl",
  "prompt": "声明类使用的关键字是？",
  "code": "",
  "options": [
   "enum",
   "class",
   "interface",
   "struct"
  ],
  "answer": 1,
  "explain": "课件 ch01/ch02 知识点：class（PPT ch01/ch02）"
 },
 {
  "id": "pk102",
  "book": "basic",
  "type": "choice",
  "source": "课件·source_ext",
  "prompt": "Java 源文件的扩展名是？",
  "code": "",
  "options": [
   ".jar",
   ".class",
   ".java",
   ".exe"
  ],
  "answer": 2,
  "explain": "课件 ch01/ch02 知识点：.java（PPT ch01/ch02）"
 },
 {
  "id": "pk103",
  "book": "basic",
  "type": "choice",
  "source": "课件·bytecode_ext",
  "prompt": "Java 字节码文件的扩展名是？",
  "code": "",
  "options": [
   ".obj",
   ".class",
   ".java",
   ".exe"
  ],
  "answer": 1,
  "explain": "课件 ch01/ch02 知识点：.class（PPT ch01/ch02）"
 },
 {
  "id": "pk104",
  "book": "basic",
  "type": "choice",
  "source": "课件·auto_cast",
  "prompt": "int 赋值给 double 变量发生？",
  "code": "",
  "options": [
   "强制类型转换",
   "自动类型转换",
   "精度丢失异常",
   "编译错误"
  ],
  "answer": 1,
  "explain": "课件 ch01/ch02 知识点：自动类型转换（PPT ch01/ch02）"
 },
 {
  "id": "pk105",
  "book": "basic",
  "type": "choice",
  "source": "课件·force_cast",
  "prompt": "double 转换为 int 需要？",
  "code": "",
  "options": [
   "强制类型转换 (int)",
   "无法转换",
   "直接赋值",
   "自动转换"
  ],
  "answer": 0,
  "explain": "课件 ch01/ch02 知识点：强制类型转换 (int)（PPT ch01/ch02）"
 },
 {
  "id": "pk106",
  "book": "basic",
  "type": "choice",
  "source": "课件·primitive",
  "prompt": "下列属于基本数据类型的是？",
  "code": "",
  "options": [
   "Object",
   "int",
   "数组",
   "String"
  ],
  "answer": 1,
  "explain": "课件 ch01/ch02 知识点：int（PPT ch01/ch02）"
 },
 {
  "id": "pk107",
  "book": "basic",
  "type": "choice",
  "source": "课件·reference",
  "prompt": "下列属于引用数据类型的是？",
  "code": "",
  "options": [
   "String",
   "int",
   "double",
   "char"
  ],
  "answer": 0,
  "explain": "课件 ch01/ch02 知识点：String（PPT ch01/ch02）"
 },
 {
  "id": "pk108",
  "book": "basic",
  "type": "choice",
  "source": "课件·logical_and",
  "prompt": "Java 中逻辑与运算符是？",
  "code": "",
  "options": [
   "&&",
   "&",
   "!",
   "||"
  ],
  "answer": 0,
  "explain": "课件 ch01/ch02 知识点：&&（PPT ch01/ch02）"
 },
 {
  "id": "pk109",
  "book": "basic",
  "type": "choice",
  "source": "课件·logical_or",
  "prompt": "Java 中逻辑或运算符是？",
  "code": "",
  "options": [
   "&&",
   "&",
   "||",
   "!"
  ],
  "answer": 2,
  "explain": "课件 ch01/ch02 知识点：||（PPT ch01/ch02）"
 },
 {
  "id": "pk110",
  "book": "basic",
  "type": "choice",
  "source": "课件·logical_not",
  "prompt": "Java 中逻辑非运算符是？",
  "code": "",
  "options": [
   "&",
   "&&",
   "||",
   "!"
  ],
  "answer": 3,
  "explain": "课件 ch01/ch02 知识点：!（PPT ch01/ch02）"
 },
 {
  "id": "pk111",
  "book": "basic",
  "type": "choice",
  "source": "课件·ternary",
  "prompt": "Java 中三目条件运算符是？",
  "code": "",
  "options": [
   "??",
   "&&",
   "||",
   "? :"
  ],
  "answer": 3,
  "explain": "课件 ch01/ch02 知识点：? :（PPT ch01/ch02）"
 },
 {
  "id": "pk112",
  "book": "basic",
  "type": "choice",
  "source": "课件·increment",
  "prompt": "语句 i++ 的作用是？",
  "code": "",
  "options": [
   "i 加 2",
   "i 的值减 1",
   "不改变 i",
   "i 的值加 1"
  ],
  "answer": 3,
  "explain": "课件 ch01/ch02 知识点：i 的值加 1（PPT ch01/ch02）"
 },
 {
  "id": "pk113",
  "book": "basic",
  "type": "choice",
  "source": "课件·relational_equal",
  "prompt": "判断两个值相等应使用？",
  "code": "",
  "options": [
   "==",
   "!=",
   "eq",
   "="
  ],
  "answer": 0,
  "explain": "课件 ch01/ch02 知识点：==（PPT ch01/ch02）"
 },
 {
  "id": "pk114",
  "book": "basic",
  "type": "choice",
  "source": "课件·string_equal",
  "prompt": "比较两个字符串内容是否相等应使用？",
  "code": "",
  "options": [
   "compare",
   "equals() 方法",
   "!=",
   "=="
  ],
  "answer": 1,
  "explain": "课件 ch01/ch02 知识点：equals() 方法（PPT ch01/ch02）"
 },
 {
  "id": "pk115",
  "book": "basic",
  "type": "choice",
  "source": "课件·bit_shift",
  "prompt": "表达式 x << 2 表示？",
  "code": "",
  "options": [
   "x 左移 2 位",
   "x 加 2",
   "x 乘以 2",
   "x 除以 2"
  ],
  "answer": 0,
  "explain": "课件 ch01/ch02 知识点：x 左移 2 位（PPT ch01/ch02）"
 },
 {
  "id": "pk116",
  "book": "basic",
  "type": "choice",
  "source": "课件·assignment_plus",
  "prompt": "语句 b1 += b2 等价于？",
  "code": "",
  "options": [
   "b1 = b1 - b2",
   "b1 = b1 + b2",
   "b1 = b2",
   "b1 + b2"
  ],
  "answer": 1,
  "explain": "课件 ch01/ch02 知识点：b1 = b1 + b2（PPT ch01/ch02）"
 },
 {
  "id": "pk117",
  "book": "basic",
  "type": "choice",
  "source": "课件·comment",
  "prompt": "Java 中单行注释的符号是？",
  "code": "",
  "options": [
   "//",
   "/*",
   "--",
   "#"
  ],
  "answer": 0,
  "explain": "课件 ch01/ch02 知识点：//（PPT ch01/ch02）"
 },
 {
  "id": "pk118",
  "book": "basic",
  "type": "choice",
  "source": "课件·identifier",
  "prompt": "Java 标识符不能以什么开头？",
  "code": "",
  "options": [
   "数字",
   "下划线",
   "字母",
   "$"
  ],
  "answer": 0,
  "explain": "课件 ch01/ch02 知识点：数字（PPT ch01/ch02）"
 },
 {
  "id": "pk119",
  "book": "basic",
  "type": "choice",
  "source": "课件·constant",
  "prompt": "声明常量使用哪个关键字？",
  "code": "",
  "options": [
   "static",
   "var",
   "const",
   "final"
  ],
  "answer": 3,
  "explain": "课件 ch01/ch02 知识点：final（PPT ch01/ch02）"
 },
 {
  "id": "pk120",
  "book": "oop",
  "type": "choice",
  "source": "课件·oop_core",
  "prompt": "面向对象程序设计的核心思想是？",
  "code": "",
  "options": [
   "自顶向下分解功能",
   "将数据和行为封装到对象中",
   "面向过程",
   "只用函数实现"
  ],
  "answer": 1,
  "explain": "课件 ch04/ch05 知识点：将数据和行为封装到对象中（PPT ch04/ch05）"
 },
 {
  "id": "pk121",
  "book": "oop",
  "type": "choice",
  "source": "课件·oop_basic",
  "prompt": "面向对象的基本思想使用哪些概念？",
  "code": "",
  "options": [
   "函数、变量、数组",
   "顺序、分支、循环",
   "对象、类、继承、封装、多态",
   "指针、结构、内存"
  ],
  "answer": 2,
  "explain": "课件 ch04/ch05 知识点：对象、类、继承、封装、多态（PPT ch04/ch05）"
 },
 {
  "id": "pk122",
  "book": "oop",
  "type": "choice",
  "source": "课件·encapsulation",
  "prompt": "封装指的是？",
  "code": "",
  "options": [
   "把类拆成多个函数",
   "继承父类",
   "只定义变量",
   "将数据和对数据的操作封装在一起"
  ],
  "answer": 3,
  "explain": "课件 ch04/ch05 知识点：将数据和对数据的操作封装在一起（PPT ch04/ch05）"
 },
 {
  "id": "pk123",
  "book": "oop",
  "type": "choice",
  "source": "课件·inheritance",
  "prompt": "继承指的是？",
  "code": "",
  "options": [
   "方法调用方法",
   "子类继承父类的属性和方法",
   "对象包含对象",
   "类复制对象"
  ],
  "answer": 1,
  "explain": "课件 ch04/ch05 知识点：子类继承父类的属性和方法（PPT ch04/ch05）"
 },
 {
  "id": "pk124",
  "book": "oop",
  "type": "choice",
  "source": "课件·polymorphism",
  "prompt": "多态指的是？",
  "code": "",
  "options": [
   "一个类只能有一个对象",
   "方法不能重名",
   "同一操作作用于不同对象有不同解释",
   "只能继承一次"
  ],
  "answer": 2,
  "explain": "课件 ch04/ch05 知识点：同一操作作用于不同对象有不同解释（PPT ch04/ch05）"
 },
 {
  "id": "pk125",
  "book": "oop",
  "type": "choice",
  "source": "课件·class_def",
  "prompt": "类是？",
  "code": "",
  "options": [
   "一个具体的对象",
   "一个方法",
   "自定义数据类型，封装属性和方法",
   "一个变量"
  ],
  "answer": 2,
  "explain": "课件 ch04/ch05 知识点：自定义数据类型，封装属性和方法（PPT ch04/ch05）"
 },
 {
  "id": "pk126",
  "book": "oop",
  "type": "choice",
  "source": "课件·object_def",
  "prompt": "对象是？",
  "code": "",
  "options": [
   "数据类型",
   "类的声明",
   "类的具体化（实例）",
   "方法的集合"
  ],
  "answer": 2,
  "explain": "课件 ch04/ch05 知识点：类的具体化（实例）（PPT ch04/ch05）"
 },
 {
  "id": "pk127",
  "book": "oop",
  "type": "choice",
  "source": "课件·class_create",
  "prompt": "由类生成对象的过程称为？",
  "code": "",
  "options": [
   "实例化",
   "继承",
   "封装",
   "重载"
  ],
  "answer": 0,
  "explain": "课件 ch04/ch05 知识点：实例化（PPT ch04/ch05）"
 },
 {
  "id": "pk128",
  "book": "oop",
  "type": "choice",
  "source": "课件·member_var",
  "prompt": "成员变量用于？",
  "code": "",
  "options": [
   "控制程序流程",
   "定义类的方法",
   "继承父类",
   "存储对象的状态信息"
  ],
  "answer": 3,
  "explain": "课件 ch04/ch05 知识点：存储对象的状态信息（PPT ch04/ch05）"
 },
 {
  "id": "pk129",
  "book": "oop",
  "type": "choice",
  "source": "课件·member_method",
  "prompt": "成员方法用于？",
  "code": "",
  "options": [
   "创建对象",
   "定义类的行为和功能",
   "存储数据",
   "声明变量"
  ],
  "answer": 1,
  "explain": "课件 ch04/ch05 知识点：定义类的行为和功能（PPT ch04/ch05）"
 },
 {
  "id": "pk130",
  "book": "oop",
  "type": "choice",
  "source": "课件·var_default_int",
  "prompt": "成员变量未初始化时 int 默认值是？",
  "code": "",
  "options": [
   "-1",
   "0",
   "1",
   "null"
  ],
  "answer": 1,
  "explain": "课件 ch04/ch05 知识点：0（PPT ch04/ch05）"
 },
 {
  "id": "pk131",
  "book": "oop",
  "type": "choice",
  "source": "课件·var_default_bool",
  "prompt": "boolean 类型成员变量默认值是？",
  "code": "",
  "options": [
   "0",
   "true",
   "null",
   "false"
  ],
  "answer": 3,
  "explain": "课件 ch04/ch05 知识点：false（PPT ch04/ch05）"
 },
 {
  "id": "pk132",
  "book": "oop",
  "type": "choice",
  "source": "课件·access_public",
  "prompt": "public 修饰的成员？",
  "code": "",
  "options": [
   "仅子类",
   "任何地方均可访问",
   "仅同包",
   "仅类内部"
  ],
  "answer": 1,
  "explain": "课件 ch04/ch05 知识点：任何地方均可访问（PPT ch04/ch05）"
 },
 {
  "id": "pk133",
  "book": "oop",
  "type": "choice",
  "source": "课件·access_private",
  "prompt": "private 修饰的成员？",
  "code": "",
  "options": [
   "任何地方",
   "仅子类",
   "只能在类内部访问",
   "仅同包"
  ],
  "answer": 2,
  "explain": "课件 ch04/ch05 知识点：只能在类内部访问（PPT ch04/ch05）"
 },
 {
  "id": "pk134",
  "book": "oop",
  "type": "choice",
  "source": "课件·access_protected",
  "prompt": "protected 修饰的成员？",
  "code": "",
  "options": [
   "同包及子类可访问",
   "任何地方",
   "仅类内部",
   "仅子类"
  ],
  "answer": 0,
  "explain": "课件 ch04/ch05 知识点：同包及子类可访问（PPT ch04/ch05）"
 },
 {
  "id": "pk135",
  "book": "oop",
  "type": "choice",
  "source": "课件·overload",
  "prompt": "方法重载的条件是？",
  "code": "",
  "options": [
   "仅返回值不同",
   "方法名不同参数相同",
   "必须在不同类中",
   "同一类中方法名相同、参数列表不同"
  ],
  "answer": 3,
  "explain": "课件 ch04/ch05 知识点：同一类中方法名相同、参数列表不同（PPT ch04/ch05）"
 },
 {
  "id": "pk136",
  "book": "oop",
  "type": "choice",
  "source": "课件·constructor",
  "prompt": "构造方法的特点是？",
  "code": "",
  "options": [
   "方法名与类名相同且无返回值类型",
   "用 new 定义",
   "方法名任意",
   "必须有返回值"
  ],
  "answer": 0,
  "explain": "课件 ch04/ch05 知识点：方法名与类名相同且无返回值类型（PPT ch04/ch05）"
 },
 {
  "id": "pk137",
  "book": "oop",
  "type": "choice",
  "source": "课件·constructor_call",
  "prompt": "创建对象时自动调用的是？",
  "code": "",
  "options": [
   "成员方法",
   "main 方法",
   "构造方法",
   "静态块"
  ],
  "answer": 2,
  "explain": "课件 ch04/ch05 知识点：构造方法（PPT ch04/ch05）"
 },
 {
  "id": "pk138",
  "book": "oop",
  "type": "choice",
  "source": "课件·this_kw",
  "prompt": "this 关键字表示？",
  "code": "",
  "options": [
   "当前对象",
   "类本身",
   "子类对象",
   "父类对象"
  ],
  "answer": 0,
  "explain": "课件 ch04/ch05 知识点：当前对象（PPT ch04/ch05）"
 },
 {
  "id": "pk139",
  "book": "oop",
  "type": "choice",
  "source": "课件·super_kw",
  "prompt": "super 关键字用于？",
  "code": "",
  "options": [
   "声明父类",
   "创建对象",
   "访问父类成员",
   "访问当前对象"
  ],
  "answer": 2,
  "explain": "课件 ch04/ch05 知识点：访问父类成员（PPT ch04/ch05）"
 },
 {
  "id": "pk140",
  "book": "oop",
  "type": "choice",
  "source": "课件·inherit_kw",
  "prompt": "实现继承使用的关键字是？",
  "code": "",
  "options": [
   "implements",
   "this",
   "extends",
   "super"
  ],
  "answer": 2,
  "explain": "课件 ch04/ch05 知识点：extends（PPT ch04/ch05）"
 },
 {
  "id": "pk141",
  "book": "oop",
  "type": "choice",
  "source": "课件·implement_kw",
  "prompt": "实现接口使用的关键字是？",
  "code": "",
  "options": [
   "this",
   "extends",
   "implements",
   "super"
  ],
  "answer": 2,
  "explain": "课件 ch04/ch05 知识点：implements（PPT ch04/ch05）"
 },
 {
  "id": "pk142",
  "book": "oop",
  "type": "choice",
  "source": "课件·single_inherit",
  "prompt": "Java 中类继承的特点是？",
  "code": "",
  "options": [
   "可以继承多个父类",
   "一个类只能继承一个父类",
   "不能继承",
   "必须继承两个"
  ],
  "answer": 1,
  "explain": "课件 ch04/ch05 知识点：一个类只能继承一个父类（PPT ch04/ch05）"
 },
 {
  "id": "pk143",
  "book": "oop",
  "type": "choice",
  "source": "课件·inherit_relation",
  "prompt": "继承关系体现为？",
  "code": "",
  "options": [
   "is-a 关系",
   "has-a 关系",
   "use-a 关系",
   "包含关系"
  ],
  "answer": 0,
  "explain": "课件 ch04/ch05 知识点：is-a 关系（PPT ch04/ch05）"
 },
 {
  "id": "pk144",
  "book": "oop",
  "type": "choice",
  "source": "课件·object_class",
  "prompt": "Java 中所有类的根父类是？",
  "code": "",
  "options": [
   "System",
   "Class",
   "Object",
   "Main"
  ],
  "answer": 2,
  "explain": "课件 ch04/ch05 知识点：Object（PPT ch04/ch05）"
 },
 {
  "id": "pk145",
  "book": "oop",
  "type": "choice",
  "source": "课件·constructor_order",
  "prompt": "子类构造方法执行时会？",
  "code": "",
  "options": [
   "先调用父类构造方法",
   "不调用父类",
   "先调用子类自己的",
   "只调用 Object"
  ],
  "answer": 0,
  "explain": "课件 ch04/ch05 知识点：先调用父类构造方法（PPT ch04/ch05）"
 },
 {
  "id": "pk146",
  "book": "oop",
  "type": "choice",
  "source": "课件·override",
  "prompt": "方法重写要求？",
  "code": "",
  "options": [
   "参数必须不同",
   "方法名必须不同",
   "必须在不同类",
   "子类方法与父类方法签名相同"
  ],
  "answer": 3,
  "explain": "课件 ch04/ch05 知识点：子类方法与父类方法签名相同（PPT ch04/ch05）"
 },
 {
  "id": "pk147",
  "book": "oop",
  "type": "choice",
  "source": "课件·override_super",
  "prompt": "子类调用父类被重写的方法用？",
  "code": "",
  "options": [
   "直接调用",
   "this.方法名()",
   "super.方法名()",
   "parent.方法名()"
  ],
  "answer": 2,
  "explain": "课件 ch04/ch05 知识点：super.方法名()（PPT ch04/ch05）"
 },
 {
  "id": "pk148",
  "book": "oop",
  "type": "choice",
  "source": "课件·static_kw",
  "prompt": "static 修饰的成员属于？",
  "code": "",
  "options": [
   "某个对象",
   "类本身",
   "子类",
   "父类"
  ],
  "answer": 1,
  "explain": "课件 ch04/ch05 知识点：类本身（PPT ch04/ch05）"
 },
 {
  "id": "pk149",
  "book": "oop",
  "type": "choice",
  "source": "课件·final_class",
  "prompt": "final 修饰的类？",
  "code": "",
  "options": [
   "可以有多个父类",
   "不能被继承",
   "是接口",
   "必须被继承"
  ],
  "answer": 1,
  "explain": "课件 ch04/ch05 知识点：不能被继承（PPT ch04/ch05）"
 },
 {
  "id": "pk150",
  "book": "oop",
  "type": "choice",
  "source": "课件·final_method",
  "prompt": "final 修饰的方法？",
  "code": "",
  "options": [
   "无返回值",
   "是静态方法",
   "不能被重写",
   "必须被重写"
  ],
  "answer": 2,
  "explain": "课件 ch04/ch05 知识点：不能被重写（PPT ch04/ch05）"
 },
 {
  "id": "pk151",
  "book": "gui",
  "type": "choice",
  "source": "课件·awt_def",
  "prompt": "AWT 是指？",
  "code": "",
  "options": [
   "一个事件类",
   "抽象窗口工具包，位于 java.awt 包",
   "一个按钮组件",
   "一种布局管理器"
  ],
  "answer": 1,
  "explain": "课件 ch12 知识点：抽象窗口工具包，位于 java.awt 包（PPT ch12）"
 },
 {
  "id": "pk152",
  "book": "gui",
  "type": "choice",
  "source": "课件·swing_def",
  "prompt": "Swing 组件？",
  "code": "",
  "options": [
   "依赖本地代码",
   "位于 java.awt 包",
   "AWT 的更新和扩展，纯 Java 实现",
   "是重量级组件"
  ],
  "answer": 2,
  "explain": "课件 ch12 知识点：AWT 的更新和扩展，纯 Java 实现（PPT ch12）"
 },
 {
  "id": "pk153",
  "book": "gui",
  "type": "choice",
  "source": "课件·awt_weight",
  "prompt": "AWT 组件被称为？",
  "code": "",
  "options": [
   "纯 Java 组件",
   "容器组件",
   "轻量级组件",
   "重量级组件"
  ],
  "answer": 3,
  "explain": "课件 ch12 知识点：重量级组件（PPT ch12）"
 },
 {
  "id": "pk154",
  "book": "gui",
  "type": "choice",
  "source": "课件·swing_weight",
  "prompt": "Swing 组件被称为？",
  "code": "",
  "options": [
   "本地组件",
   "重量级组件",
   "轻量级组件",
   "顶层容器"
  ],
  "answer": 2,
  "explain": "课件 ch12 知识点：轻量级组件（PPT ch12）"
 },
 {
  "id": "pk155",
  "book": "gui",
  "type": "choice",
  "source": "课件·swing_package",
  "prompt": "Swing 组件位于哪个包？",
  "code": "",
  "options": [
   "java.awt",
   "java.swing",
   "javax.awt",
   "javax.swing"
  ],
  "answer": 3,
  "explain": "课件 ch12 知识点：javax.swing（PPT ch12）"
 },
 {
  "id": "pk156",
  "book": "gui",
  "type": "choice",
  "source": "课件·awt_package",
  "prompt": "AWT 组件位于哪个包？",
  "code": "",
  "options": [
   "javax.swing",
   "javax.awt",
   "java.awt",
   "java.awt.swing"
  ],
  "answer": 2,
  "explain": "课件 ch12 知识点：java.awt（PPT ch12）"
 },
 {
  "id": "pk157",
  "book": "gui",
  "type": "choice",
  "source": "课件·container",
  "prompt": "Java GUI 中容器是？",
  "code": "",
  "options": [
   "可容纳组件的 Container 子类",
   "一种按钮",
   "一种布局",
   "一种事件"
  ],
  "answer": 0,
  "explain": "课件 ch12 知识点：可容纳组件的 Container 子类（PPT ch12）"
 },
 {
  "id": "pk158",
  "book": "gui",
  "type": "choice",
  "source": "课件·component",
  "prompt": "Java GUI 中组件是？",
  "code": "",
  "options": [
   "是顶层容器",
   "是布局管理器",
   "只能单独显示",
   "需要在容器中显示的元素"
  ],
  "answer": 3,
  "explain": "课件 ch12 知识点：需要在容器中显示的元素（PPT ch12）"
 },
 {
  "id": "pk159",
  "book": "gui",
  "type": "choice",
  "source": "课件·top_container",
  "prompt": "下列属于顶层容器的是？",
  "code": "",
  "options": [
   "JPanel",
   "JFrame",
   "JLabel",
   "JButton"
  ],
  "answer": 1,
  "explain": "课件 ch12 知识点：JFrame（PPT ch12）"
 },
 {
  "id": "pk160",
  "book": "gui",
  "type": "choice",
  "source": "课件·mid_container",
  "prompt": "下列属于中间容器的是？",
  "code": "",
  "options": [
   "JButton",
   "JDialog",
   "JFrame",
   "JPanel"
  ],
  "answer": 3,
  "explain": "课件 ch12 知识点：JPanel（PPT ch12）"
 },
 {
  "id": "pk161",
  "book": "gui",
  "type": "choice",
  "source": "课件·jframe_def",
  "prompt": "JFrame 是？",
  "code": "",
  "options": [
   "带标题栏和边框的顶层窗口",
   "一个布局",
   "一个按钮",
   "一个标签"
  ],
  "answer": 0,
  "explain": "课件 ch12 知识点：带标题栏和边框的顶层窗口（PPT ch12）"
 },
 {
  "id": "pk162",
  "book": "gui",
  "type": "choice",
  "source": "课件·jframe_default",
  "prompt": "JFrame 的默认布局管理器是？",
  "code": "",
  "options": [
   "FlowLayout",
   "BorderLayout",
   "null",
   "GridLayout"
  ],
  "answer": 1,
  "explain": "课件 ch12 知识点：BorderLayout（PPT ch12）"
 },
 {
  "id": "pk163",
  "book": "gui",
  "type": "choice",
  "source": "课件·jpanel_default",
  "prompt": "JPanel 的默认布局管理器是？",
  "code": "",
  "options": [
   "BorderLayout",
   "GridLayout",
   "CardLayout",
   "FlowLayout"
  ],
  "answer": 3,
  "explain": "课件 ch12 知识点：FlowLayout（PPT ch12）"
 },
 {
  "id": "pk164",
  "book": "gui",
  "type": "choice",
  "source": "课件·frame_init",
  "prompt": "新建 JFrame 默认状态是？",
  "code": "",
  "options": [
   "可见且有大小",
   "不可见且无大小",
   "可见但无大小",
   "不可见但有大小"
  ],
  "answer": 1,
  "explain": "课件 ch12 知识点：不可见且无大小（PPT ch12）"
 },
 {
  "id": "pk165",
  "book": "gui",
  "type": "choice",
  "source": "课件·show_frame",
  "prompt": "使 JFrame 可见调用？",
  "code": "",
  "options": [
   "setLocation()",
   "setTitle()",
   "setSize()",
   "setVisible(true)"
  ],
  "answer": 3,
  "explain": "课件 ch12 知识点：setVisible(true)（PPT ch12）"
 },
 {
  "id": "pk166",
  "book": "gui",
  "type": "choice",
  "source": "课件·size_frame",
  "prompt": "设置 JFrame 大小调用？",
  "code": "",
  "options": [
   "setVisible()",
   "setTitle()",
   "setLocation()",
   "setSize() 或 setBounds()"
  ],
  "answer": 3,
  "explain": "课件 ch12 知识点：setSize() 或 setBounds()（PPT ch12）"
 },
 {
  "id": "pk167",
  "book": "gui",
  "type": "choice",
  "source": "课件·close_exit",
  "prompt": "关闭窗口退出程序设置为？",
  "code": "",
  "options": [
   "HIDE_ON_CLOSE",
   "DO_NOTHING",
   "DISPOSE_ON_CLOSE",
   "EXIT_ON_CLOSE"
  ],
  "answer": 3,
  "explain": "课件 ch12 知识点：EXIT_ON_CLOSE（PPT ch12）"
 },
 {
  "id": "pk168",
  "book": "gui",
  "type": "choice",
  "source": "课件·bg_color",
  "prompt": "设置 JFrame 内容面板背景色用？",
  "code": "",
  "options": [
   "直接 setBackground()",
   "getContentPane().setBackground()",
   "repaint()",
   "setColor()"
  ],
  "answer": 1,
  "explain": "课件 ch12 知识点：getContentPane().setBackground()（PPT ch12）"
 },
 {
  "id": "pk169",
  "book": "gui",
  "type": "choice",
  "source": "课件·button_comp",
  "prompt": "表示按钮的 Swing 组件是？",
  "code": "",
  "options": [
   "JPanel",
   "JButton",
   "JTextField",
   "JLabel"
  ],
  "answer": 1,
  "explain": "课件 ch12 知识点：JButton（PPT ch12）"
 },
 {
  "id": "pk170",
  "book": "gui",
  "type": "choice",
  "source": "课件·label_comp",
  "prompt": "表示标签的 Swing 组件是？",
  "code": "",
  "options": [
   "JPanel",
   "JButton",
   "JFrame",
   "JLabel"
  ],
  "answer": 3,
  "explain": "课件 ch12 知识点：JLabel（PPT ch12）"
 },
 {
  "id": "pk171",
  "book": "gui",
  "type": "choice",
  "source": "课件·textfield",
  "prompt": "单行文本输入框是？",
  "code": "",
  "options": [
   "JButton",
   "JTextArea",
   "JTextField",
   "JLabel"
  ],
  "answer": 2,
  "explain": "课件 ch12 知识点：JTextField（PPT ch12）"
 },
 {
  "id": "pk172",
  "book": "gui",
  "type": "choice",
  "source": "课件·textarea",
  "prompt": "多行文本域是？",
  "code": "",
  "options": [
   "JTextField",
   "JLabel",
   "JButton",
   "JTextArea"
  ],
  "answer": 3,
  "explain": "课件 ch12 知识点：JTextArea（PPT ch12）"
 },
 {
  "id": "pk173",
  "book": "gui",
  "type": "choice",
  "source": "课件·dialog_comp",
  "prompt": "对话框组件是？",
  "code": "",
  "options": [
   "JDialog",
   "JFrame",
   "JButton",
   "JPanel"
  ],
  "answer": 0,
  "explain": "课件 ch12 知识点：JDialog（PPT ch12）"
 },
 {
  "id": "pk174",
  "book": "gui",
  "type": "choice",
  "source": "课件·flow_layout",
  "prompt": "FlowLayout 的排列方式是？",
  "code": "",
  "options": [
   "从左到右顺序排列，换行继续",
   "上下排列",
   "网格排列",
   "卡片叠放"
  ],
  "answer": 0,
  "explain": "课件 ch12 知识点：从左到右顺序排列，换行继续（PPT ch12）"
 },
 {
  "id": "pk175",
  "book": "gui",
  "type": "choice",
  "source": "课件·border_layout",
  "prompt": "BorderLayout 将容器分为？",
  "code": "",
  "options": [
   "上下两个区域",
   "自由定位",
   "网格若干",
   "东南西北中五个区域"
  ],
  "answer": 3,
  "explain": "课件 ch12 知识点：东南西北中五个区域（PPT ch12）"
 },
 {
  "id": "pk176",
  "book": "gui",
  "type": "choice",
  "source": "课件·grid_layout",
  "prompt": "GridLayout 将容器分为？",
  "code": "",
  "options": [
   "自由定位",
   "五个方位",
   "行列组成的网格",
   "层叠卡片"
  ],
  "answer": 2,
  "explain": "课件 ch12 知识点：行列组成的网格（PPT ch12）"
 },
 {
  "id": "pk177",
  "book": "gui",
  "type": "choice",
  "source": "课件·null_layout",
  "prompt": "setLayout(null) 表示？",
  "code": "",
  "options": [
   "使用网格布局",
   "隐藏组件",
   "取消布局管理器，使用绝对定位",
   "使用默认布局"
  ],
  "answer": 2,
  "explain": "课件 ch12 知识点：取消布局管理器，使用绝对定位（PPT ch12）"
 },
 {
  "id": "pk178",
  "book": "gui",
  "type": "choice",
  "source": "课件·event",
  "prompt": "Swing 采用什么事件处理机制？",
  "code": "",
  "options": [
   "静态方法",
   "事件监听器（Listener）",
   "全局变量",
   "轮询检查"
  ],
  "answer": 1,
  "explain": "课件 ch12 知识点：事件监听器（Listener）（PPT ch12）"
 },
 {
  "id": "pk179",
  "book": "gui",
  "type": "choice",
  "source": "课件·action_listener",
  "prompt": "按钮点击事件监听器接口是？",
  "code": "",
  "options": [
   "ActionListener",
   "KeyListener",
   "WindowListener",
   "MouseListener"
  ],
  "answer": 0,
  "explain": "课件 ch12 知识点：ActionListener（PPT ch12）"
 },
 {
  "id": "pk180",
  "book": "gui",
  "type": "choice",
  "source": "课件·add_panel",
  "prompt": "向容器添加组件调用？",
  "code": "",
  "options": [
   "put()",
   "append()",
   "add() 方法",
   "set()"
  ],
  "answer": 2,
  "explain": "课件 ch12 知识点：add() 方法（PPT ch12）"
 },
 {
  "id": "pk181",
  "book": "gui",
  "type": "choice",
  "source": "课件·repaint",
  "prompt": "重绘组件调用？",
  "code": "",
  "options": [
   "update()",
   "redraw()",
   "repaint()",
   "refresh()"
  ],
  "answer": 2,
  "explain": "课件 ch12 知识点：repaint()（PPT ch12）"
 },
 {
  "id": "pk182",
  "book": "gui",
  "type": "choice",
  "source": "课件·title",
  "prompt": "设置窗口标题调用？",
  "code": "",
  "options": [
   "setLabel()",
   "setTitle()",
   "setText()",
   "setName()"
  ],
  "answer": 1,
  "explain": "课件 ch12 知识点：setTitle()（PPT ch12）"
 },
 {
  "id": "pd183",
  "book": "basic",
  "type": "choice",
  "source": "课件1.3",
  "prompt": "根据课件，「Java 语言」的正确描述是？",
  "code": "",
  "options": [
   "嵌入式的消费产品中",
   "当今最受欢迎的编程语言之一，它被广泛应用于各种应用程序和平台",
   "如何成为一种广泛使用的编程语言的",
   "面向对象的语言"
  ],
  "answer": 1,
  "explain": "课件第3页原文：Java 语言是当今最受欢迎的编程语言之一，它被广泛应用于各种应用程序和平台。"
 },
 {
  "id": "pd184",
  "book": "basic",
  "type": "choice",
  "source": "课件1.3",
  "prompt": "根据课件，「我们将探讨 Java 的基本概念、特点和优势，以及它」的正确描述是？",
  "code": "",
  "options": [
   "面向对象的语言",
   "嵌入式的消费产品中",
   "能够在所有的计算机上运行，这也是Java风靡全球的主要原因",
   "如何成为一种广泛使用的编程语言的"
  ],
  "answer": 3,
  "explain": "课件第3页原文：我们将探讨 Java 的基本概念、特点和优势，以及它是如何成为一种广泛使用的编程语言的。"
 },
 {
  "id": "pd185",
  "book": "basic",
  "type": "choice",
  "source": "课件1.4",
  "prompt": "根据课件，「该语言采用了很多C语言的语法，提高了安全性，并且」的正确描述是？",
  "code": "",
  "options": [
   "面向对象的语言",
   "程序员使用Java语言编写Java程序所需的开发工具包，是提供给程序员使用的",
   "能够在所有的计算机上运行，这也是Java风靡全球的主要原因",
   "嵌入式的消费产品中"
  ],
  "answer": 0,
  "explain": "课件第4页原文：该语言采用了很多C语言的语法，提高了安全性，并且是面向对象的语言。"
 },
 {
  "id": "pd186",
  "book": "basic",
  "type": "choice",
  "source": "课件1.7",
  "prompt": "根据课件，「是一种很小的Java运行环境，」的正确描述是？",
  "code": "",
  "options": [
   "说，Java 10会替代Java 9，而Java 11发布时又会替代Java 10",
   "程序员使用Java语言编写Java程序所需的开发工具包，是提供给程序员使用的",
   "嵌入式的消费产品中",
   "能够在所有的计算机上运行，这也是Java风靡全球的主要原因"
  ],
  "answer": 2,
  "explain": "课件第7页原文：是一种很小的Java运行环境，是嵌入式的消费产品中。"
 },
 {
  "id": "pd187",
  "book": "basic",
  "type": "choice",
  "source": "课件1.10",
  "prompt": "根据课件，「平台无关性：Java语言和其他语言相比，最大的优势就」的正确描述是？",
  "code": "",
  "options": [
   "说，Java 10会替代Java 9，而Java 11发布时又会替代Java 10",
   "能够在所有的计算机上运行，这也是Java风靡全球的主要原因",
   "2023年9月发布的Java 21，该版本将获得至少8年的支持",
   "程序员使用Java语言编写Java程序所需的开发工具包，是提供给程序员使用的"
  ],
  "answer": 1,
  "explain": "课件第10页原文：平台无关性：Java语言和其他语言相比，最大的优势就是能够在所有的计算机上运行，这也是Java风靡全球的主要原因。"
 },
 {
  "id": "pd188",
  "book": "basic",
  "type": "choice",
  "source": "课件1.11",
  "prompt": "根据课件，「JDK是整个Java开发的核心，」的正确描述是？",
  "code": "",
  "options": [
   "说，Java 10会替代Java 9，而Java 11发布时又会替代Java 10",
   "2023年9月发布的Java 21，该版本将获得至少8年的支持",
   "因为没有正确配置环境变量或者环境变量被修改过",
   "程序员使用Java语言编写Java程序所需的开发工具包，是提供给程序员使用的"
  ],
  "answer": 3,
  "explain": "课件第11页原文：JDK是整个Java开发的核心，是程序员使用Java语言编写Java程序所需的开发工具包，是提供给程序员使用的。"
 },
 {
  "id": "pd189",
  "book": "basic",
  "type": "choice",
  "source": "课件1.13",
  "prompt": "根据课件，「p 其他版本仅支持六个月，这就」的正确描述是？",
  "code": "",
  "options": [
   "2023年9月发布的Java 21，该版本将获得至少8年的支持",
   "因为没有正确配置环境变量或者环境变量被修改过",
   "由于没有正确的编译工具或者编译工具与JDK不兼容",
   "说，Java 10会替代Java 9，而Java 11发布时又会替代Java 10"
  ],
  "answer": 3,
  "explain": "课件第13页原文：p 其他版本仅支持六个月，这就是说，Java 10会替代Java 9，而Java 11发布时又会替代Java 10。"
 },
 {
  "id": "pd190",
  "book": "basic",
  "type": "choice",
  "source": "课件1.13",
  "prompt": "根据课件，「p 目前最新的长期支持版本」的正确描述是？",
  "code": "",
  "options": [
   "输出一行信息：Hello Java!",
   "因为没有正确配置环境变量或者环境变量被修改过",
   "由于没有正确的编译工具或者编译工具与JDK不兼容",
   "2023年9月发布的Java 21，该版本将获得至少8年的支持"
  ],
  "answer": 3,
  "explain": "课件第13页原文：p 目前最新的长期支持版本是2023年9月发布的Java 21，该版本将获得至少8年的支持。"
 },
 {
  "id": "pd191",
  "book": "basic",
  "type": "choice",
  "source": "课件1.21",
  "prompt": "根据课件，「这通常」的正确描述是？",
  "code": "",
  "options": [
   "HelloJava类",
   "输出一行信息：Hello Java!",
   "由于没有正确的编译工具或者编译工具与JDK不兼容",
   "因为没有正确配置环境变量或者环境变量被修改过"
  ],
  "answer": 3,
  "explain": "课件第21页原文：这通常是因为没有正确配置环境变量或者环境变量被修改过。"
 },
 {
  "id": "pd192",
  "book": "basic",
  "type": "choice",
  "source": "课件1.22",
  "prompt": "根据课件，「这可能」的正确描述是？",
  "code": "",
  "options": [
   "输出一行信息：Hello Java!",
   "传递给main()方法的参数，这个参数是String类型数组，名称为args",
   "由于没有正确的编译工具或者编译工具与JDK不兼容",
   "HelloJava类"
  ],
  "answer": 2,
  "explain": "课件第22页原文：这可能是由于没有正确的编译工具或者编译工具与JDK不兼容。"
 },
 {
  "id": "pd193",
  "book": "basic",
  "type": "choice",
  "source": "课件1.26",
  "prompt": "根据课件，「例1-1的功能」的正确描述是？",
  "code": "",
  "options": [
   "输出一行信息：Hello Java!",
   "HelloJava类",
   "传递给main()方法的参数，这个参数是String类型数组，名称为args",
   "有意义的"
  ],
  "answer": 0,
  "explain": "课件第26页原文：例1-1的功能是输出一行信息：Hello Java!。"
 },
 {
  "id": "pd194",
  "book": "basic",
  "type": "choice",
  "source": "课件1.26",
  "prompt": "根据课件，「Java程序由类构成，本例中」的正确描述是？",
  "code": "",
  "options": [
   "传递给main()方法的参数，这个参数是String类型数组，名称为args",
   "HelloJava类",
   "有意义的",
   "区分大小写"
  ],
  "answer": 1,
  "explain": "课件第26页原文：Java程序由类构成，本例中是HelloJava类。"
 },
 {
  "id": "pd195",
  "book": "basic",
  "type": "choice",
  "source": "课件1.26",
  "prompt": "根据课件，「在main()方法中，String args[]」的正确描述是？",
  "code": "",
  "options": [
   "区分大小写",
   "传递给main()方法的参数，这个参数是String类型数组，名称为args",
   "有意义的",
   "一款流行的集成开发环境，由JetBrains公司开发"
  ],
  "answer": 1,
  "explain": "课件第26页原文：在main()方法中，String args[]是传递给main()方法的参数，这个参数是String类型数组，名称为args。"
 },
 {
  "id": "pd196",
  "book": "basic",
  "type": "choice",
  "source": "课件1.37",
  "prompt": "根据课件，「IntelliJ IDEA」的正确描述是？",
  "code": "",
  "options": [
   "一款流行的集成开发环境，由JetBrains公司开发",
   "微软公司开发的集成开发环境，适用于Windows平台",
   "单引号括起来的单个字符",
   "一个开放源代码的、基于Java的可扩展开发平台"
  ],
  "answer": 0,
  "explain": "课件第37页原文：IntelliJ IDEA是一款流行的集成开发环境，由JetBrains公司开发。"
 },
 {
  "id": "pd197",
  "book": "basic",
  "type": "choice",
  "source": "课件1.37",
  "prompt": "根据课件，「Visual Studio」的正确描述是？",
  "code": "",
  "options": [
   "单引号括起来的单个字符",
   "微软公司开发的集成开发环境，适用于Windows平台",
   "一个开放源代码的、基于Java的可扩展开发平台",
   "由双引号引起来的多个字符组成的常量"
  ],
  "answer": 1,
  "explain": "课件第37页原文：Visual Studio是微软公司开发的集成开发环境，适用于Windows平台。"
 },
 {
  "id": "pd198",
  "book": "basic",
  "type": "choice",
  "source": "课件1.37",
  "prompt": "根据课件，「Eclipse平台」的正确描述是？",
  "code": "",
  "options": [
   "由双引号引起来的多个字符组成的常量",
   "单引号括起来的单个字符",
   "在枚举类型中定义的具体值",
   "一个开放源代码的、基于Java的可扩展开发平台"
  ],
  "answer": 3,
  "explain": "课件第37页原文：Eclipse平台是一个开放源代码的、基于Java的可扩展开发平台。"
 },
 {
  "id": "pd199",
  "book": "basic",
  "type": "choice",
  "source": "课件1.3",
  "prompt": "根据课件，「字符常量：」的正确描述是？",
  "code": "",
  "options": [
   "逻辑判断中",
   "单引号括起来的单个字符",
   "由双引号引起来的多个字符组成的常量",
   "在枚举类型中定义的具体值"
  ],
  "answer": 1,
  "explain": "课件第3页原文：字符常量：是单引号括起来的单个字符。"
 },
 {
  "id": "pd200",
  "book": "basic",
  "type": "choice",
  "source": "课件1.3",
  "prompt": "根据课件，「字符串常量：」的正确描述是？",
  "code": "",
  "options": [
   "在枚举类型中定义的具体值",
   "初始化一个变量",
   "逻辑判断中",
   "由双引号引起来的多个字符组成的常量"
  ],
  "answer": 3,
  "explain": "课件第3页原文：字符串常量：是由双引号引起来的多个字符组成的常量。"
 },
 {
  "id": "pd201",
  "book": "basic",
  "type": "choice",
  "source": "课件1.3",
  "prompt": "根据课件，「枚举常量：」的正确描述是？",
  "code": "",
  "options": [
   "一种用于存储数据和信息的工具，其值可以在程序执行期间改变",
   "在枚举类型中定义的具体值",
   "逻辑判断中",
   "初始化一个变量"
  ],
  "answer": 1,
  "explain": "课件第3页原文：枚举常量：是在枚举类型中定义的具体值。"
 },
 {
  "id": "pd202",
  "book": "basic",
  "type": "choice",
  "source": "课件1.7",
  "prompt": "根据课件，「空常量即null，常」的正确描述是？",
  "code": "",
  "options": [
   "存储各种数据和信息，包括数字、字符串、布尔值等",
   "： boolean、byte 、short、int、long、 float、double、char",
   "初始化一个变量",
   "一种用于存储数据和信息的工具，其值可以在程序执行期间改变"
  ],
  "answer": 2,
  "explain": "课件第7页原文：空常量即null，常是初始化一个变量。"
 },
 {
  "id": "pd203",
  "book": "basic",
  "type": "choice",
  "source": "课件1.8",
  "prompt": "根据课件，「在计算机编程中，变量」的正确描述是？",
  "code": "",
  "options": [
   "存储各种数据和信息，包括数字、字符串、布尔值等",
   "： boolean、byte 、short、int、long、 float、double、char",
   "一种用于存储数据和信息的工具，其值可以在程序执行期间改变",
   "指在内存中保存对象引用的变量类型"
  ],
  "answer": 2,
  "explain": "课件第8页原文：在计算机编程中，变量是一种用于存储数据和信息的工具，其值可以在程序执行期间改变。"
 },
 {
  "id": "pd204",
  "book": "basic",
  "type": "choice",
  "source": "课件1.8",
  "prompt": "根据课件，「变量具有可变性、作用域和生命周期，可以」的正确描述是？",
  "code": "",
  "options": [
   "指在内存中保存对象引用的变量类型",
   "存储各种数据和信息，包括数字、字符串、布尔值等",
   "： boolean、byte 、short、int、long、 float、double、char",
   "在使用一个引用，该引用指向实际的数据对象"
  ],
  "answer": 1,
  "explain": "课件第8页原文：变量具有可变性、作用域和生命周期，可以是存储各种数据和信息，包括数字、字符串、布尔值等。"
 },
 {
  "id": "pd205",
  "book": "basic",
  "type": "choice",
  "source": "课件1.10",
  "prompt": "根据课件，「Java语言有8种简单数据类型，分别」的正确描述是？",
  "code": "",
  "options": [
   "在使用一个引用，该引用指向实际的数据对象",
   "构成程序的基本单元，承担着不同的角色",
   "： boolean、byte 、short、int、long、 float、double、char",
   "指在内存中保存对象引用的变量类型"
  ],
  "answer": 2,
  "explain": "课件第10页原文：Java语言有8种简单数据类型，分别是： boolean、byte 、short、int、long、 float、double、char。"
 },
 {
  "id": "pd206",
  "book": "basic",
  "type": "choice",
  "source": "课件1.12",
  "prompt": "根据课件，「引用数据类型」的正确描述是？",
  "code": "",
  "options": [
   "“值类型”",
   "构成程序的基本单元，承担着不同的角色",
   "在使用一个引用，该引用指向实际的数据对象",
   "指在内存中保存对象引用的变量类型"
  ],
  "answer": 3,
  "explain": "课件第12页原文：引用数据类型是指在内存中保存对象引用的变量类型。"
 },
 {
  "id": "pd207",
  "book": "basic",
  "type": "choice",
  "source": "课件1.12",
  "prompt": "根据课件，「使用这些类型时，实际」的正确描述是？",
  "code": "",
  "options": [
   "在使用一个引用，该引用指向实际的数据对象",
   "构成程序的基本单元，承担着不同的角色",
   "把一种基本数据类型变量转变成另一种基本类型变量",
   "“值类型”"
  ],
  "answer": 0,
  "explain": "课件第12页原文：使用这些类型时，实际是在使用一个引用，该引用指向实际的数据对象。"
 },
 {
  "id": "pd208",
  "book": "basic",
  "type": "choice",
  "source": "课件1.12",
  "prompt": "根据课件，「引用数据类型在面向对象编程中发挥着重要作用，」的正确描述是？",
  "code": "",
  "options": [
   "“值类型”",
   "构成程序的基本单元，承担着不同的角色",
   "把一种基本数据类型变量转变成另一种基本类型变量",
   "变量、常量、方法调用或者其他表达式"
  ],
  "answer": 1,
  "explain": "课件第12页原文：引用数据类型在面向对象编程中发挥着重要作用，是构成程序的基本单元，承担着不同的角色。"
 },
 {
  "id": "pd209",
  "book": "basic",
  "type": "choice",
  "source": "课件1.14",
  "prompt": "根据课件，「基本数据类型的转换就」的正确描述是？",
  "code": "",
  "options": [
   "简单的算术表达式、复杂的关系表达式或逻辑表达式等",
   "变量、常量、方法调用或者其他表达式",
   "由标点符号、数字、变量和运算符组成的组合，可以用来计算和操作数据",
   "把一种基本数据类型变量转变成另一种基本类型变量"
  ],
  "answer": 3,
  "explain": "课件第14页原文：基本数据类型的转换就是把一种基本数据类型变量转变成另一种基本类型变量。"
 },
 {
  "id": "pd210",
  "book": "basic",
  "type": "choice",
  "source": "课件1.18",
  "prompt": "根据课件，「操作数可以」的正确描述是？",
  "code": "",
  "options": [
   "变量、常量、方法调用或者其他表达式",
   "由标点符号、数字、变量和运算符组成的组合，可以用来计算和操作数据",
   "简单的算术表达式、复杂的关系表达式或逻辑表达式等",
   "执行加法操作"
  ],
  "answer": 0,
  "explain": "课件第18页原文：操作数可以是变量、常量、方法调用或者其他表达式。"
 },
 {
  "id": "pd211",
  "book": "basic",
  "type": "choice",
  "source": "课件1.19",
  "prompt": "根据课件，「根据表达式的不同，表达式可以」的正确描述是？",
  "code": "",
  "options": [
   "简单的算术表达式、复杂的关系表达式或逻辑表达式等",
   "截取商的整数部分，而小数部分被截断",
   "执行加法操作",
   "由标点符号、数字、变量和运算符组成的组合，可以用来计算和操作数据"
  ],
  "answer": 0,
  "explain": "课件第19页原文：根据表达式的不同，表达式可以是简单的算术表达式、复杂的关系表达式或逻辑表达式等。"
 },
 {
  "id": "pd212",
  "book": "basic",
  "type": "choice",
  "source": "课件1.19",
  "prompt": "根据课件，「数学和编程中，表达式」的正确描述是？",
  "code": "",
  "options": [
   "变量，不能是常量",
   "执行加法操作",
   "由标点符号、数字、变量和运算符组成的组合，可以用来计算和操作数据",
   "截取商的整数部分，而小数部分被截断"
  ],
  "answer": 2,
  "explain": "课件第19页原文：数学和编程中，表达式是由标点符号、数字、变量和运算符组成的组合，可以用来计算和操作数据。"
 },
 {
  "id": "pd213",
  "book": "basic",
  "type": "choice",
  "source": "课件1.20",
  "prompt": "根据课件，「| R2 | + | x + y |」的正确描述是？",
  "code": "",
  "options": [
   "变量，不能是常量",
   "截取商的整数部分，而小数部分被截断",
   "用于数学和编程中测试两个值之间关系的符号，例如大于、小于、等于等",
   "执行加法操作"
  ],
  "answer": 3,
  "explain": "课件第20页原文：| R2 | + | x + y |是执行加法操作。"
 },
 {
  "id": "pd214",
  "book": "basic",
  "type": "choice",
  "source": "课件1.21",
  "prompt": "根据课件，「因此两个整型的数据做除法时，结果」的正确描述是？",
  "code": "",
  "options": [
   "比较两个数据之间的大小关系的运算符",
   "截取商的整数部分，而小数部分被截断",
   "变量，不能是常量",
   "用于数学和编程中测试两个值之间关系的符号，例如大于、小于、等于等"
  ],
  "answer": 1,
  "explain": "课件第21页原文：因此两个整型的数据做除法时，结果是截取商的整数部分，而小数部分被截断。"
 },
 {
  "id": "pd215",
  "book": "basic",
  "type": "choice",
  "source": "课件1.22",
  "prompt": "根据课件，「自增和自减的操作对象只能」的正确描述是？",
  "code": "",
  "options": [
   "用于数学和编程中测试两个值之间关系的符号，例如大于、小于、等于等",
   "比较两个数据之间的大小关系的运算符",
   "变量，不能是常量",
   "否相等，推荐使用equals()方法"
  ],
  "answer": 2,
  "explain": "课件第22页原文：自增和自减的操作对象只能是变量，不能是常量。"
 },
 {
  "id": "pd216",
  "book": "basic",
  "type": "choice",
  "source": "课件1.25",
  "prompt": "根据课件，「关系运算符」的正确描述是？",
  "code": "",
  "options": [
   "否相等，推荐使用equals()方法",
   "比较两个数据之间的大小关系的运算符",
   "对布尔型数据进行的运算，运算的结果仍然是布尔型",
   "用于数学和编程中测试两个值之间关系的符号，例如大于、小于、等于等"
  ],
  "answer": 3,
  "explain": "课件第25页原文：关系运算符是用于数学和编程中测试两个值之间关系的符号，例如大于、小于、等于等。"
 },
 {
  "id": "pd217",
  "book": "basic",
  "type": "choice",
  "source": "课件1.26",
  "prompt": "根据课件，「关系运算符：」的正确描述是？",
  "code": "",
  "options": [
   "以上都不对",
   "比较两个数据之间的大小关系的运算符",
   "否相等，推荐使用equals()方法",
   "对布尔型数据进行的运算，运算的结果仍然是布尔型"
  ],
  "answer": 1,
  "explain": "课件第26页原文：关系运算符：是比较两个数据之间的大小关系的运算符。"
 },
 {
  "id": "pd218",
  "book": "basic",
  "type": "choice",
  "source": "课件1.28",
  "prompt": "根据课件，「比较两个字符串的内容」的正确描述是？",
  "code": "",
  "options": [
   "，如果第一个条件为真（true），则不会再判断后面的条件，直接返回真",
   "否相等，推荐使用equals()方法",
   "对布尔型数据进行的运算，运算的结果仍然是布尔型",
   "以上都不对"
  ],
  "answer": 1,
  "explain": "课件第28页原文：比较两个字符串的内容是否相等，推荐使用equals()方法。"
 },
 {
  "id": "pd219",
  "book": "basic",
  "type": "choice",
  "source": "课件1.31",
  "prompt": "根据课件，「逻辑运算」的正确描述是？",
  "code": "",
  "options": [
   "对布尔型数据进行的运算，运算的结果仍然是布尔型",
   "，如果第一个条件为真（true），则不会再判断后面的条件，直接返回真",
   "以上都不对",
   "用于计算机内存中的位级别操作的符号，例如与、或、取反等"
  ],
  "answer": 0,
  "explain": "课件第31页原文：逻辑运算是对布尔型数据进行的运算，运算的结果仍然是布尔型。"
 },
 {
  "id": "pd220",
  "book": "basic",
  "type": "choice",
  "source": "课件1.31",
  "prompt": "根据课件，「n1[\"表格 t1（标注：逻辑运算」的正确描述是？",
  "code": "",
  "options": [
   "用于计算机内存中的位级别操作的符号，例如与、或、取反等",
   "，如果第一个条件为真（true），则不会再判断后面的条件，直接返回真",
   "一个包含3个操作数的运算符，语法形式如下：",
   "对布尔型数据进行的运算，运算的结果仍然是布尔型"
  ],
  "answer": 3,
  "explain": "课件第31页原文：n1[\"表格 t1（标注：逻辑运算是对布尔型数据进行的运算，运算的结果仍然是布尔型。"
 },
 {
  "id": "pd221",
  "book": "basic",
  "type": "choice",
  "source": "课件1.32",
  "prompt": "根据课件，「它的特点」的正确描述是？",
  "code": "",
  "options": [
   "判断条件，其取值为true或者false",
   "，如果第一个条件为真（true），则不会再判断后面的条件，直接返回真",
   "用于计算机内存中的位级别操作的符号，例如与、或、取反等",
   "一个包含3个操作数的运算符，语法形式如下："
  ],
  "answer": 1,
  "explain": "课件第32页原文：它的特点是，如果第一个条件为真（true），则不会再判断后面的条件，直接返回真。"
 },
 {
  "id": "pd222",
  "book": "basic",
  "type": "choice",
  "source": "课件1.35",
  "prompt": "根据课件，「位运算符」的正确描述是？",
  "code": "",
  "options": [
   "用于识别程序中各种元素，如变量、方法、类或接口等的名称",
   "判断条件，其取值为true或者false",
   "一个包含3个操作数的运算符，语法形式如下：",
   "用于计算机内存中的位级别操作的符号，例如与、或、取反等"
  ],
  "answer": 3,
  "explain": "课件第35页原文：位运算符是用于计算机内存中的位级别操作的符号，例如与、或、取反等。"
 },
 {
  "id": "pd223",
  "book": "basic",
  "type": "choice",
  "source": "课件1.42",
  "prompt": "根据课件，「三元运算符」的正确描述是？",
  "code": "",
  "options": [
   "一个包含3个操作数的运算符，语法形式如下：",
   "判断条件，其取值为true或者false",
   "必不可少的",
   "用于识别程序中各种元素，如变量、方法、类或接口等的名称"
  ],
  "answer": 0,
  "explain": "课件第42页原文：三元运算符是一个包含3个操作数的运算符，语法形式如下：。"
 },
 {
  "id": "pd224",
  "book": "basic",
  "type": "choice",
  "source": "课件1.42",
  "prompt": "根据课件，「其中：表达式1」的正确描述是？",
  "code": "",
  "options": [
   "判断条件，其取值为true或者false",
   "必不可少的",
   "用于识别程序中各种元素，如变量、方法、类或接口等的名称",
   "让开发者能够清晰地识别和命名各种元素，从而更好地管理和理解代码"
  ],
  "answer": 0,
  "explain": "课件第42页原文：其中：表达式1是判断条件，其取值为true或者false。"
 },
 {
  "id": "pd225",
  "book": "basic",
  "type": "choice",
  "source": "课件1.46",
  "prompt": "根据课件，「标识符」的正确描述是？",
  "code": "",
  "options": [
   "让开发者能够清晰地识别和命名各种元素，从而更好地管理和理解代码",
   "用于识别程序中各种元素，如变量、方法、类或接口等的名称",
   "预先定义的、具有特殊用途的保留字，用于表示语言的特定功能或特性",
   "必不可少的"
  ],
  "answer": 1,
  "explain": "课件第46页原文：标识符是用于识别程序中各种元素，如变量、方法、类或接口等的名称。"
 },
 {
  "id": "pd226",
  "book": "oop",
  "type": "choice",
  "source": "课件4.3",
  "prompt": "根据课件，「面向对象程序设计的核心思想」的正确描述是？",
  "code": "",
  "options": [
   "操作名称的多态，即有多个操作具有相同的名字，但这些操作所接收的消息类型必须不同",
   "和继承有关的多态，是指同一个操作被不同类型对象调用时可能产生不同的行为",
   "不可以直接使用的，由类生成的对象才可以使用",
   "将程序中的数据和行为封装到对象中，在程序设计过程中将问题抽象成类，并通过类创建具体的对象来解决问题"
  ],
  "answer": 3,
  "explain": "课件第3页原文：面向对象程序设计的核心思想是将程序中的数据和行为封装到对象中，在程序设计过程中将问题抽象成类，并通过类创建具体的对象来解决问题。"
 },
 {
  "id": "pd227",
  "book": "oop",
  "type": "choice",
  "source": "课件4.9",
  "prompt": "根据课件，「多态：有两种意义的多态，一种」的正确描述是？",
  "code": "",
  "options": [
   "和继承有关的多态，是指同一个操作被不同类型对象调用时可能产生不同的行为",
   "存储对象的状态信息",
   "操作名称的多态，即有多个操作具有相同的名字，但这些操作所接收的消息类型必须不同",
   "不可以直接使用的，由类生成的对象才可以使用"
  ],
  "answer": 2,
  "explain": "课件第9页原文：多态：有两种意义的多态，一种是操作名称的多态，即有多个操作具有相同的名字，但这些操作所接收的消息类型必须不同。"
 },
 {
  "id": "pd228",
  "book": "oop",
  "type": "choice",
  "source": "课件4.9",
  "prompt": "根据课件，「另一种多态」的正确描述是？",
  "code": "",
  "options": [
   "定义类的行为和功能，通过调用方法来访问和操作对象的状态",
   "存储对象的状态信息",
   "和继承有关的多态，是指同一个操作被不同类型对象调用时可能产生不同的行为",
   "不可以直接使用的，由类生成的对象才可以使用"
  ],
  "answer": 2,
  "explain": "课件第9页原文：另一种多态是和继承有关的多态，是指同一个操作被不同类型对象调用时可能产生不同的行为。"
 },
 {
  "id": "pd229",
  "book": "oop",
  "type": "choice",
  "source": "课件4.10",
  "prompt": "根据课件，「类（是一种数据类型）」的正确描述是？",
  "code": "",
  "options": [
   "存储类的数据，每个成员变量都有一个相应的数据类型和名称",
   "不可以直接使用的，由类生成的对象才可以使用",
   "定义类的行为和功能，通过调用方法来访问和操作对象的状态",
   "存储对象的状态信息"
  ],
  "answer": 1,
  "explain": "课件第10页原文：类（是一种数据类型）是不可以直接使用的，由类生成的对象才可以使用。"
 },
 {
  "id": "pd230",
  "book": "oop",
  "type": "choice",
  "source": "课件4.11",
  "prompt": "根据课件，「成员变量：也成为字段或属性，」的正确描述是？",
  "code": "",
  "options": [
   "实例方法，由访问修饰符、返回值类型、方法名、参数列表和方法体组成",
   "存储对象的状态信息",
   "存储类的数据，每个成员变量都有一个相应的数据类型和名称",
   "定义类的行为和功能，通过调用方法来访问和操作对象的状态"
  ],
  "answer": 1,
  "explain": "课件第11页原文：成员变量：也成为字段或属性，是存储对象的状态信息。"
 },
 {
  "id": "pd231",
  "book": "oop",
  "type": "choice",
  "source": "课件4.11",
  "prompt": "根据课件，「成员方法：」的正确描述是？",
  "code": "",
  "options": [
   "实例方法，由访问修饰符、返回值类型、方法名、参数列表和方法体组成",
   "定义类的行为和功能，通过调用方法来访问和操作对象的状态",
   "存储类的数据，每个成员变量都有一个相应的数据类型和名称",
   "操作成员变量"
  ],
  "answer": 1,
  "explain": "课件第11页原文：成员方法：是定义类的行为和功能，通过调用方法来访问和操作对象的状态。"
 },
 {
  "id": "pd232",
  "book": "oop",
  "type": "choice",
  "source": "课件4.13",
  "prompt": "根据课件，「成员变量的作用：成员变量」的正确描述是？",
  "code": "",
  "options": [
   "void",
   "存储类的数据，每个成员变量都有一个相应的数据类型和名称",
   "实例方法，由访问修饰符、返回值类型、方法名、参数列表和方法体组成",
   "操作成员变量"
  ],
  "answer": 1,
  "explain": "课件第13页原文：成员变量的作用：成员变量是存储类的数据，每个成员变量都有一个相应的数据类型和名称。"
 },
 {
  "id": "pd233",
  "book": "oop",
  "type": "choice",
  "source": "课件4.17",
  "prompt": "根据课件，「成员方法：也」的正确描述是？",
  "code": "",
  "options": [
   "操作成员变量",
   "void",
   "在程序中调用方法",
   "实例方法，由访问修饰符、返回值类型、方法名、参数列表和方法体组成"
  ],
  "answer": 3,
  "explain": "课件第17页原文：成员方法：也是实例方法，由访问修饰符、返回值类型、方法名、参数列表和方法体组成。"
 },
 {
  "id": "pd234",
  "book": "oop",
  "type": "choice",
  "source": "课件4.17",
  "prompt": "根据课件，「成员方法的作用：成员方法」的正确描述是？",
  "code": "",
  "options": [
   "方法接收的输入值",
   "在程序中调用方法",
   "操作成员变量",
   "void"
  ],
  "answer": 2,
  "explain": "课件第17页原文：成员方法的作用：成员方法是操作成员变量。"
 },
 {
  "id": "pd235",
  "book": "oop",
  "type": "choice",
  "source": "课件4.18",
  "prompt": "根据课件，「方法名：方法的标识符，」的正确描述是？",
  "code": "",
  "options": [
   "方法接收的输入值",
   "在程序中调用方法",
   "指在一个类中定义了多个同名的方法，这些方法具有不同的参数列表",
   "一组用逗号分隔的参数，每个参数由参数类型和参数名组成"
  ],
  "answer": 1,
  "explain": "课件第18页原文：方法名：方法的标识符，是在程序中调用方法。"
 },
 {
  "id": "pd236",
  "book": "oop",
  "type": "choice",
  "source": "课件4.18",
  "prompt": "根据课件，「参数列表：参数」的正确描述是？",
  "code": "",
  "options": [
   "方法接收的输入值",
   "指在一个类中定义了多个同名的方法，这些方法具有不同的参数列表",
   "一组用逗号分隔的参数，每个参数由参数类型和参数名组成",
   "通过调用类的构造方法来完成的"
  ],
  "answer": 0,
  "explain": "课件第18页原文：参数列表：参数是方法接收的输入值。"
 },
 {
  "id": "pd237",
  "book": "oop",
  "type": "choice",
  "source": "课件4.18",
  "prompt": "根据课件，「参数列表」的正确描述是？",
  "code": "",
  "options": [
   "通过调用类的构造方法来完成的",
   "一组用逗号分隔的参数，每个参数由参数类型和参数名组成",
   "特殊的方法，用于初始化新创建的对象",
   "指在一个类中定义了多个同名的方法，这些方法具有不同的参数列表"
  ],
  "answer": 1,
  "explain": "课件第18页原文：参数列表是一组用逗号分隔的参数，每个参数由参数类型和参数名组成。"
 },
 {
  "id": "pd238",
  "book": "oop",
  "type": "choice",
  "source": "课件4.23",
  "prompt": "根据课件，「方法重载」的正确描述是？",
  "code": "",
  "options": [
   "指在一个类中定义了多个同名的方法，这些方法具有不同的参数列表",
   "通过调用类的构造方法来完成的",
   "特殊的方法，用于初始化新创建的对象",
   "设置对象的属性或执行其他初始化操作"
  ],
  "answer": 0,
  "explain": "课件第23页原文：方法重载是指在一个类中定义了多个同名的方法，这些方法具有不同的参数列表。"
 },
 {
  "id": "pd239",
  "book": "oop",
  "type": "choice",
  "source": "课件4.26",
  "prompt": "根据课件，「对象的创建通常」的正确描述是？",
  "code": "",
  "options": [
   "该类的构造方法名，如果类的构造方法有参数，可以在圆括号中传递相应的参数",
   "通过调用类的构造方法来完成的",
   "设置对象的属性或执行其他初始化操作",
   "特殊的方法，用于初始化新创建的对象"
  ],
  "answer": 1,
  "explain": "课件第26页原文：对象的创建通常是通过调用类的构造方法来完成的。"
 },
 {
  "id": "pd240",
  "book": "oop",
  "type": "choice",
  "source": "课件4.27",
  "prompt": "根据课件，「构造方法」的正确描述是？",
  "code": "",
  "options": [
   "特殊的方法，用于初始化新创建的对象",
   "类的属性，存储对象的具体信息，可以使用对象的引用来访问和修改",
   "该类的构造方法名，如果类的构造方法有参数，可以在圆括号中传递相应的参数",
   "设置对象的属性或执行其他初始化操作"
  ],
  "answer": 0,
  "explain": "课件第27页原文：构造方法是特殊的方法，用于初始化新创建的对象。"
 },
 {
  "id": "pd241",
  "book": "oop",
  "type": "choice",
  "source": "课件4.27",
  "prompt": "根据课件，「它通常接受一些参数，」的正确描述是？",
  "code": "",
  "options": [
   "私有的、保护的、公共的或默认的",
   "该类的构造方法名，如果类的构造方法有参数，可以在圆括号中传递相应的参数",
   "类的属性，存储对象的具体信息，可以使用对象的引用来访问和修改",
   "设置对象的属性或执行其他初始化操作"
  ],
  "answer": 3,
  "explain": "课件第27页原文：它通常接受一些参数，是设置对象的属性或执行其他初始化操作。"
 },
 {
  "id": "pd242",
  "book": "oop",
  "type": "choice",
  "source": "课件4.28",
  "prompt": "根据课件，「new后面的 类名() 实际上」的正确描述是？",
  "code": "",
  "options": [
   "一个对象的行为，可以使用对象的引用来调用",
   "该类的构造方法名，如果类的构造方法有参数，可以在圆括号中传递相应的参数",
   "私有的、保护的、公共的或默认的",
   "类的属性，存储对象的具体信息，可以使用对象的引用来访问和修改"
  ],
  "answer": 1,
  "explain": "课件第28页原文：new后面的 类名() 实际上是该类的构造方法名，如果类的构造方法有参数，可以在圆括号中传递相应的参数。"
 },
 {
  "id": "pd243",
  "book": "oop",
  "type": "choice",
  "source": "课件4.31",
  "prompt": "根据课件，「成员变量」的正确描述是？",
  "code": "",
  "options": [
   "一个对象的行为，可以使用对象的引用来调用",
   "类的属性，存储对象的具体信息，可以使用对象的引用来访问和修改",
   "私有的、保护的、公共的或默认的",
   "构造方法"
  ],
  "answer": 1,
  "explain": "课件第31页原文：成员变量是类的属性，存储对象的具体信息，可以使用对象的引用来访问和修改。"
 },
 {
  "id": "pd244",
  "book": "oop",
  "type": "choice",
  "source": "课件4.31",
  "prompt": "根据课件，「成员变量可以」的正确描述是？",
  "code": "",
  "options": [
   "构造方法",
   "无参)，则不再提供默认构造方法",
   "一个对象的行为，可以使用对象的引用来调用",
   "私有的、保护的、公共的或默认的"
  ],
  "answer": 3,
  "explain": "课件第31页原文：成员变量可以是私有的、保护的、公共的或默认的。"
 },
 {
  "id": "pd245",
  "book": "oop",
  "type": "choice",
  "source": "课件4.34",
  "prompt": "根据课件，「成员方法」的正确描述是？",
  "code": "",
  "options": [
   "构造方法",
   "一个对象的行为，可以使用对象的引用来调用",
   "缺省的构造方法",
   "无参)，则不再提供默认构造方法"
  ],
  "answer": 1,
  "explain": "课件第34页原文：成员方法是一个对象的行为，可以使用对象的引用来调用。"
 },
 {
  "id": "pd246",
  "book": "oop",
  "type": "choice",
  "source": "课件4.42",
  "prompt": "根据课件，「如果类中有显式定义的构造方法(不管有参还」的正确描述是？",
  "code": "",
  "options": [
   "表示当前对象",
   "无参)，则不再提供默认构造方法",
   "用于实现对象创建和初始化的一种重要技术，能够提高代码的可维护性和复用性",
   "缺省的构造方法"
  ],
  "answer": 1,
  "explain": "课件第42页原文：如果类中有显式定义的构造方法(不管有参还是无参)，则不再提供默认构造方法。"
 },
 {
  "id": "pd247",
  "book": "oop",
  "type": "choice",
  "source": "课件4.43",
  "prompt": "根据课件，「Student类中没有定义构造方法，所以这」的正确描述是？",
  "code": "",
  "options": [
   "4.5.1中必须用this来区同名的分成员变量和局部变量，而一般情况下，this可以省略",
   "用于实现对象创建和初始化的一种重要技术，能够提高代码的可维护性和复用性",
   "表示当前对象",
   "缺省的构造方法"
  ],
  "answer": 3,
  "explain": "课件第43页原文：Student类中没有定义构造方法，所以这是缺省的构造方法。"
 },
 {
  "id": "pd248",
  "book": "oop",
  "type": "choice",
  "source": "课件4.45",
  "prompt": "根据课件，「构造方法重载在Java中」的正确描述是？",
  "code": "",
  "options": [
   "用于实现对象创建和初始化的一种重要技术，能够提高代码的可维护性和复用性",
   "静态成员变量、静态成员方法、静态代码块",
   "表示当前对象",
   "4.5.1中必须用this来区同名的分成员变量和局部变量，而一般情况下，this可以省略"
  ],
  "answer": 0,
  "explain": "课件第45页原文：构造方法重载在Java中是用于实现对象创建和初始化的一种重要技术，能够提高代码的可维护性和复用性。"
 },
 {
  "id": "pd249",
  "book": "oop",
  "type": "choice",
  "source": "课件4.50",
  "prompt": "根据课件，「关键字this」的正确描述是？",
  "code": "",
  "options": [
   "4.5.1中必须用this来区同名的分成员变量和局部变量，而一般情况下，this可以省略",
   "否被static关键字修饰分为两种：静态成员变量和实例成员变量",
   "表示当前对象",
   "静态成员变量、静态成员方法、静态代码块"
  ],
  "answer": 2,
  "explain": "课件第50页原文：关键字this是表示当前对象。"
 },
 {
  "id": "pd250",
  "book": "oop",
  "type": "choice",
  "source": "课件4.50",
  "prompt": "根据课件，「和4.5.1中用法一致，只」的正确描述是？",
  "code": "",
  "options": [
   "存储类的全局状态或类中所有对象共享的属性，为类提供了一种中央控制机制",
   "否被static关键字修饰分为两种：静态成员变量和实例成员变量",
   "4.5.1中必须用this来区同名的分成员变量和局部变量，而一般情况下，this可以省略",
   "静态成员变量、静态成员方法、静态代码块"
  ],
  "answer": 2,
  "explain": "课件第50页原文：和4.5.1中用法一致，只是4.5.1中必须用this来区同名的分成员变量和局部变量，而一般情况下，this可以省略。"
 },
 {
  "id": "pd251",
  "book": "oop",
  "type": "choice",
  "source": "课件4.57",
  "prompt": "根据课件，「可修饰类的成员变量、成员方法，也可以修饰代码块，分别」的正确描述是？",
  "code": "",
  "options": [
   "执行与类相关的任务，如计算、初始化或配置，为类提供了一种中央控制机制",
   "静态成员变量、静态成员方法、静态代码块",
   "否被static关键字修饰分为两种：静态成员变量和实例成员变量",
   "存储类的全局状态或类中所有对象共享的属性，为类提供了一种中央控制机制"
  ],
  "answer": 1,
  "explain": "课件第57页原文：可修饰类的成员变量、成员方法，也可以修饰代码块，分别是静态成员变量、静态成员方法、静态代码块。"
 },
 {
  "id": "pd252",
  "book": "oop",
  "type": "choice",
  "source": "课件4.58",
  "prompt": "根据课件，「类的成员变量按照」的正确描述是？",
  "code": "",
  "options": [
   "在类中独立于类成员的static语句块，可以有多个，位置可以任意，它不在任何的方法体内",
   "执行与类相关的任务，如计算、初始化或配置，为类提供了一种中央控制机制",
   "存储类的全局状态或类中所有对象共享的属性，为类提供了一种中央控制机制",
   "否被static关键字修饰分为两种：静态成员变量和实例成员变量"
  ],
  "answer": 3,
  "explain": "课件第58页原文：类的成员变量按照是否被static关键字修饰分为两种：静态成员变量和实例成员变量。"
 },
 {
  "id": "pd253",
  "book": "oop",
  "type": "choice",
  "source": "课件4.58",
  "prompt": "根据课件，「静态成员变量可」的正确描述是？",
  "code": "",
  "options": [
   "在类中独立于类成员的static语句块，可以有多个，位置可以任意，它不在任何的方法体内",
   "用来完成初始化工作的",
   "存储类的全局状态或类中所有对象共享的属性，为类提供了一种中央控制机制",
   "执行与类相关的任务，如计算、初始化或配置，为类提供了一种中央控制机制"
  ],
  "answer": 2,
  "explain": "课件第58页原文：静态成员变量可是存储类的全局状态或类中所有对象共享的属性，为类提供了一种中央控制机制。"
 },
 {
  "id": "pd254",
  "book": "oop",
  "type": "choice",
  "source": "课件4.59",
  "prompt": "根据课件，「静态成员方法可」的正确描述是？",
  "code": "",
  "options": [
   "用来完成初始化工作的",
   "执行与类相关的任务，如计算、初始化或配置，为类提供了一种中央控制机制",
   "以上都不对",
   "在类中独立于类成员的static语句块，可以有多个，位置可以任意，它不在任何的方法体内"
  ],
  "answer": 1,
  "explain": "课件第59页原文：静态成员方法可是执行与类相关的任务，如计算、初始化或配置，为类提供了一种中央控制机制。"
 },
 {
  "id": "pd255",
  "book": "oop",
  "type": "choice",
  "source": "课件4.62",
  "prompt": "根据课件，「static代码块也叫静态代码块，」的正确描述是？",
  "code": "",
  "options": [
   "在类中独立于类成员的static语句块，可以有多个，位置可以任意，它不在任何的方法体内",
   "执行与类相关的任务，如计算、初始化或配置，为类提供了一种中央控制机制",
   "用来完成初始化工作的",
   "创建雇员管理系统对象，调用方法添加雇员及显示雇员信息"
  ],
  "answer": 0,
  "explain": "课件第62页原文：static代码块也叫静态代码块，是在类中独立于类成员的static语句块，可以有多个，位置可以任意，它不在任何的方法体内。"
 },
 {
  "id": "pd256",
  "book": "oop",
  "type": "choice",
  "source": "课件4.62",
  "prompt": "根据课件，「其作用与类的构造方法相似，都」的正确描述是？",
  "code": "",
  "options": [
   "成员变量，类中的方法成员称为成员方法",
   "创建雇员管理系统对象，调用方法添加雇员及显示雇员信息",
   "用来完成初始化工作的",
   "执行与类相关的任务，如计算、初始化或配置，为类提供了一种中央控制机制"
  ],
  "answer": 2,
  "explain": "课件第62页原文：其作用与类的构造方法相似，都是用来完成初始化工作的。"
 },
 {
  "id": "pd257",
  "book": "oop",
  "type": "choice",
  "source": "课件4.63",
  "prompt": "根据课件，「静态代码块可」的正确描述是？",
  "code": "",
  "options": [
   "创建雇员管理系统对象，调用方法添加雇员及显示雇员信息",
   "构造方法",
   "执行与类相关的任务，如计算、初始化或配置，为类提供了一种中央控制机制",
   "成员变量，类中的方法成员称为成员方法"
  ],
  "answer": 2,
  "explain": "课件第63页原文：静态代码块可是执行与类相关的任务，如计算、初始化或配置，为类提供了一种中央控制机制。"
 },
 {
  "id": "pd258",
  "book": "oop",
  "type": "choice",
  "source": "课件4.74",
  "prompt": "根据课件，「创建测试类Main，」的正确描述是？",
  "code": "",
  "options": [
   "构造方法",
   "成员变量，类中的方法成员称为成员方法",
   "静态成员变量和静态成员方法，可以直接通过类名来访问",
   "创建雇员管理系统对象，调用方法添加雇员及显示雇员信息"
  ],
  "answer": 3,
  "explain": "课件第74页原文：创建测试类Main，是创建雇员管理系统对象，调用方法添加雇员及显示雇员信息。"
 },
 {
  "id": "pd259",
  "book": "oop",
  "type": "choice",
  "source": "课件4.75",
  "prompt": "根据课件，「类中的数据成员」的正确描述是？",
  "code": "",
  "options": [
   "父类的特殊化（具体化）",
   "成员变量，类中的方法成员称为成员方法",
   "静态成员变量和静态成员方法，可以直接通过类名来访问",
   "构造方法"
  ],
  "answer": 1,
  "explain": "课件第75页原文：类中的数据成员是成员变量，类中的方法成员称为成员方法。"
 },
 {
  "id": "pd260",
  "book": "oop",
  "type": "choice",
  "source": "课件4.75",
  "prompt": "根据课件，「static关键字修饰的成员变量和成员方法」的正确描述是？",
  "code": "",
  "options": [
   "父类的特殊化（具体化）",
   "类和类之间的关系的一种",
   "静态成员变量和静态成员方法，可以直接通过类名来访问",
   "子类继承父类的特征和行为，使得子类对象（实例）具有父类的属性和方法，使得子类具有父类相同的行为"
  ],
  "answer": 2,
  "explain": "课件第75页原文：static关键字修饰的成员变量和成员方法是静态成员变量和静态成员方法，可以直接通过类名来访问。"
 },
 {
  "id": "pd261",
  "book": "oop",
  "type": "choice",
  "source": "课件4.3",
  "prompt": "根据课件，「父类是子类的一般化，子类」的正确描述是？",
  "code": "",
  "options": [
   "类和类之间的关系的一种",
   "一种“动物”，这意味着猫继承了动物的属性和方法",
   "子类继承父类的特征和行为，使得子类对象（实例）具有父类的属性和方法，使得子类具有父类相同的行为",
   "父类的特殊化（具体化）"
  ],
  "answer": 3,
  "explain": "课件第3页原文：父类是子类的一般化，子类是父类的特殊化（具体化）。"
 },
 {
  "id": "pd262",
  "book": "oop",
  "type": "choice",
  "source": "课件4.4",
  "prompt": "根据课件，「继承就」的正确描述是？",
  "code": "",
  "options": [
   "一种“动物”，这意味着猫继承了动物的属性和方法",
   "类和类之间的关系的一种",
   "子类继承父类的特征和行为，使得子类对象（实例）具有父类的属性和方法，使得子类具有父类相同的行为",
   "大多数面向对象编程语言默认的方式"
  ],
  "answer": 2,
  "explain": "课件第4页原文：继承就是子类继承父类的特征和行为，使得子类对象（实例）具有父类的属性和方法，使得子类具有父类相同的行为。"
 },
 {
  "id": "pd263",
  "book": "oop",
  "type": "choice",
  "source": "课件4.4",
  "prompt": "根据课件，「继承描述的」的正确描述是？",
  "code": "",
  "options": [
   "一种“动物”，这意味着猫继承了动物的属性和方法",
   "类和类之间的关系的一种",
   "大多数面向对象编程语言默认的方式",
   "该类的全部变量和方法了"
  ],
  "answer": 1,
  "explain": "课件第4页原文：继承描述的是类和类之间的关系的一种。"
 },
 {
  "id": "pd264",
  "book": "oop",
  "type": "choice",
  "source": "课件4.5",
  "prompt": "根据课件，「继承是一种“is-a”关系，例如“猫”」的正确描述是？",
  "code": "",
  "options": [
   "一种“动物”，这意味着猫继承了动物的属性和方法",
   "初始化对象的成员变量",
   "该类的全部变量和方法了",
   "大多数面向对象编程语言默认的方式"
  ],
  "answer": 0,
  "explain": "课件第5页原文：继承是一种“is-a”关系，例如“猫”是一种“动物”，这意味着猫继承了动物的属性和方法。"
 },
 {
  "id": "pd265",
  "book": "oop",
  "type": "choice",
  "source": "课件4.7",
  "prompt": "根据课件，「一个类只能继承一个父类，这」的正确描述是？",
  "code": "",
  "options": [
   "Object类的构造方法",
   "大多数面向对象编程语言默认的方式",
   "该类的全部变量和方法了",
   "初始化对象的成员变量"
  ],
  "answer": 1,
  "explain": "课件第7页原文：一个类只能继承一个父类，这是大多数面向对象编程语言默认的方式。"
 },
 {
  "id": "pd266",
  "book": "oop",
  "type": "choice",
  "source": "课件4.8",
  "prompt": "根据课件，「在介绍了继承之后，类定义中的成员变量、成员方法就不」的正确描述是？",
  "code": "",
  "options": [
   "初始化对象的成员变量",
   "Object类的构造方法",
   "对象，所以super同样不能在static环境中使用",
   "该类的全部变量和方法了"
  ],
  "answer": 3,
  "explain": "课件第8页原文：在介绍了继承之后，类定义中的成员变量、成员方法就不是该类的全部变量和方法了。"
 },
 {
  "id": "pd267",
  "book": "oop",
  "type": "choice",
  "source": "课件4.11",
  "prompt": "根据课件，「构造方法的作用就」的正确描述是？",
  "code": "",
  "options": [
   "对象，所以super同样不能在static环境中使用",
   "Object类的构造方法",
   "作为作用域来使用的，表示父类的对象，所以这里的用法是访问父类的show()方法",
   "初始化对象的成员变量"
  ],
  "answer": 3,
  "explain": "课件第11页原文：构造方法的作用就是初始化对象的成员变量。"
 },
 {
  "id": "pd268",
  "book": "oop",
  "type": "choice",
  "source": "课件4.13",
  "prompt": "根据课件，「在调用请求中，最先调用的构造方法总」的正确描述是？",
  "code": "",
  "options": [
   "作为作用域来使用的，表示父类的对象，所以这里的用法是访问父类的show()方法",
   "区分父类和子类的同名方法(重写方法)",
   "对象，所以super同样不能在static环境中使用",
   "Object类的构造方法"
  ],
  "answer": 3,
  "explain": "课件第13页原文：在调用请求中，最先调用的构造方法总是Object类的构造方法。"
 },
 {
  "id": "pd269",
  "book": "oop",
  "type": "choice",
  "source": "课件4.21",
  "prompt": "根据课件，「（7）与this关键字一样，super指的也」的正确描述是？",
  "code": "",
  "options": [
   "区分父类和子类的同名方法(重写方法)",
   "对象，所以super同样不能在static环境中使用",
   "私有的，所以在子类不能访问",
   "作为作用域来使用的，表示父类的对象，所以这里的用法是访问父类的show()方法"
  ],
  "answer": 1,
  "explain": "课件第21页原文：（7）与this关键字一样，super指的也是对象，所以super同样不能在static环境中使用。"
 },
 {
  "id": "pd270",
  "book": "oop",
  "type": "choice",
  "source": "课件4.22",
  "prompt": "根据课件，「这里的super」的正确描述是？",
  "code": "",
  "options": [
   "否可以省略？",
   "区分父类和子类的同名方法(重写方法)",
   "私有的，所以在子类不能访问",
   "作为作用域来使用的，表示父类的对象，所以这里的用法是访问父类的show()方法"
  ],
  "answer": 3,
  "explain": "课件第22页原文：这里的super是作为作用域来使用的，表示父类的对象，所以这里的用法是访问父类的show()方法。"
 },
 {
  "id": "pd271",
  "book": "oop",
  "type": "choice",
  "source": "课件4.24",
  "prompt": "根据课件，「super」的正确描述是？",
  "code": "",
  "options": [
   "私有的，所以在子类不能访问",
   "区分父类和子类的同名方法(重写方法)",
   "否可以省略？",
   "面向对象编程的重要概念"
  ],
  "answer": 1,
  "explain": "课件第24页原文：super是区分父类和子类的同名方法(重写方法)。"
 },
 {
  "id": "pd272",
  "book": "oop",
  "type": "choice",
  "source": "课件4.28",
  "prompt": "根据课件，「但本类中父类的变量」的正确描述是？",
  "code": "",
  "options": [
   "实现多态的方式之一",
   "否可以省略？",
   "面向对象编程的重要概念",
   "私有的，所以在子类不能访问"
  ],
  "answer": 3,
  "explain": "课件第28页原文：但本类中父类的变量是私有的，所以在子类不能访问。"
 },
 {
  "id": "pd273",
  "book": "oop",
  "type": "choice",
  "source": "课件4.30",
  "prompt": "根据课件，「第14行的代码」的正确描述是？",
  "code": "",
  "options": [
   "面向对象编程的重要概念",
   "基本类型的方法时，允许将返回类型改为原类型的子类型",
   "实现多态的方式之一",
   "否可以省略？"
  ],
  "answer": 3,
  "explain": "课件第30页原文：第14行的代码是否可以省略？。"
 },
 {
  "id": "pd274",
  "book": "oop",
  "type": "choice",
  "source": "课件4.33",
  "prompt": "根据课件，「方法重写与多态」的正确描述是？",
  "code": "",
  "options": [
   "将相关的类和接口组织在一起",
   "面向对象编程的重要概念",
   "基本类型的方法时，允许将返回类型改为原类型的子类型",
   "实现多态的方式之一"
  ],
  "answer": 1,
  "explain": "课件第33页原文：方法重写与多态是面向对象编程的重要概念。"
 },
 {
  "id": "pd275",
  "book": "oop",
  "type": "choice",
  "source": "课件4.33",
  "prompt": "根据课件，「多态指同一接口可以有不同实现，而方法重写」的正确描述是？",
  "code": "",
  "options": [
   "基本类型的方法时，允许将返回类型改为原类型的子类型",
   "实现多态的方式之一",
   "将相关的类和接口组织在一起",
   "一个合法的标识符，也可以是若干个标识符加“.”分割而成，如："
  ],
  "answer": 1,
  "explain": "课件第33页原文：多态指同一接口可以有不同实现，而方法重写是实现多态的方式之一。"
 },
 {
  "id": "pd276",
  "book": "oop",
  "type": "choice",
  "source": "课件4.34",
  "prompt": "根据课件，「Java 1.5 之后，子类在重写返回类型不」的正确描述是？",
  "code": "",
  "options": [
   "由Java平台提供的一组预定义的包，用于提供各种常见的功能和类",
   "一个合法的标识符，也可以是若干个标识符加“.”分割而成，如：",
   "基本类型的方法时，允许将返回类型改为原类型的子类型",
   "将相关的类和接口组织在一起"
  ],
  "answer": 2,
  "explain": "课件第34页原文：Java 1.5 之后，子类在重写返回类型不是基本类型的方法时，允许将返回类型改为原类型的子类型。"
 },
 {
  "id": "pd277",
  "book": "oop",
  "type": "choice",
  "source": "课件4.43",
  "prompt": "根据课件，「包是一种管理程序的机制，」的正确描述是？",
  "code": "",
  "options": [
   "一个合法的标识符，也可以是若干个标识符加“.”分割而成，如：",
   "将相关的类和接口组织在一起",
   "指将一个类型的对象转换为另一个类型的对象，以便能够执行相应的操作",
   "由Java平台提供的一组预定义的包，用于提供各种常见的功能和类"
  ],
  "answer": 1,
  "explain": "课件第43页原文：包是一种管理程序的机制，是将相关的类和接口组织在一起。"
 },
 {
  "id": "pd278",
  "book": "oop",
  "type": "choice",
  "source": "课件4.45",
  "prompt": "根据课件，「包名可以」的正确描述是？",
  "code": "",
  "options": [
   "一个合法的标识符，也可以是若干个标识符加“.”分割而成，如：",
   "由Java平台提供的一组预定义的包，用于提供各种常见的功能和类",
   "任意对象之间都可以进行的",
   "指将一个类型的对象转换为另一个类型的对象，以便能够执行相应的操作"
  ],
  "answer": 0,
  "explain": "课件第45页原文：包名可以是一个合法的标识符，也可以是若干个标识符加“.”分割而成，如：。"
 },
 {
  "id": "pd279",
  "book": "oop",
  "type": "choice",
  "source": "课件4.50",
  "prompt": "根据课件，「系统包」的正确描述是？",
  "code": "",
  "options": [
   "任意对象之间都可以进行的",
   "指将一个类型的对象转换为另一个类型的对象，以便能够执行相应的操作",
   "由Java平台提供的一组预定义的包，用于提供各种常见的功能和类",
   "自动进行的，因为子类对象包含了父类对象所有的成员变量和成员方法"
  ],
  "answer": 2,
  "explain": "课件第50页原文：系统包是由Java平台提供的一组预定义的包，用于提供各种常见的功能和类。"
 },
 {
  "id": "pd280",
  "book": "oop",
  "type": "choice",
  "source": "课件4.53",
  "prompt": "根据课件，「对象类型转换」的正确描述是？",
  "code": "",
  "options": [
   "指将一个类型的对象转换为另一个类型的对象，以便能够执行相应的操作",
   "任意对象之间都可以进行的",
   "自动进行的，因为子类对象包含了父类对象所有的成员变量和成员方法",
   "子类对象"
  ],
  "answer": 0,
  "explain": "课件第53页原文：对象类型转换是指将一个类型的对象转换为另一个类型的对象，以便能够执行相应的操作。"
 },
 {
  "id": "pd281",
  "book": "oop",
  "type": "choice",
  "source": "课件4.53",
  "prompt": "根据课件，「这种转换不」的正确描述是？",
  "code": "",
  "options": [
   "子类对象",
   "自动进行的，因为子类对象包含了父类对象所有的成员变量和成员方法",
   "任意对象之间都可以进行的",
   "子类对象，那么在向下转型的过程中是安全的"
  ],
  "answer": 2,
  "explain": "课件第53页原文：这种转换不是任意对象之间都可以进行的。"
 },
 {
  "id": "pd282",
  "book": "oop",
  "type": "choice",
  "source": "课件4.53",
  "prompt": "根据课件，「向上转型」的正确描述是？",
  "code": "",
  "options": [
   "子类对象",
   "A的子类或间接子类，创建一个子类B的对象，并把这个对象的引用赋值给父类A声明的变量时，如：",
   "自动进行的，因为子类对象包含了父类对象所有的成员变量和成员方法",
   "子类对象，那么在向下转型的过程中是安全的"
  ],
  "answer": 2,
  "explain": "课件第53页原文：向上转型是自动进行的，因为子类对象包含了父类对象所有的成员变量和成员方法。"
 },
 {
  "id": "pd283",
  "book": "oop",
  "type": "choice",
  "source": "课件4.54",
  "prompt": "根据课件，「如果父类引用对象指向的」的正确描述是？",
  "code": "",
  "options": [
   "子类对象b的上转型对象",
   "子类对象，那么在向下转型的过程中是安全的",
   "A的子类或间接子类，创建一个子类B的对象，并把这个对象的引用赋值给父类A声明的变量时，如：",
   "实例方法，那么上转型对象调用重写的方法时，就是通知对应的子类对象去调用这些方法"
  ],
  "answer": 1,
  "explain": "课件第54页原文：如果父类引用对象指向的是子类对象，那么在向下转型的过程中是安全的。"
 },
 {
  "id": "pd284",
  "book": "oop",
  "type": "choice",
  "source": "课件4.55",
  "prompt": "根据课件，「假设，B」的正确描述是？",
  "code": "",
  "options": [
   "A的子类或间接子类，创建一个子类B的对象，并把这个对象的引用赋值给父类A声明的变量时，如：",
   "实例方法，那么上转型对象调用重写的方法时，就是通知对应的子类对象去调用这些方法",
   "将父类对象转换为子类对象",
   "子类对象b的上转型对象"
  ],
  "answer": 0,
  "explain": "课件第55页原文：假设，B是A的子类或间接子类，创建一个子类B的对象，并把这个对象的引用赋值给父类A声明的变量时，如：。"
 },
 {
  "id": "pd285",
  "book": "oop",
  "type": "choice",
  "source": "课件4.55",
  "prompt": "根据课件，「那么，就称对象a」的正确描述是？",
  "code": "",
  "options": [
   "子类类型，所以这样的转换是不允许的",
   "实例方法，那么上转型对象调用重写的方法时，就是通知对应的子类对象去调用这些方法",
   "将父类对象转换为子类对象",
   "子类对象b的上转型对象"
  ],
  "answer": 3,
  "explain": "课件第55页原文：那么，就称对象a是子类对象b的上转型对象。"
 },
 {
  "id": "pd286",
  "book": "gui",
  "type": "choice",
  "source": "课件12.5",
  "prompt": "根据课件，「AWT中包括了大量的」的正确描述是？",
  "code": "",
  "options": [
   "由Java实现，不需要本地代码，只保留几个重量级组件，其余都是轻量级组件",
   "创建图形用户界面的类和接口，这些类和接口物理存放于java.awt包中",
   "由Java实现，需要本地代码，被称为重量级组件",
   "两个重要的概念"
  ],
  "answer": 1,
  "explain": "课件第5页原文：AWT中包括了大量的是创建图形用户界面的类和接口，这些类和接口物理存放于java.awt包中。"
 },
 {
  "id": "pd287",
  "book": "gui",
  "type": "choice",
  "source": "课件12.5",
  "prompt": "根据课件，「AWT组件不」的正确描述是？",
  "code": "",
  "options": [
   "由Java实现，不需要本地代码，只保留几个重量级组件，其余都是轻量级组件",
   "使用顶层容器、中间容器、各种基本组件构建界面，然后再完成事件响应的过程",
   "由Java实现，需要本地代码，被称为重量级组件",
   "两个重要的概念"
  ],
  "answer": 2,
  "explain": "课件第5页原文：AWT组件不是由Java实现，需要本地代码，被称为重量级组件。"
 },
 {
  "id": "pd288",
  "book": "gui",
  "type": "choice",
  "source": "课件12.5",
  "prompt": "根据课件，「Swing组件」的正确描述是？",
  "code": "",
  "options": [
   "两个重要的概念",
   "由Java实现，不需要本地代码，只保留几个重量级组件，其余都是轻量级组件",
   "一个带有标题栏、缩放角和边框的窗口，是Swing组件中的一个，常常作为Swing应用程序的顶层容器",
   "使用顶层容器、中间容器、各种基本组件构建界面，然后再完成事件响应的过程"
  ],
  "answer": 1,
  "explain": "课件第5页原文：Swing组件是由Java实现，不需要本地代码，只保留几个重量级组件，其余都是轻量级组件。"
 },
 {
  "id": "pd289",
  "book": "gui",
  "type": "choice",
  "source": "课件12.6",
  "prompt": "根据课件，「Java的GUI编程中，容器和组件」的正确描述是？",
  "code": "",
  "options": [
   "两个重要的概念",
   "一个带有标题栏、缩放角和边框的窗口，是Swing组件中的一个，常常作为Swing应用程序的顶层容器",
   "使用顶层容器、中间容器、各种基本组件构建界面，然后再完成事件响应的过程",
   "BorderLayout"
  ],
  "answer": 0,
  "explain": "课件第6页原文：Java的GUI编程中，容器和组件是两个重要的概念。"
 },
 {
  "id": "pd290",
  "book": "gui",
  "type": "choice",
  "source": "课件12.6",
  "prompt": "根据课件，「应用Swing组件的GUI编程，就」的正确描述是？",
  "code": "",
  "options": [
   "BorderLayout",
   "一个带有标题栏、缩放角和边框的窗口，是Swing组件中的一个，常常作为Swing应用程序的顶层容器",
   "JFrame类的间接父类Component的方法",
   "使用顶层容器、中间容器、各种基本组件构建界面，然后再完成事件响应的过程"
  ],
  "answer": 3,
  "explain": "课件第6页原文：应用Swing组件的GUI编程，就是使用顶层容器、中间容器、各种基本组件构建界面，然后再完成事件响应的过程。"
 },
 {
  "id": "pd291",
  "book": "gui",
  "type": "choice",
  "source": "课件12.8",
  "prompt": "根据课件，「JFrame」的正确描述是？",
  "code": "",
  "options": [
   "无效的，必须使用getContentPane()方法获得内容面板，然后再设置背景颜色",
   "BorderLayout",
   "JFrame类的间接父类Component的方法",
   "一个带有标题栏、缩放角和边框的窗口，是Swing组件中的一个，常常作为Swing应用程序的顶层容器"
  ],
  "answer": 3,
  "explain": "课件第8页原文：JFrame是一个带有标题栏、缩放角和边框的窗口，是Swing组件中的一个，常常作为Swing应用程序的顶层容器。"
 },
 {
  "id": "pd292",
  "book": "gui",
  "type": "choice",
  "source": "课件12.8",
  "prompt": "根据课件，「JFrame的」的正确描述是？",
  "code": "",
  "options": [
   "无效的，必须使用getContentPane()方法获得内容面板，然后再设置背景颜色",
   "容纳其它的组件和容器作为顶层容器中组成部分，称为中间容器，其主要的作用是实现容器的嵌套",
   "BorderLayout",
   "JFrame类的间接父类Component的方法"
  ],
  "answer": 2,
  "explain": "课件第8页原文：JFrame的是BorderLayout。"
 },
 {
  "id": "pd293",
  "book": "gui",
  "type": "choice",
  "source": "课件12.12",
  "prompt": "根据课件，「setBackground(Color c)方法」的正确描述是？",
  "code": "",
  "options": [
   "JFrame类的间接父类Component的方法",
   "容纳其它的组件和容器作为顶层容器中组成部分，称为中间容器，其主要的作用是实现容器的嵌套",
   "FlowLayout",
   "无效的，必须使用getContentPane()方法获得内容面板，然后再设置背景颜色"
  ],
  "answer": 0,
  "explain": "课件第12页原文：setBackground(Color c)方法是JFrame类的间接父类Component的方法。"
 },
 {
  "id": "pd294",
  "book": "gui",
  "type": "choice",
  "source": "课件12.12",
  "prompt": "根据课件，「为JFrame设置背景时，直接设置背景颜色」的正确描述是？",
  "code": "",
  "options": [
   "无效的，必须使用getContentPane()方法获得内容面板，然后再设置背景颜色",
   "FlowLayout",
   "一个带滚动条的中间容器，适用于在较小的窗体中显示较多的内容",
   "容纳其它的组件和容器作为顶层容器中组成部分，称为中间容器，其主要的作用是实现容器的嵌套"
  ],
  "answer": 0,
  "explain": "课件第12页原文：为JFrame设置背景时，直接设置背景颜色是无效的，必须使用getContentPane()方法获得内容面板，然后再设置背景颜色。"
 },
 {
  "id": "pd295",
  "book": "gui",
  "type": "choice",
  "source": "课件12.14",
  "prompt": "根据课件，「JPanel是Swing中的一个轻量级容器，」的正确描述是？",
  "code": "",
  "options": [
   "Java Swing中一个组件",
   "FlowLayout",
   "一个带滚动条的中间容器，适用于在较小的窗体中显示较多的内容",
   "容纳其它的组件和容器作为顶层容器中组成部分，称为中间容器，其主要的作用是实现容器的嵌套"
  ],
  "answer": 3,
  "explain": "课件第14页原文：JPanel是Swing中的一个轻量级容器，是容纳其它的组件和容器作为顶层容器中组成部分，称为中间容器，其主要的作用是实现容器的嵌套。"
 },
 {
  "id": "pd296",
  "book": "gui",
  "type": "choice",
  "source": "课件12.14",
  "prompt": "根据课件，「JPanel的」的正确描述是？",
  "code": "",
  "options": [
   "Java Swing中一个组件",
   "FlowLayout",
   "一个带滚动条的中间容器，适用于在较小的窗体中显示较多的内容",
   "用户不能修改只能查看内容的文本显示区域，起到信息显示的作用，既可以显示文本也可以显示图像"
  ],
  "answer": 1,
  "explain": "课件第14页原文：JPanel的是FlowLayout。"
 },
 {
  "id": "pd297",
  "book": "gui",
  "type": "choice",
  "source": "课件12.17",
  "prompt": "根据课件，「JScrollPane」的正确描述是？",
  "code": "",
  "options": [
   "javax.swing.JLabel，继承自javax.swing.JComponent类",
   "用户不能修改只能查看内容的文本显示区域，起到信息显示的作用，既可以显示文本也可以显示图像",
   "一个带滚动条的中间容器，适用于在较小的窗体中显示较多的内容",
   "Java Swing中一个组件"
  ],
  "answer": 2,
  "explain": "课件第17页原文：JScrollPane是一个带滚动条的中间容器，适用于在较小的窗体中显示较多的内容。"
 },
 {
  "id": "pd298",
  "book": "gui",
  "type": "choice",
  "source": "课件12.21",
  "prompt": "根据课件，「JButton即按钮组件，」的正确描述是？",
  "code": "",
  "options": [
   "javax.swing.JLabel，继承自javax.swing.JComponent类",
   "Java Swing中一个组件",
   "单行的文本框，允许用户输入单行文本并显示",
   "用户不能修改只能查看内容的文本显示区域，起到信息显示的作用，既可以显示文本也可以显示图像"
  ],
  "answer": 1,
  "explain": "课件第21页原文：JButton即按钮组件，是Java Swing中一个组件。"
 },
 {
  "id": "pd299",
  "book": "gui",
  "type": "choice",
  "source": "课件12.22",
  "prompt": "根据课件，「JLabel」的正确描述是？",
  "code": "",
  "options": [
   "用户不能修改只能查看内容的文本显示区域，起到信息显示的作用，既可以显示文本也可以显示图像",
   "javax.swing.JLabel，继承自javax.swing.JComponent类",
   "单行的文本框，允许用户输入单行文本并显示",
   "单选框，与复选框一样，包含选择区域和文字区域"
  ],
  "answer": 0,
  "explain": "课件第22页原文：JLabel是用户不能修改只能查看内容的文本显示区域，起到信息显示的作用，既可以显示文本也可以显示图像。"
 }
];
