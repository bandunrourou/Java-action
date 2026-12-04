window.JAVA_REAL_QUESTIONS = [
 {
  "id": "real001",
  "book": "io",
  "type": "output",
  "source": "在线实例·如何编译一个Java 文件？",
  "prompt": "程序第一行输出是什么？",
  "code": "public class HelloWorld {\n    public static void main(String []args) {\n       System.out.println(\"Hello World\");\n    }\n}",
  "options": [
   "运行时异常",
   "编译错误",
   "Hello World",
   "hello World"
  ],
  "answer": 2,
  "explain": "实例「如何编译一个Java 文件？」的真实输出为 Hello World（此处节选Hello World）。来源：https://www.runoob.com/java/env-compile.html"
 },
 {
  "id": "real002",
  "book": "io",
  "type": "output",
  "source": "在线实例·Java 如何运行一个编译过的类文件?",
  "prompt": "程序第一行输出是什么？",
  "code": "public class HelloWorld {\n    public static void main(String []args) {\n       System.out.println(\"Hello World\");\n    }\n}",
  "options": [
   "编译错误",
   "hello World",
   "运行时异常",
   "Hello World"
  ],
  "answer": 3,
  "explain": "实例「Java 如何运行一个编译过的类文件?」的真实输出为 Hello World（此处节选Hello World）。来源：https://www.runoob.com/java/env-run.html"
 },
 {
  "id": "real003",
  "book": "api",
  "type": "output",
  "source": "在线实例·字符串比较",
  "prompt": "程序第一行输出是什么？",
  "code": "public class StringCompareEmp{\n   public static void main(String args[]){\n      String str = \"Hello World\";\n      String anotherString = \"hello world\";\n      Object objStr = str;\n\n      System.out.println( str.compareTo(anotherString) );\n      System.out.println( str.compareToIgnoreCase(anotherString) );  //忽略大小写\n      System.out.println( str.compareTo(objStr.toString()));\n   }\n}",
  "options": [
   "-32",
   "-31",
   "-33",
   "编译错误"
  ],
  "answer": 0,
  "explain": "实例「字符串比较」的真实输出为 -32 ↵ 0 ↵ 0（此处节选-32）。来源：https://www.runoob.com/java/string-compare.html"
 },
 {
  "id": "real004",
  "book": "api",
  "type": "output",
  "source": "在线实例·查找字符串最后一次出现的位置",
  "prompt": "程序第一行输出是什么？",
  "code": "public class SearchlastString {\n   public static void main(String[] args) {\n      String strOrig = \"Hello world ,Hello Runoob\";\n      int lastIndex = strOrig.lastIndexOf(\"Runoob\");\n      if(lastIndex == - 1){\n         System.out.println(\"没有找到字符串 Runoob\");\n      }else{\n         System.out.println(\"Runoob 字符串最后出现的位置： \"+ lastIndex);\n      }\n   }\n}",
  "options": [
   "Runoob 字符串最后出现的位置： 19",
   "runoob 字符串最后出现的位置： 19",
   "Runoob 字符串最后出现的位置： 20",
   "Runoob 字符串最后出现的位置： 18"
  ],
  "answer": 0,
  "explain": "实例「查找字符串最后一次出现的位置」的真实输出为 Runoob 字符串最后出现的位置： 19（此处节选Runoob 字符串最后出现的位置： 19）。来源：https://www.runoob.com/java/string-last-occurance.html"
 },
 {
  "id": "real005",
  "book": "api",
  "type": "output",
  "source": "在线实例·删除字符串中的一个字符",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main {\n   public static void main(String args[]) {\n      String str = \"this is Java\";\n      System.out.println(removeCharAt(str, 3));\n   }\n   public static String removeCharAt(String s, int pos) {\n      return s.substring(0, pos) + s.substring(pos + 1);\n   }\n}",
  "options": [
   "Thi is Java",
   "thi is Java",
   "运行时异常",
   "编译错误"
  ],
  "answer": 1,
  "explain": "实例「删除字符串中的一个字符」的真实输出为 thi is Java（此处节选thi is Java）。来源：https://www.runoob.com/java/string-removing-char.html"
 },
 {
  "id": "real006",
  "book": "api",
  "type": "output",
  "source": "在线实例·字符串替换",
  "prompt": "程序第一行输出是什么？",
  "code": "public class StringReplaceEmp{\n   public static void main(String args[]){\n      String str=\"Hello World\";\n      System.out.println( str.replace( 'H','W' ) );\n      System.out.println( str.replaceFirst(\"He\", \"Wa\") );\n      System.out.println( str.replaceAll(\"He\", \"Ha\") );\n   }\n}",
  "options": [
   "编译错误",
   "运行时异常",
   "wello World",
   "Wello World"
  ],
  "answer": 3,
  "explain": "实例「字符串替换」的真实输出为 Wello World ↵ Wallo World ↵ Hallo World（此处节选Wello World）。来源：https://www.runoob.com/java/string-replace.html"
 },
 {
  "id": "real007",
  "book": "api",
  "type": "output",
  "source": "在线实例·字符串反转",
  "prompt": "程序第一行输出是什么？",
  "code": "public class StringReverseExample{\n   public static void main(String[] args){\n      String string=\"runoob\";\n      String reverse = new StringBuffer(string).reverse().toString();\n      System.out.println(\"字符串反转前:\"+string);\n      System.out.println(\"字符串反转后:\"+reverse);\n   }\n}",
  "options": [
   "运行时异常",
   "编译错误",
   "字符串反转前:runoob",
   "没有输出"
  ],
  "answer": 2,
  "explain": "实例「字符串反转」的真实输出为 字符串反转前:runoob ↵ 字符串反转后:boonur（此处节选字符串反转前:runoob）。来源：https://www.runoob.com/java/string-reverse.html"
 },
 {
  "id": "real008",
  "book": "api",
  "type": "output",
  "source": "在线实例·字符串查找",
  "prompt": "程序第一行输出是什么？",
  "code": "public class SearchStringEmp {\n   public static void main(String[] args) {\n      String strOrig = \"Google Runoob Taobao\";\n      int intIndex = strOrig.indexOf(\"Runoob\");\n      if(intIndex == - 1){\n         System.out.println(\"没有找到字符串 Runoob\");\n      }else{\n         System.out.println(\"Runoob 字符串位置 \" + intIndex);\n      }\n   }\n}",
  "options": [
   "Runoob 字符串位置 7",
   "Runoob 字符串位置 8",
   "Runoob 字符串位置 6",
   "runoob 字符串位置 7"
  ],
  "answer": 0,
  "explain": "实例「字符串查找」的真实输出为 Runoob 字符串位置 7（此处节选Runoob 字符串位置 7）。来源：https://www.runoob.com/java/string-search.html"
 },
 {
  "id": "real009",
  "book": "api",
  "type": "output",
  "source": "在线实例·字符串分割",
  "prompt": "程序第一行输出是什么？",
  "code": "public class JavaStringSplitEmp {\n   public static void main(String args[]){\n\n      String str = \"www-runoob-com\";\n      String[] temp;\n      String delimeter = \"-\";  // 指定分割字符\n      temp = str.split(delimeter); // 分割字符串\n      // 普通 for 循环\n      for(int i =0; i < temp.length ; i++){\n         System.out.println(temp[i]);\n         System.out.println(\"\");\n      }\n\n      System.out.println(\"------java for each循环输出的方法-----\");\n      String str1 = \"www.runoob.com\";\n      String[] temp1;\n      String delimeter1 = \"\\\\.\";  // 指定分割字符， . 号需要转义\n      temp1 = str1.split(delimeter1); // 分割字符串\n      for(String x :  temp1){\n         System.out.println(x);\n         System.out.println(\"\");\n      }\n   }\n}",
  "options": [
   "Www",
   "编译错误",
   "运行时异常",
   "www"
  ],
  "answer": 3,
  "explain": "实例「字符串分割」的真实输出为 www ↵  ↵ runoob ↵  ↵ com ↵  ↵ ------java for each循环输出的方法----- ↵ www ↵  ↵ runoob ↵  ↵ com（此处节选www）。来源：https://www.runoob.com/java/string-split.html"
 },
 {
  "id": "real010",
  "book": "api",
  "type": "output",
  "source": "在线实例·字符串分割(StringTokenizer)",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.StringTokenizer;\n\npublic class Main {\n    public static void main(String[] args) {\n\n        String str = \"This is String , split by StringTokenizer, created by runoob\";\n        StringTokenizer st = new StringTokenizer(str);\n\n        System.out.println(\"----- 通过空格分隔 ------\");\n        while (st.hasMoreElements()) {\n            System.out.println(st.nextElement());\n        }\n\n        System.out.println(\"----- 通过逗号分隔 ------\");\n        StringTokenizer st2 = new StringTokenizer(str, \",\");\n\n        while (st2.hasMoreElements()) {\n            System.out.println(st2.nextElement());\n        }\n    }\n}",
  "options": [
   "编译错误",
   "没有输出",
   "----- 通过空格分隔 ------",
   "运行时异常"
  ],
  "answer": 2,
  "explain": "实例「字符串分割(StringTokenizer)」的真实输出为 ----- 通过空格分隔 ------ ↵ This ↵ is ↵ String ↵ , ↵ split ↵ by ↵ StringTokenizer, ↵ created ↵ by ↵ runoob（此处节选----- 通过空格分隔 ------）。来源：https://www.runoob.com/java/java-stringtokenizer-example.html"
 },
 {
  "id": "real011",
  "book": "api",
  "type": "output",
  "source": "在线实例·字符串小写转大写",
  "prompt": "程序第一行输出是什么？",
  "code": "public class StringToUpperCaseEmp {\n    public static void main(String[] args) {\n        String str = \"string runoob\";\n        String strUpper = str.toUpperCase();\n        System.out.println(\"原始字符串: \" + str);\n        System.out.println(\"转换为大写: \" + strUpper);\n    }\n}",
  "options": [
   "没有输出",
   "原始字符串: string runoob",
   "编译错误",
   "运行时异常"
  ],
  "answer": 1,
  "explain": "实例「字符串小写转大写」的真实输出为 原始字符串: string runoob ↵ 转换为大写: STRING RUNOOB（此处节选原始字符串: string runoob）。来源：https://www.runoob.com/java/string-uppercase.html"
 },
 {
  "id": "real012",
  "book": "api",
  "type": "output",
  "source": "在线实例·测试两个字符串区域是否相等",
  "prompt": "程序第一行输出是什么？",
  "code": "public class StringRegionMatch{\n   public static void main(String[] args){\n      String first_str = \"Welcome to Microsoft\";\n      String second_str = \"I work with microsoft\";\n      boolean match1 = first_str.\n      regionMatches(11, second_str, 12, 9);\n      boolean match2 = first_str.\n      regionMatches(true, 11, second_str, 12, 9); //第一个参数 true 表示忽略大小写区别\n      System.out.println(\"区分大小写返回值：\" + match1);\n      System.out.println(\"不区分大小写返回值：\" + match2);\n   }\n}",
  "options": [
   "没有输出",
   "区分大小写返回值：false",
   "运行时异常",
   "编译错误"
  ],
  "answer": 1,
  "explain": "实例「测试两个字符串区域是否相等」的真实输出为 区分大小写返回值：false ↵ 不区分大小写返回值：true（此处节选区分大小写返回值：false）。来源：https://www.runoob.com/java/string-regionmatch.html"
 },
 {
  "id": "real013",
  "book": "api",
  "type": "output",
  "source": "在线实例·字符串性能比较测试",
  "prompt": "程序第一行输出是什么？",
  "code": "public class StringComparePerformance{\n   public static void main(String[] args){\n      long startTime = System.currentTimeMillis();\n      for(int i=0;i<50000;i++){\n         String s1 = \"hello\";\n         String s2 = \"hello\";\n      }\n      long endTime = System.currentTimeMillis();\n      System.out.println(\"通过 String 关键词创建字符串\"\n      + \" : \"+ (endTime - startTime)\n      + \" 毫秒\" );\n      long startTime1 = System.currentTimeMillis();\n      for(int i=0;i<50000;i++){\n         String s3 = new String(\"hello\");\n         String s4 = new String(\"hello\");\n      }\n      long endTime1 = System.currentTimeMillis();\n      System.out.println(\"通过 String 对象创建字符串\"\n      + \" : \" + (endTime1 - startTime1)\n      + \" 毫秒\");\n   }\n}",
  "options": [
   "通过 String 关键词创建字符串 : 5 毫秒",
   "编译错误",
   "通过 String 关键词创建字符串 : 6 毫秒",
   "通过 String 关键词创建字符串 : 7 毫秒"
  ],
  "answer": 2,
  "explain": "实例「字符串性能比较测试」的真实输出为 通过 String 关键词创建字符串 : 6 毫秒 ↵ 通过 String 对象创建字符串 : 14 毫秒（此处节选通过 String 关键词创建字符串 : 6 毫秒）。来源：https://www.runoob.com/java/string-performance.html"
 },
 {
  "id": "real014",
  "book": "api",
  "type": "output",
  "source": "在线实例·字符串优化",
  "prompt": "程序第一行输出是什么？",
  "code": "public class StringOptimization {\n    public static void main(String[] args){\n        String variables[] = new String[50000];\n        for( int i=0;i <50000;i++){\n            variables[i] = \"s\"+i;\n        }\n        long startTime0 = System.currentTimeMillis();\n        for(int i=0;i<50000;i++){\n            variables[i] = \"hello\";\n        }\n        long endTime0 = System.currentTimeMillis();\n        System.out.println(\"直接使用字符串： \"+ (endTime0 - startTime0)  + \" ms\" );\n        long startTime1 = System.currentTimeMillis();\n            for(int i=0;i<50000;i++){\n            variables[i] = new String(\"hello\");\n        }\n        long endTime1 = System.currentTimeMillis();\n        System.out.println(\"使用 new 关键字：\" + (endTime1 - startTime1) + \" ms\");\n        long startTime2 = System.currentTimeMillis();\n        for(int i=0;i<50000;i++){\n            var\n// ...（示例节选）",
  "options": [
   "编译错误",
   "直接使用字符串： 2 ms",
   "直接使用字符串： 3 ms",
   "直接使用字符串： 4 ms"
  ],
  "answer": 2,
  "explain": "实例「字符串优化」的真实输出为 直接使用字符串： 3 ms ↵ 使用 new 关键字：5 ms ↵ 使用字符串对象的 intern() 方法: 10 ms（此处节选直接使用字符串： 3 ms）。来源：https://www.runoob.com/java/string-optimization.html"
 },
 {
  "id": "real015",
  "book": "api",
  "type": "output",
  "source": "在线实例·字符串格式化",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.*;\n\npublic class StringFormat {\n    public static void main(String[] args){\n        double e = Math.E;\n        System.out.format(\"%f%n\", e);\n        System.out.format(Locale.CHINA  , \"%-10.4f%n%n\", e);  //指定本地为中国（CHINA）\n    }\n}",
  "options": [
   "1.718282",
   "编译错误",
   "2.718282",
   "3.718282"
  ],
  "answer": 2,
  "explain": "实例「字符串格式化」的真实输出为 2.718282 ↵ 2.7183（此处节选2.718282）。来源：https://www.runoob.com/java/string-format.html"
 },
 {
  "id": "real016",
  "book": "api",
  "type": "output",
  "source": "在线实例·连接字符串",
  "prompt": "程序第一行输出是什么？",
  "code": "public class StringConcatenate {\n    public static void main(String[] args){\n        long startTime = System.currentTimeMillis();\n        for(int i=0;i<5000;i++){\n            String result = \"This is\"\n            + \"testing the\"\n            + \"difference\"+ \"between\"\n            + \"String\"+ \"and\"+ \"StringBuffer\";\n        }\n        long endTime = System.currentTimeMillis();\n        System.out.println(\"字符串连接\"\n        + \" - 使用 + 操作符 : \"\n        + (endTime - startTime)+ \" ms\");\n        long startTime1 = System.currentTimeMillis();\n        for(int i=0;i<5000;i++){\n            StringBuffer result = new StringBuffer();\n            result.append(\"This is\");\n            result.append(\"testing the\");\n            result.append(\"difference\");\n            result.append(\"between\");\n            result.append(\"String\");\n            result.append(\"and\");\n \n// ...（示例节选）",
  "options": [
   "字符串连接 - 使用 + 操作符 : 1 ms",
   "字符串连接 - 使用 + 操作符 : 0 ms",
   "编译错误",
   "字符串连接 - 使用 + 操作符 : -1 ms"
  ],
  "answer": 1,
  "explain": "实例「连接字符串」的真实输出为 字符串连接 - 使用 + 操作符 : 0 ms ↵ 字符串连接 - 使用 StringBuffer : 6 ms（此处节选字符串连接 - 使用 + 操作符 : 0 ms）。来源：https://www.runoob.com/java/string-concatenation.html"
 },
 {
  "id": "real017",
  "book": "api",
  "type": "output",
  "source": "在线实例·数组排序及元素查找",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Arrays;\n\npublic class MainClass {\n    public static void main(String args[]) throws Exception {\n        int array[] = { 2, 5, -2, 6, -3, 8, 0, -7, -9, 4 };\n        Arrays.sort(array);\n        printArray(\"数组排序结果为\", array);\n        int index = Arrays.binarySearch(array, 2);\n        System.out.println(\"元素 2  在第 \" + index + \" 个位置\");\n    }\n    private static void printArray(String message, int array[]) {\n        System.out.println(message\n        + \": [length: \" + array.length + \"]\");\n        for (int i = 0; i < array.length; i++) {\n            if(i != 0){\n                System.out.print(\", \");\n            }\n            System.out.print(array[i]);\n        }\n        System.out.println();\n    }\n}",
  "options": [
   "数组排序结果为: [length: 10] -9, -7, -3, -2, 0, 2, 4, 5, 6, 8",
   "数组排序结果为: [length: 11] -9, -7, -3, -2, 0, 2, 4, 5, 6, 8",
   "数组排序结果为: [length: 9] -9, -7, -3, -2, 0, 2, 4, 5, 6, 8",
   "编译错误"
  ],
  "answer": 0,
  "explain": "实例「数组排序及元素查找」的真实输出为 数组排序结果为: [length: 10] -9, -7, -3, -2, 0, 2, 4, 5, 6, 8 ↵ 元素 2 在第 5 个位置（此处节选数组排序结果为: [length: 10] -9, -7, -3, -2, 0, 2, 4, 5, 6, 8）。来源：https://www.runoob.com/java/arrays-search.html"
 },
 {
  "id": "real018",
  "book": "api",
  "type": "output",
  "source": "在线实例·数组添加元素",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Arrays;\n\npublic class MainClass {\n   public static void main(String args[]) throws Exception {\n      int array[] = { 2, 5, -2, 6, -3, 8, 0, -7, -9, 4 };\n      Arrays.sort(array);\n      printArray(\"数组排序\", array);\n      int index = Arrays.binarySearch(array, 1);\n      System.out.println(\"元素 1 所在位置（负数为不存在）：\"\n      + index);\n      int newIndex = -index - 1;\n      array = insertElement(array, 1, newIndex);\n      printArray(\"数组添加元素 1\", array);\n   }\n   private static void printArray(String message, int array[]) {\n      System.out.println(message\n      + \": [length: \" + array.length + \"]\");\n      for (int i = 0; i < array.length; i++) {\n         if (i != 0){\n            System.out.print(\", \");\n         }\n         System.out.print(array[i]);\n      }\n      System.out.println();\n   }\n   private static int[] insertElement(int origina\n// ...（示例节选）",
  "options": [
   "数组排序: [length: 10] -9, -7, -3, -2, 0, 2, 4, 5, 6, 8",
   "数组排序: [length: 11] -9, -7, -3, -2, 0, 2, 4, 5, 6, 8",
   "编译错误",
   "数组排序: [length: 9] -9, -7, -3, -2, 0, 2, 4, 5, 6, 8"
  ],
  "answer": 0,
  "explain": "实例「数组添加元素」的真实输出为 数组排序: [length: 10] -9, -7, -3, -2, 0, 2, 4, 5, 6, 8 ↵ 元素 1 所在位置（负数为不存在）：-6 ↵ 数组添加元素 1: [length: 11] （此处节选数组排序: [length: 10] -9, -7, -3, -2, 0, 2, 4, 5, 6, 8）。来源：https://www.runoob.com/java/arrays-insert.html"
 },
 {
  "id": "real019",
  "book": "api",
  "type": "output",
  "source": "在线实例·获取数组长度",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main {\n   public static void main(String args[]) {\n      String[][] data = new String[2][5];\n      System.out.println(\"第一维数组长度: \" + data.length);\n      System.out.println(\"第二维数组长度: \" + data[0].length);\n   }\n}",
  "options": [
   "第一维数组长度: 2",
   "第一维数组长度: 1",
   "编译错误",
   "第一维数组长度: 3"
  ],
  "answer": 0,
  "explain": "实例「获取数组长度」的真实输出为 第一维数组长度: 2 ↵ 第二维数组长度: 5（此处节选第一维数组长度: 2）。来源：https://www.runoob.com/java/arrays-upperbound.html"
 },
 {
  "id": "real020",
  "book": "api",
  "type": "output",
  "source": "在线实例·数组反转",
  "prompt": "程序其中一行输出是什么？",
  "code": "public class RunoobTest {\n\n    /* 反转数组*/\n    static void reverse(int a[], int n)\n    {\n        int[] b = new int[n];\n        int j = n;\n        for (int i = 0; i < n; i++) {\n            b[j - 1] = a[i];\n            j = j - 1;\n        }\n\n        /*输入反转数组*/\n        System.out.println(\"反转后数组是: \\n\");\n        for (int k = 0; k < n; k++) {\n            System.out.println(b[k]);\n        }\n    }\n\n    public static void main(String[] args)\n    {\n        int [] arr = {10, 20, 30, 40, 50};\n        reverse(arr, arr.length);\n    }\n}",
  "options": [
   "49",
   "50",
   "编译错误",
   "51"
  ],
  "answer": 1,
  "explain": "实例「数组反转」的真实输出为 反转后数组是: ↵  ↵ 50 ↵ 40 ↵ 30 ↵ 20 ↵ 10（此处节选50）。来源：https://www.runoob.com/java/arrays-reverse.html"
 },
 {
  "id": "real021",
  "book": "api",
  "type": "output",
  "source": "在线实例·数组输出",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Welcome {\n    public static void main(String[] args){\n        String[] runoobs = new String[3];\n        runoobs[0] = \"菜鸟教程\";\n        runoobs[1] = \"菜鸟工具\";\n        runoobs[2] = \"菜鸟笔记\";\n        for (int i = 0; i < runoobs.length; i++){\n            System.out.println(runoobs[i]);\n        }\n    }\n}",
  "options": [
   "运行时异常",
   "菜鸟教程",
   "没有输出",
   "编译错误"
  ],
  "answer": 1,
  "explain": "实例「数组输出」的真实输出为 菜鸟教程 ↵ 菜鸟工具 ↵ 菜鸟笔记（此处节选菜鸟教程）。来源：https://www.runoob.com/java/arrays-output.html"
 },
 {
  "id": "real022",
  "book": "api",
  "type": "output",
  "source": "在线实例·数组获取最大和最小值",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Arrays;\nimport java.util.Collections;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer[] numbers = { 8, 2, 7, 1, 4, 9, 5};\n        int min = (int) Collections.min(Arrays.asList(numbers));\n        int max = (int) Collections.max(Arrays.asList(numbers));\n        System.out.println(\"最小值: \" + min);\n        System.out.println(\"最大值: \" + max);\n    }\n}",
  "options": [
   "最小值: 0",
   "编译错误",
   "最小值: 1",
   "最小值: 2"
  ],
  "answer": 2,
  "explain": "实例「数组获取最大和最小值」的真实输出为 最小值: 1 ↵ 最大值: 9（此处节选最小值: 1）。来源：https://www.runoob.com/java/arrays-min-max.html"
 },
 {
  "id": "real023",
  "book": "api",
  "type": "output",
  "source": "在线实例·数组填充",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.*;\n\npublic class FillTest {\n    public static void main(String args[]) {\n        int array[] = new int[6];\n        Arrays.fill(array, 100);\n        for (int i=0, n=array.length; i < n; i++) {\n            System.out.println(array[i]);\n        }\n        System.out.println();\n        Arrays.fill(array, 3, 6, 50);\n        for (int i=0, n=array.length; i< n; i++) {\n            System.out.println(array[i]);\n        }\n    }\n}",
  "options": [
   "100",
   "编译错误",
   "101",
   "99"
  ],
  "answer": 0,
  "explain": "实例「数组填充」的真实输出为 100 ↵ 100 ↵ 100 ↵ 100 ↵ 100 ↵ 100 ↵  ↵ 100 ↵ 100 ↵ 100 ↵ 50 ↵ 50 ↵ 50（此处节选100）。来源：https://www.runoob.com/java/arrays-fill.html"
 },
 {
  "id": "real024",
  "book": "api",
  "type": "output",
  "source": "在线实例·查找数组中的重复元素",
  "prompt": "程序第一行输出是什么？",
  "code": "public class MainClass {\n    public static void main(String[] args)\n    {\n        int[] my_array = {1, 2, 5, 5, 6, 6, 7, 2, 9, 2};\n        findDupicateInArray(my_array);\n\n    }\n\n    public static void findDupicateInArray(int[] a) {\n        int count=0;\n        for(int j=0;j<a.length;j++) {\n            for(int k =j+1;k<a.length;k++) {\n                if(a[j]==a[k]) {\n                    count++;\n                }\n            }\n            if(count==1)\n               System.out.println( \"重复元素 : \" +  a[j] );\n            count = 0;\n        }\n    }\n}",
  "options": [
   "重复元素 : 5",
   "重复元素 : 4",
   "重复元素 : 6",
   "编译错误"
  ],
  "answer": 0,
  "explain": "实例「查找数组中的重复元素」的真实输出为 重复元素 : 5 ↵ 重复元素 : 6 ↵ 重复元素 : 2（此处节选重复元素 : 5）。来源：https://www.runoob.com/java/arrays-compare.html"
 },
 {
  "id": "real025",
  "book": "api",
  "type": "output",
  "source": "在线实例·删除数组元素",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Arrays;\n\npublic class RunoobTest {\n\n    public static void main(String[] args) {\n        int[] oldarray = new int[] {3, 4, 5, 6, 7};// 原始数组\n        int num = 2;   // 删除索引为 2 的元素，即删除第三个元素 5\n        int[] newArray = new int[oldarray.length-1];// 新数组，长度为原始数组减去 1\n\n        for(int i=0;i<newArray.length; i++) {\n            // 判断元素是否越界\n            if (num < 0 || num >= oldarray.length) {\n                throw new RuntimeException(\"元素越界... \");\n            }\n            //\n            if(i<num) {\n                newArray[i] = oldarray[i];\n            }\n            else {\n                newArray[i] = oldarray[i+1];\n            }\n        }\n        // 打印输出数组内容\n        System.out.println(Arrays.toString(oldarray));\n        oldarray = newArray;\n        System.out.println(Arrays.toString(oldarray));\n    }\n}",
  "options": [
   "编译错误",
   "[3, 4, 5, 6, 7]",
   "[2, 4, 5, 6, 7]",
   "[4, 4, 5, 6, 7]"
  ],
  "answer": 1,
  "explain": "实例「删除数组元素」的真实输出为 [3, 4, 5, 6, 7] ↵ [3, 4, 6, 7]（此处节选[3, 4, 5, 6, 7]）。来源：https://www.runoob.com/java/arrays-remove.html"
 },
 {
  "id": "real026",
  "book": "api",
  "type": "output",
  "source": "在线实例·数组差集",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.ArrayList;\n\npublic class Main {\n    public static void main(String[] args)  {\n        ArrayList objArray = new ArrayList();\n        ArrayList objArray2 = new ArrayList();\n        objArray2.add(0,\"common1\");\n        objArray2.add(1,\"common2\");\n        objArray2.add(2,\"notcommon\");\n        objArray2.add(3,\"notcommon1\");\n        objArray.add(0,\"common1\");\n        objArray.add(1,\"common2\");\n        objArray.add(2,\"notcommon2\");\n        System.out.println(\"array1 的元素\" +objArray);\n        System.out.println(\"array2 的元素\" +objArray2);\n        objArray.removeAll(objArray2);\n        System.out.println(\"array1 与 array2 数组差集为：\"+objArray);\n    }\n}",
  "options": [
   "运行时异常",
   "编译错误",
   "array1 的元素[common1, common2, notcommon2]",
   "Array1 的元素[common1, common2, notcommon2]"
  ],
  "answer": 2,
  "explain": "实例「数组差集」的真实输出为 array1 的元素[common1, common2, notcommon2] ↵ array2 的元素[common1, common2, notcommon, notcommon1] ↵ arr（此处节选array1 的元素[common1, common2, notcommon2]）。来源：https://www.runoob.com/java/arrays-removeall.html"
 },
 {
  "id": "real027",
  "book": "api",
  "type": "output",
  "source": "在线实例·数组交集",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.ArrayList;\n\npublic class Main {\n    public static void main(String[] args)  {\n        ArrayList objArray = new ArrayList();\n        ArrayList objArray2 = new ArrayList();\n        objArray2.add(0,\"common1\");\n        objArray2.add(1,\"common2\");\n        objArray2.add(2,\"notcommon\");\n        objArray2.add(3,\"notcommon1\");\n        objArray.add(0,\"common1\");\n        objArray.add(1,\"common2\");\n        objArray.add(2,\"notcommon2\");\n        System.out.println(\"array1 数组元素：\"+objArray);\n        System.out.println(\"array2 数组元素：\"+objArray2);\n        objArray.retainAll(objArray2);\n        System.out.println(\"array2 & array1 数组交集为：\"+objArray);\n    }\n}",
  "options": [
   "编译错误",
   "运行时异常",
   "Array1 数组元素：[common1, common2, notcommon2]",
   "array1 数组元素：[common1, common2, notcommon2]"
  ],
  "answer": 3,
  "explain": "实例「数组交集」的真实输出为 array1 数组元素：[common1, common2, notcommon2] ↵ array2 数组元素：[common1, common2, notcommon, notcommon1] ↵（此处节选array1 数组元素：[common1, common2, notcommon2]）。来源：https://www.runoob.com/java/arrays-retainall.html"
 },
 {
  "id": "real028",
  "book": "api",
  "type": "output",
  "source": "在线实例·在数组中查找指定元素",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.ArrayList;\n\npublic class Main {\n    public static void main(String[] args)  {\n        ArrayList<String> objArray = new ArrayList<String>();\n        ArrayList<String> objArray2 = new ArrayList<String>();\n        objArray2.add(0,\"common1\");\n        objArray2.add(1,\"common2\");\n        objArray2.add(2,\"notcommon\");\n        objArray2.add(3,\"notcommon1\");\n        objArray.add(0,\"common1\");\n        objArray.add(1,\"common2\");\n        System.out.println(\"objArray 的数组元素：\"+objArray);\n        System.out.println(\"objArray2 的数组元素：\"+objArray2);\n        System.out.println(\"objArray 是否包含字符串common2? ： \"\n        +objArray.contains(\"common2\"));\n        System.out.println(\"objArray2 是否包含数组 objArray? ：\"\n        +objArray2.contains(objArray) );\n    }\n}",
  "options": [
   "ObjArray 的数组元素：[common1, common2]",
   "编译错误",
   "运行时异常",
   "objArray 的数组元素：[common1, common2]"
  ],
  "answer": 3,
  "explain": "实例「在数组中查找指定元素」的真实输出为 objArray 的数组元素：[common1, common2] ↵ objArray2 的数组元素：[common1, common2, notcommon, notcommon1] ↵ objA（此处节选objArray 的数组元素：[common1, common2]）。来源：https://www.runoob.com/java/arrays-find.html"
 },
 {
  "id": "real029",
  "book": "api",
  "type": "output",
  "source": "在线实例·判断数组是否相等",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        int[] ary = {1,2,3,4,5,6};\n        int[] ary1 = {1,2,3,4,5,6};\n        int[] ary2 = {1,2,3,4};\n        System.out.println(\"数组 ary 是否与数组 ary1相等? ：\"\n        +Arrays.equals(ary, ary1));\n        System.out.println(\"数组 ary 是否与数组 ary2相等? ：\"\n        +Arrays.equals(ary, ary2));\n    }\n}",
  "options": [
   "运行时异常",
   "编译错误",
   "没有输出",
   "数组 ary 是否与数组 ary1相等? ：true"
  ],
  "answer": 3,
  "explain": "实例「判断数组是否相等」的真实输出为 数组 ary 是否与数组 ary1相等? ：true ↵ 数组 ary 是否与数组 ary2相等? ：false（此处节选数组 ary 是否与数组 ary1相等? ：true）。来源：https://www.runoob.com/java/arrays-equal.html"
 },
 {
  "id": "real030",
  "book": "api",
  "type": "output",
  "source": "在线实例·数组并集",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Arrays;\nimport java.util.HashSet;\nimport java.util.Set;\n\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        String[] arr1 = { \"1\", \"2\", \"3\" };\n        String[] arr2 = { \"4\", \"5\", \"6\" };\n        String[] result_union = union(arr1, arr2);\n        System.out.println(\"并集的结果如下：\");\n\n        for (String str : result_union) {\n            System.out.println(str);\n        }\n    }\n\n    // 求两个字符串数组的并集，利用set的元素唯一性\n    public static String[] union(String[] arr1, String[] arr2) {\n        Set<String> set = new HashSet<String>();\n\n        for (String str : arr1) {\n            set.add(str);\n        }\n\n        for (String str : arr2) {\n            set.add(str);\n        }\n\n        String[] result = {  };\n\n        return set.toArray(result);\n    }\n}",
  "options": [
   "没有输出",
   "编译错误",
   "运行时异常",
   "并集的结果如下："
  ],
  "answer": 3,
  "explain": "实例「数组并集」的真实输出为 并集的结果如下： ↵ 3 ↵ 2 ↵ 1 ↵ 6 ↵ 5 ↵ 4（此处节选并集的结果如下：）。来源：https://www.runoob.com/java/arrays-union.html"
 },
 {
  "id": "real031",
  "book": "api",
  "type": "output",
  "source": "在线实例·格式化时间（SimpleDateFormat）",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.text.SimpleDateFormat;\nimport java.util.Date;\n\npublic class Main{\n    public static void main(String[] args){\n        Date date = new Date();\n        String strDateFormat = \"yyyy-MM-dd HH:mm:ss\";\n        SimpleDateFormat sdf = new SimpleDateFormat(strDateFormat);\n        System.out.println(sdf.format(date));\n    }\n}",
  "options": [
   "2015-03-27 21:13:23",
   "2016-03-27 21:13:23",
   "2014-03-27 21:13:23",
   "编译错误"
  ],
  "answer": 0,
  "explain": "实例「格式化时间（SimpleDateFormat）」的真实输出为 2015-03-27 21:13:23（此处节选2015-03-27 21:13:23）。来源：https://www.runoob.com/java/date-time-am-pm.html"
 },
 {
  "id": "real032",
  "book": "api",
  "type": "output",
  "source": "在线实例·获取当前时间",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.text.SimpleDateFormat;\nimport java.util.Date;\n\npublic class Main{\n    public static void main(String[] args){\n\n        SimpleDateFormat sdf = new SimpleDateFormat();// 格式化时间\n        sdf.applyPattern(\"yyyy-MM-dd HH:mm:ss a\");// a为am/pm的标记\n        Date date = new Date();// 获取当前时间\n        System.out.println(\"现在时间：\" + sdf.format(date)); // 输出已经格式化的现在时间（24小时制）\n    }\n}",
  "options": [
   "现在时间：2016-03-27 21:27:28 下午",
   "现在时间：2015-03-27 21:27:28 下午",
   "编译错误",
   "现在时间：2014-03-27 21:27:28 下午"
  ],
  "answer": 1,
  "explain": "实例「获取当前时间」的真实输出为 现在时间：2015-03-27 21:27:28 下午（此处节选现在时间：2015-03-27 21:27:28 下午）。来源：https://www.runoob.com/java/date-time-datetime.html"
 },
 {
  "id": "real033",
  "book": "api",
  "type": "output",
  "source": "在线实例·获取年份、月份等",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Calendar;\n\npublic class Main {\n    public static void main(String[] args) {\n        Calendar cal = Calendar.getInstance();\n        int day = cal.get(Calendar.DATE);\n        int month = cal.get(Calendar.MONTH) + 1;\n        int year = cal.get(Calendar.YEAR);\n        int dow = cal.get(Calendar.DAY_OF_WEEK);\n        int dom = cal.get(Calendar.DAY_OF_MONTH);\n        int doy = cal.get(Calendar.DAY_OF_YEAR);\n\n        System.out.println(\"当期时间: \" + cal.getTime());\n        System.out.println(\"日期: \" + day);\n        System.out.println(\"月份: \" + month);\n        System.out.println(\"年份: \" + year);\n        System.out.println(\"一周的第几天: \" + dow);  // 星期日为一周的第一天输出为 1，星期一输出为 2，以此类推\n        System.out.println(\"一月中的第几天: \" + dom);\n        System.out.println(\"一年的第几天: \" + doy);\n    }\n}",
  "options": [
   "当期时间: Fri Mar 28 21:44:15 CST 2015",
   "编译错误",
   "当期时间: Fri Mar 27 21:44:15 CST 2015",
   "当期时间: Fri Mar 26 21:44:15 CST 2015"
  ],
  "answer": 2,
  "explain": "实例「获取年份、月份等」的真实输出为 当期时间: Fri Mar 27 21:44:15 CST 2015 ↵ 日期: 27 ↵ 月份: 3 ↵ 年份: 2015 ↵ 一周的第几天: 6 ↵ 一月中的第几天: 27 ↵ 一年的第几天: 8（此处节选当期时间: Fri Mar 27 21:44:15 CST 2015）。来源：https://www.runoob.com/java/date-year-month.html"
 },
 {
  "id": "real034",
  "book": "api",
  "type": "output",
  "source": "在线实例·时间戳转换成时间",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.text.SimpleDateFormat;\nimport java.util.Date;\n\npublic class Main{\n    public static void main(String[] args){\n        Long timeStamp = System.currentTimeMillis();  //获取当前时间戳\n        SimpleDateFormat sdf=new SimpleDateFormat(\"yyyy-MM-dd HH:mm:ss\");\n        String sd = sdf.format(new Date(Long.parseLong(String.valueOf(timeStamp))));      // 时间戳转换成时间\n        System.out.println(\"格式化结果：\" + sd);\n\n        SimpleDateFormat sdf2 = new SimpleDateFormat(\"yyyy 年 MM 月 dd 日 HH 时 mm 分 ss 秒\");\n        String sd2 = sdf2.format(new Date(Long.parseLong(String.valueOf(timeStamp))));\n        System.out.println(\"格式化结果：\" + sd2);\n   }\n}",
  "options": [
   "编译错误",
   "格式化结果：2017-07-10 12:17:34",
   "格式化结果：2018-07-10 12:17:34",
   "格式化结果：2019-07-10 12:17:34"
  ],
  "answer": 2,
  "explain": "实例「时间戳转换成时间」的真实输出为 格式化结果：2018-07-10 12:17:34 ↵ 格式化结果：2018 年 07 月 10 日 12 时 17 分 34 秒（此处节选格式化结果：2018-07-10 12:17:34）。来源：https://www.runoob.com/java/date-timestamp2date.html"
 },
 {
  "id": "real035",
  "book": "flow",
  "type": "output",
  "source": "在线实例·方法重载",
  "prompt": "程序第一行输出是什么？",
  "code": "class MyClass {\n    int height;\n    MyClass() {\n        System.out.println(\"无参数构造函数\");\n        height = 4;\n    }\n    MyClass(int i) {\n        System.out.println(\"房子高度为 \" + i + \" 米\");\n        height = i;\n    }\n    void info() {\n        System.out.println(\"房子高度为 \" + height + \" 米\");\n    }\n    void info(String s) {\n        System.out.println(s + \": 房子高度为 \" + height + \" 米\");\n    }\n}\npublic class MainClass {\n    public static void main(String[] args) {\n        MyClass t = new MyClass(3);\n        t.info();\n        t.info(\"重载方法\");\n        //重载构造函数\n        new MyClass();\n    }\n}",
  "options": [
   "编译错误",
   "房子高度为 3 米",
   "房子高度为 4 米",
   "房子高度为 2 米"
  ],
  "answer": 1,
  "explain": "实例「方法重载」的真实输出为 房子高度为 3 米 ↵ 房子高度为 3 米 ↵ 重载方法: 房子高度为 3 米 ↵ 无参数构造函数（此处节选房子高度为 3 米）。来源：https://www.runoob.com/java/method-overloading.html"
 },
 {
  "id": "real036",
  "book": "api",
  "type": "output",
  "source": "在线实例·输出数组元素",
  "prompt": "程序其中一行输出是什么？",
  "code": "public class MainClass {\n    public static void printArray(Integer[] inputArray) {\n        for (Integer element : inputArray){\n            System.out.printf(\"%s \", element);\n            System.out.println();\n        }\n    }\n    public static void printArray(Double[] inputArray) {\n        for (Double element : inputArray){\n            System.out.printf(\"%s \", element);\n            System.out.println();\n        }\n    }\n    public static void printArray(Character[] inputArray) {\n        for (Character element : inputArray){\n            System.out.printf(\"%s \", element);\n            System.out.println();\n        }\n    }\n    public static void main(String args[]) {\n        Integer[] integerArray = { 1, 2, 3, 4, 5, 6 };\n        Double[] doubleArray = { 1.1, 2.2, 3.3, 4.4, 5.5, 6.6, 7.7 };\n        Character[] characterArray = { 'H', 'E', 'L', 'L\n// ...（示例节选）",
  "options": [
   "2.1",
   "0.1",
   "1.1",
   "编译错误"
  ],
  "answer": 2,
  "explain": "实例「输出数组元素」的真实输出为 输出整型数组: ↵ 1 ↵ 2 ↵ 3 ↵ 4 ↵ 5 ↵ 6 ↵  ↵ 输出双精度型数组: ↵ 1.1 ↵ 2.2 ↵ 3.3 ↵ 4.4 ↵ 5.5 ↵ 6.6 ↵ 7.7 ↵  ↵ 输出字符型数（此处节选1.1）。来源：https://www.runoob.com/java/method-array.html"
 },
 {
  "id": "real037",
  "book": "flow",
  "type": "output",
  "source": "在线实例·汉诺塔算法",
  "prompt": "程序第一行输出是什么？",
  "code": "public class MainClass {\n    public static void main(String[] args) {\n        int nDisks = 3;\n        doTowers(nDisks, 'A', 'B', 'C');\n    }\n    public static void doTowers(int topN, char from, char inter, char to) {\n        if (topN == 1){\n            System.out.println(\"Disk 1 from \"\n            + from + \" to \" + to);\n        }else {\n            doTowers(topN - 1, from, to, inter);\n            System.out.println(\"Disk \"\n            + topN + \" from \" + from + \" to \" + to);\n            doTowers(topN - 1, inter, from, to);\n        }\n    }\n}",
  "options": [
   "disk 1 from A to C",
   "Disk 0 from A to C",
   "Disk 1 from A to C",
   "Disk 2 from A to C"
  ],
  "answer": 2,
  "explain": "实例「汉诺塔算法」的真实输出为 Disk 1 from A to C ↵ Disk 2 from A to B ↵ Disk 1 from C to B ↵ Disk 3 from A to C ↵ Disk 1 from B to（此处节选Disk 1 from A to C）。来源：https://www.runoob.com/java/method-tower.html"
 },
 {
  "id": "real038",
  "book": "flow",
  "type": "output",
  "source": "在线实例·斐波那契数列",
  "prompt": "程序第一行输出是什么？",
  "code": "public class MainClass {\n    public static void main(String[] args) {\n        for (int counter = 0; counter <= 10; counter++){\n            System.out.printf(\"Fibonacci of %d is: %d\\n\", counter, fibonacci(counter));\n        }\n    }\n\n    public static long fibonacci(long number) {\n        if ((number == 0) || (number == 1))\n            return number;\n        else\n            return fibonacci(number - 1) + fibonacci(number - 2);\n    }\n}",
  "options": [
   "fibonacci of 0 is: 0",
   "Fibonacci of 0 is: 0",
   "Fibonacci of -1 is: 0",
   "Fibonacci of 1 is: 0"
  ],
  "answer": 1,
  "explain": "实例「斐波那契数列」的真实输出为 Fibonacci of 0 is: 0 ↵ Fibonacci of 1 is: 1 ↵ Fibonacci of 2 is: 1 ↵ Fibonacci of 3 is: 2 ↵ Fibonacc（此处节选Fibonacci of 0 is: 0）。来源：https://www.runoob.com/java/method-fibonacci.html"
 },
 {
  "id": "real039",
  "book": "flow",
  "type": "output",
  "source": "在线实例·阶乘",
  "prompt": "程序第一行输出是什么？",
  "code": "public class MainClass {\n    public static void main(String args[]) {\n    for (int counter = 0; counter <= 10; counter++){\n        System.out.printf(\"%d! = %d\\n\", counter,\n        factorial(counter));\n    }\n    }\n    public static long factorial(long number) {\n        if (number <= 1)\n            return 1;\n        else\n            return number * factorial(number - 1);\n    }\n}",
  "options": [
   "0! = 1",
   "编译错误",
   "1! = 1",
   "-1! = 1"
  ],
  "answer": 0,
  "explain": "实例「阶乘」的真实输出为 0! = 1 ↵ 1! = 1 ↵ 2! = 2 ↵ 3! = 6 ↵ 4! = 24 ↵ 5! = 120 ↵ 6! = 720 ↵ 7! = 5040 ↵ 8! = 40320 ↵ 9! = 36（此处节选0! = 1）。来源：https://www.runoob.com/java/method-factorial.html"
 },
 {
  "id": "real040",
  "book": "flow",
  "type": "output",
  "source": "在线实例·九九乘法表",
  "prompt": "程序第一行输出是什么？",
  "code": "public class MultiplicationTable {\n    public static void main(String[] args) {\n        for(int i=1;i<=9;i++) {\n            for(int j=1;j<=i;j++) {\n                System.out.print(j+\"×\"+i+\"=\"+i*j+\"\\t\");// \\t 跳到下一个TAB位置\n            }\n            System.out.println();\n        }\n    }\n}",
  "options": [
   "0×1=1",
   "2×1=1",
   "1×1=1",
   "编译错误"
  ],
  "answer": 2,
  "explain": "实例「九九乘法表」的真实输出为 1×1=1 ↵ 1×2=2   2×2=4 ↵ 1×3=3   2×3=6   3×3=9 ↵ 1×4=4   2×4=8   3×4=12  4×4=16 ↵ 1×5=5   2×5=10  3×5（此处节选1×1=1）。来源：https://www.runoob.com/java/java-print-multiplicationtable.html"
 },
 {
  "id": "real041",
  "book": "io",
  "type": "output",
  "source": "在线实例·文件写入",
  "prompt": "程序第一行输出是什么？",
  "code": "/*\n author by runoob.com\n Main.java\n */\n\nimport java.io.*;\n\npublic class Main {\n    public static void main(String[] args)  {\n        try {\n            BufferedWriter out = new BufferedWriter(new FileWriter(\"runoob.txt\"));\n            out.write(\"菜鸟教程\");\n            out.close();\n            System.out.println(\"文件创建成功！\");\n        } catch (IOException e) {\n        }\n    }\n}",
  "options": [
   "没有输出",
   "编译错误",
   "运行时异常",
   "文件创建成功！"
  ],
  "answer": 3,
  "explain": "实例「文件写入」的真实输出为 文件创建成功！（此处节选文件创建成功！）。来源：https://www.runoob.com/java/file-write.html"
 },
 {
  "id": "real042",
  "book": "io",
  "type": "output",
  "source": "在线实例·读取文件内容",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args)  {\n        try {\n            BufferedReader in = new BufferedReader(new FileReader(\"test.log\"));\n            String str;\n            while ((str = in.readLine()) != null) {\n                System.out.println(str);\n            }\n            System.out.println(str);\n        } catch (IOException e) {\n        }\n    }\n}",
  "options": [
   "菜鸟教程",
   "运行时异常",
   "编译错误",
   "没有输出"
  ],
  "answer": 0,
  "explain": "实例「读取文件内容」的真实输出为 菜鸟教程 ↵ www.runoob.com ↵ null（此处节选菜鸟教程）。来源：https://www.runoob.com/java/file-read.html"
 },
 {
  "id": "real043",
  "book": "io",
  "type": "output",
  "source": "在线实例·将文件内容复制到另一个文件",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedWriter out1 = new BufferedWriter(new FileWriter(\"srcfile\"));\n        out1.write(\"string to be copied\\n\");\n        out1.close();\n        InputStream in = new FileInputStream(new File(\"srcfile\"));\n        OutputStream out = new FileOutputStream\n        (new File(\"destnfile\"));\n        byte[] buf = new byte[1024];\n        int len;\n        while ((len = in.read(buf)) > 0) {\n            out.write(buf, 0, len);\n        }\n        in.close();\n        out.close();\n        BufferedReader in1 = new BufferedReader(new FileReader(\"destnfile\"));\n        String str;\n        while ((str = in1.readLine()) != null) {\n            System.out.println(str);\n        }\n        in1.close();\n    }\n}",
  "options": [
   "编译错误",
   "运行时异常",
   "String to be copied",
   "string to be copied"
  ],
  "answer": 3,
  "explain": "实例「将文件内容复制到另一个文件」的真实输出为 string to be copied（此处节选string to be copied）。来源：https://www.runoob.com/java/file-copy.html"
 },
 {
  "id": "real044",
  "book": "io",
  "type": "output",
  "source": "在线实例·向文件中追加数据",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        try {\n            BufferedWriter out = new BufferedWriter(new FileWriter(\"filename\"));\n            out.write(\"aString1\\n\");\n            out.close();\n            out = new BufferedWriter(new FileWriter(\"filename\",true));\n            out.write(\"aString2\");\n            out.close();\n            BufferedReader in = new BufferedReader(new FileReader(\"filename\"));\n            String str;\n            while ((str = in.readLine()) != null) {\n                System.out.println(str);\n            }\n            in.close();\n        }\n            catch (IOException e) {\n            System.out.println(\"exception occoured\"+ e);\n        }\n    }\n}",
  "options": [
   "编译错误",
   "aString1",
   "运行时异常",
   "AString1"
  ],
  "answer": 1,
  "explain": "实例「向文件中追加数据」的真实输出为 aString1 ↵ aString2（此处节选aString1）。来源：https://www.runoob.com/java/file-append.html"
 },
 {
  "id": "real045",
  "book": "api",
  "type": "output",
  "source": "在线实例·修改文件最后的修改日期",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;\nimport java.util.Date;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        File fileToChange = new File(\"C:/myjavafile.txt\");\n        fileToChange.createNewFile();\n        Date filetime = new Date(fileToChange.lastModified());\n        System.out.println(filetime.toString());\n        System.out.println(fileToChange.setLastModified(System.currentTimeMillis()));\n        filetime = new Date(fileToChange.lastModified());\n        System.out.println(filetime.toString());\n    }\n}",
  "options": [
   "Sat Mar 20 22:00:48 CST 2015",
   "Sat Mar 22 22:00:48 CST 2015",
   "sat Mar 21 22:00:48 CST 2015",
   "Sat Mar 21 22:00:48 CST 2015"
  ],
  "answer": 3,
  "explain": "实例「修改文件最后的修改日期」的真实输出为 Sat Mar 21 22:00:48 CST 2015 ↵ true ↵ Fri Apr 10 11:09:19 CST 2015（此处节选Sat Mar 21 22:00:48 CST 2015）。来源：https://www.runoob.com/java/file-date-modify.html"
 },
 {
  "id": "real046",
  "book": "io",
  "type": "output",
  "source": "在线实例·文件重命名",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;\nimport java.io.IOException;\n\npublic class RunoobTest {\n    public static void main(String[] args) throws IOException {\n        // 旧的文件或目录\n        File oldName = new File(\"./runoob-test.txt\");\n        // 新的文件或目录\n        File newName = new File(\"./runoob-test-2.txt\");\n        if (newName.exists()) {  //  确保新的文件名不存在\n            throw new java.io.IOException(\"file exists\");\n        }\n        if(oldName.renameTo(newName)) {\n            System.out.println(\"已重命名\");\n        } else {\n            System.out.println(\"Error\");\n        }\n    }\n}",
  "options": [
   "编译错误",
   "运行时异常",
   "没有输出",
   "已重命名"
  ],
  "answer": 3,
  "explain": "实例「文件重命名」的真实输出为 已重命名（此处节选已重命名）。来源：https://www.runoob.com/java/file-rename.html"
 },
 {
  "id": "real047",
  "book": "io",
  "type": "output",
  "source": "在线实例·设置文件只读",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;\n\npublic class Main {\n    public static void main(String[] args) {\n        File file = new File(\"C:/java.txt\");\n        System.out.println(file.setReadOnly());\n        System.out.println(file.canWrite());\n    }\n}",
  "options": [
   "运行时异常",
   "True",
   "编译错误",
   "true"
  ],
  "answer": 3,
  "explain": "实例「设置文件只读」的真实输出为 true ↵ false（此处节选true）。来源：https://www.runoob.com/java/file-read-only.html"
 },
 {
  "id": "real048",
  "book": "io",
  "type": "output",
  "source": "在线实例·在指定目录中创建文件",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        File file = null;\n        File dir = new File(\"C:/\");\n        file = File.createTempFile\n        (\"JavaTemp\", \".javatemp\", dir);\n        System.out.println(file.getPath());\n    }\n}",
  "options": [
   "C:\\JavaTemp37056.javatemp",
   "编译错误",
   "运行时异常",
   "c:\\JavaTemp37056.javatemp"
  ],
  "answer": 0,
  "explain": "实例「在指定目录中创建文件」的真实输出为 C:\\JavaTemp37056.javatemp（此处节选C:\\JavaTemp37056.javatemp）。来源：https://www.runoob.com/java/file-dir.html"
 },
 {
  "id": "real049",
  "book": "api",
  "type": "output",
  "source": "在线实例·获取文件修改时间",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;\nimport java.util.Date;\n\npublic class Main {\n    public static void main(String[] args) {\n        File file = new File(\"Main.java\");\n        Long lastModified = file.lastModified();\n        Date date = new Date(lastModified);\n        System.out.println(date);\n    }\n}",
  "options": [
   "Thu Apr 8 09:40:19 CST 2015",
   "thu Apr 09 09:40:19 CST 2015",
   "Thu Apr 10 09:40:19 CST 2015",
   "Thu Apr 09 09:40:19 CST 2015"
  ],
  "answer": 3,
  "explain": "实例「获取文件修改时间」的真实输出为 Thu Apr 09 09:40:19 CST 2015（此处节选Thu Apr 09 09:40:19 CST 2015）。来源：https://www.runoob.com/java/file-date.html"
 },
 {
  "id": "real050",
  "book": "io",
  "type": "output",
  "source": "在线实例·创建文件",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;\nimport java.io.IOException;\n\npublic class Main {\n    public static void main(String[] args) {\n        try{\n            File file = new File(\"C:/myfile.txt\");\n            if(file.createNewFile())\n                System.out.println(\"文件创建成功！\");\n            else\n                System.out.println(\"出错了，该文件已经存在。\");\n        }\n        catch(IOException ioe) {\n            ioe.printStackTrace();\n        }\n    }\n}",
  "options": [
   "运行时异常",
   "文件创建成功！",
   "没有输出",
   "编译错误"
  ],
  "answer": 1,
  "explain": "实例「创建文件」的真实输出为 文件创建成功！（此处节选文件创建成功！）。来源：https://www.runoob.com/java/file-create.html"
 },
 {
  "id": "real051",
  "book": "io",
  "type": "output",
  "source": "在线实例·文件路径比较",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;\n\npublic class Main {\n    public static void main(String[] args) {\n        File file1 = new File(\"C:/File/demo1.txt\");\n        File file2 = new File(\"C:/java/demo1.txt\");\n        if(file1.compareTo(file2) == 0) {\n            System.out.println(\"文件路径一致！\");\n        } else {\n            System.out.println(\"文件路径不一致！\");\n        }\n    }\n}",
  "options": [
   "没有输出",
   "编译错误",
   "文件路径不一致！",
   "运行时异常"
  ],
  "answer": 2,
  "explain": "实例「文件路径比较」的真实输出为 文件路径不一致！（此处节选文件路径不一致！）。来源：https://www.runoob.com/java/file-compare.html"
 },
 {
  "id": "real052",
  "book": "io",
  "type": "output",
  "source": "在线实例·递归创建目录",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;\n\npublic class Main {\n    public static void main(String[] args) {\n        String directories = \"D:\\\\a\\\\b\\\\c\\\\d\\\\e\\\\f\\\\g\\\\h\\\\i\";\n        File file = new File(directories);\n        boolean result = file.mkdirs();\n        System.out.println(\"Status = \" + result);\n    }\n}",
  "options": [
   "编译错误",
   "运行时异常",
   "status = true",
   "Status = true"
  ],
  "answer": 3,
  "explain": "实例「递归创建目录」的真实输出为 Status = true（此处节选Status = true）。来源：https://www.runoob.com/java/dir-create.html"
 },
 {
  "id": "real053",
  "book": "io",
  "type": "output",
  "source": "在线实例·删除目录",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;\n\npublic class Main {\n    public static void main(String[] argv) throws Exception {\n        // 删除当前目录下的 test 目录\n        deleteDir(new File(\"./test\"));\n    }\n    public static boolean deleteDir(File dir) {\n        if (dir.isDirectory()) {\n            String[] children = dir.list();\n            for (int i = 0; i < children.length; i++) {\n                boolean success = deleteDir\n                (new File(dir, children[i]));\n                if (!success) {\n                    return false;\n                }\n            }\n        }\n        if(dir.delete()) {\n            System.out.println(\"目录已被删除！\");\n            return true;\n        } else {\n            System.out.println(\"目录删除失败！\");\n            return false;\n        }\n    }\n}",
  "options": [
   "目录已被删除！",
   "运行时异常",
   "没有输出",
   "编译错误"
  ],
  "answer": 0,
  "explain": "实例「删除目录」的真实输出为 目录已被删除！（此处节选目录已被删除！）。来源：https://www.runoob.com/java/dir-delete.html"
 },
 {
  "id": "real054",
  "book": "io",
  "type": "output",
  "source": "在线实例·判断目录是否为空",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;\n\npublic class Main\n{\n    public static void main(String[] args)\n    {\n        File file = new File(\"./testdir\");  // 当前目录下的 testdir目录\n        if(file.isDirectory()){\n            if(file.list().length>0){\n                System.out.println(\"目录不为空!\");\n            }else{\n                System.out.println(\"目录为空!\");\n            }\n        }else{\n            System.out.println(\"这不是一个目录!\");\n        }\n    }\n}",
  "options": [
   "没有输出",
   "运行时异常",
   "编译错误",
   "目录 D://Java/file.txt 不为空！"
  ],
  "answer": 3,
  "explain": "实例「判断目录是否为空」的真实输出为 目录 D://Java/file.txt 不为空！（此处节选目录 D://Java/file.txt 不为空！）。来源：https://www.runoob.com/java/dir-empty.html"
 },
 {
  "id": "real055",
  "book": "io",
  "type": "output",
  "source": "在线实例·获取目录大小",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;\nimport org.apache.commons.io.FileUtils;\n\npublic class Main {\n    public static void main(String[] args) {\n        long size = FileUtils.sizeOfDirectory(new File(\"C:/test\"));\n        System.out.println(\"Size: \" + size + \" bytes\");\n    }\n}",
  "options": [
   "size: 2048 bytes",
   "Size: 2047 bytes",
   "Size: 2048 bytes",
   "Size: 2049 bytes"
  ],
  "answer": 2,
  "explain": "实例「获取目录大小」的真实输出为 Size: 2048 bytes（此处节选Size: 2048 bytes）。来源：https://www.runoob.com/java/dir-size.html"
 },
 {
  "id": "real056",
  "book": "io",
  "type": "output",
  "source": "在线实例·在指定目录中查找文件",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;\n\npublic class Main {\n    public static void main(String[] argv) throws Exception {\n        File dir = new File(\"../java\");\n        String[] children = dir.list();\n        if (children == null) {\n            System.out.println(\"该目录不存在\");\n        }\n        else {\n            for (int i = 0; i < children.length; i++) {\n                String filename = children[i];\n                System.out.println(filename);\n            }\n        }\n    }\n}",
  "options": [
   "编译错误",
   "car.class",
   "运行时异常",
   "Car.class"
  ],
  "answer": 3,
  "explain": "实例「在指定目录中查找文件」的真实输出为 Car.class ↵ FileUtil.class ↵ FileUtil.java ↵ HelloWorld.class ↵ HelloWorld.java ↵ HelloWorldDebug.cl（此处节选Car.class）。来源：https://www.runoob.com/java/dir-search.html"
 },
 {
  "id": "real057",
  "book": "io",
  "type": "output",
  "source": "在线实例·获取文件的上级目录",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;\n\npublic class Main {\n    public static void main(String[] args) {\n        File file = new File(\"C:/File/demo.txt\");\n        String strParentDirectory = file.getParent();\n        System.out.println(\"文件的上级目录为 : \" + strParentDirectory);\n    }\n}",
  "options": [
   "文件的上级目录为 : File",
   "运行时异常",
   "编译错误",
   "没有输出"
  ],
  "answer": 0,
  "explain": "实例「获取文件的上级目录」的真实输出为 文件的上级目录为 : File（此处节选文件的上级目录为 : File）。来源：https://www.runoob.com/java/dir-parent.html"
 },
 {
  "id": "real058",
  "book": "api",
  "type": "output",
  "source": "在线实例·获取目录最后修改时间",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;\nimport java.util.Date;\n\npublic class Main {\n    public static void main(String[] args) {\n        File file = new File(\"C://FileIO//demo.txt\");\n        System.out.println(\"最后修改时间：\" + new Date(file.lastModified()));\n    }\n}",
  "options": [
   "编译错误",
   "最后修改时间：Fri Apr 10 11:09:19 CST 2015",
   "最后修改时间：Fri Apr 9 11:09:19 CST 2015",
   "最后修改时间：Fri Apr 11 11:09:19 CST 2015"
  ],
  "answer": 1,
  "explain": "实例「获取目录最后修改时间」的真实输出为 最后修改时间：Fri Apr 10 11:09:19 CST 2015（此处节选最后修改时间：Fri Apr 10 11:09:19 CST 2015）。来源：https://www.runoob.com/java/dir-modification.html"
 },
 {
  "id": "real059",
  "book": "flow",
  "type": "output",
  "source": "在线实例·打印目录结构",
  "prompt": "程序其中一行输出是什么？",
  "code": "import java.io.File;\nimport java.io.IOException;\n\npublic class FileUtil {\n    public static void main(String[] a)throws IOException{\n        showDir(1, new File(\"d:\\\\Java\"));\n    }\n    static void showDir(int indent, File file) throws IOException {\n        for (int i = 0; i < indent; i++)\n            System.out.print('-');\n        System.out.println(file.getName());\n        if (file.isDirectory()) {\n            File[] files = file.listFiles();\n            for (int i = 0; i < files.length; i++)\n                showDir(indent + 4, files[i]);\n        }\n    }\n}",
  "options": [
   "-----w3cschoolcc",
   "运行时异常",
   "编译错误",
   "没有输出"
  ],
  "answer": 0,
  "explain": "实例「打印目录结构」的真实输出为 -Java ↵ -----codes ↵ ---------string.txt ↵ ---------array.txt ↵ -----w3cschoolcc（此处节选-----w3cschoolcc）。来源：https://www.runoob.com/java/dir-hierarchy.html"
 },
 {
  "id": "real060",
  "book": "io",
  "type": "output",
  "source": "在线实例·遍历指定目录下的所有目录",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.*;\n\nclass Main {\n   public static void main(String[] args) {\n      File dir = new File(\"F:\");\n      File[] files = dir.listFiles();\n      FileFilter fileFilter = new FileFilter() {\n         public boolean accept(File file) {\n            return file.isDirectory();\n         }\n      };\n      files = dir.listFiles(fileFilter);\n      System.out.println(files.length);\n      if (files.length == 0) {\n         System.out.println(\"目录不存在或它不是一个目录\");\n      }\n      else {\n         for (int i=0; i< files.length; i++) {\n            File filename = files[i];\n            System.out.println(filename.toString());\n         }\n      }\n   }\n}",
  "options": [
   "编译错误",
   "15",
   "14",
   "13"
  ],
  "answer": 2,
  "explain": "实例「遍历指定目录下的所有目录」的真实输出为 14 ↵ F:\\C Drive Data Old HDD ↵ F:\\Desktop1 ↵ F:\\harsh ↵ F:\\hharsh final ↵ F:\\hhhh ↵ F:\\mov ↵ F:\\msdo（此处节选14）。来源：https://www.runoob.com/java/dir-display.html"
 },
 {
  "id": "real061",
  "book": "io",
  "type": "output",
  "source": "在线实例·遍历指定目录下的所有文件",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;\n\nclass Main {\n    public static void main(String[] args) {\n        File dir = new File(\"C:\");\n        String[] children = dir.list();\n        if (children == null) {\n            System.out.println( \"目录不存在或它不是一个目录\");\n        }\n        else {\n            for (int i=0; i< children.length; i++) {\n                String filename = children[i];\n                System.out.println(filename);\n            }\n        }\n    }\n}",
  "options": [
   "Build",
   "运行时异常",
   "build",
   "编译错误"
  ],
  "answer": 2,
  "explain": "实例「遍历指定目录下的所有文件」的真实输出为 build ↵ build.xml ↵ destnfile ↵ detnfile ↵ filename ↵ manifest.mf ↵ nbproject ↵ outfilename ↵ src ↵ （此处节选build）。来源：https://www.runoob.com/java/dir-sub.html"
 },
 {
  "id": "real062",
  "book": "io",
  "type": "output",
  "source": "在线实例·在指定目录中查找文件",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.*;\n\nclass Main {\n   public static void main(String[] args) {\n      File dir = new File(\"C:\");\n      FilenameFilter filter = new FilenameFilter() {\n         public boolean accept\n         (File dir, String name) {\n            return name.startsWith(\"b\");\n        }\n      };\n      String[] children = dir.list(filter);\n      if (children == null) {\n         System.out.println(\"目录不存在或它不是一个目录\");\n      }\n      else {\n         for (int i=0; i < children.length; i++) {\n            String filename = children[i];\n            System.out.println(filename);\n         }\n      }\n   }\n}",
  "options": [
   "Build",
   "运行时异常",
   "build",
   "编译错误"
  ],
  "answer": 2,
  "explain": "实例「在指定目录中查找文件」的真实输出为 build ↵ build.xml（此处节选build）。来源：https://www.runoob.com/java/dir-search-file.html"
 },
 {
  "id": "real063",
  "book": "io",
  "type": "output",
  "source": "在线实例·遍历系统根目录",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.*;\n\nclass Main{\n    public static void main(String[] args){\n        File[] roots = File.listRoots();\n        System.out.println(\"系统所有根目录：\");\n        for (int i=0; i < roots.length; i++) {\n            System.out.println(roots[i].toString());\n        }\n    }\n}",
  "options": [
   "编译错误",
   "系统所有根目录：",
   "没有输出",
   "运行时异常"
  ],
  "answer": 1,
  "explain": "实例「遍历系统根目录」的真实输出为 系统所有根目录： ↵ C:\\ ↵ D:\\ ↵ E:\\ ↵ F:\\ ↵ G:\\ ↵ H:\\（此处节选系统所有根目录：）。来源：https://www.runoob.com/java/dir-root.html"
 },
 {
  "id": "real064",
  "book": "io",
  "type": "output",
  "source": "在线实例·查看当前工作目录",
  "prompt": "程序第一行输出是什么？",
  "code": "class Main {\n    public static void main(String[] args) {\n        String curDir = System.getProperty(\"user.dir\");\n        System.out.println(\"你当前的工作目录为 :\" + curDir);\n    }\n}",
  "options": [
   "运行时异常",
   "你当前的工作目录为 :/www/java",
   "没有输出",
   "编译错误"
  ],
  "answer": 1,
  "explain": "实例「查看当前工作目录」的真实输出为 你当前的工作目录为 :/www/java（此处节选你当前的工作目录为 :/www/java）。来源：https://www.runoob.com/java/dir-current.html"
 },
 {
  "id": "real065",
  "book": "io",
  "type": "output",
  "source": "在线实例·遍历目录",
  "prompt": "程序其中一行输出是什么？",
  "code": "import java.io.File;\n\npublic class Main {\n    public static void main(String[] argv) throws Exception {\n        System.out.println(\"遍历目录\");\n        File dir = new File(\"/www/java\"); //要遍历的目录\n        visitAllDirsAndFiles(dir);\n    }\n    public static void visitAllDirsAndFiles(File dir) {\n        System.out.println(dir);\n        if (dir.isDirectory()) {\n            String[] children = dir.list();\n            for (int i = 0; i < children.length; i++) {\n                visitAllDirsAndFiles(new File(dir, children[i]));\n            }\n        }\n    }\n}",
  "options": [
   "/www/java/Main$0.class",
   "/www/java/Main$1.class",
   "编译错误",
   "/www/java/Main$2.class"
  ],
  "answer": 1,
  "explain": "实例「遍历目录」的真实输出为 遍历目录 ↵ /www/java ↵ /www/java/Car.class ↵ /www/java/FileUtil.class ↵ /www/java/FileUtil.java ↵ /www/j（此处节选/www/java/Main$1.class）。来源：https://www.runoob.com/java/dir-traverse.html"
 },
 {
  "id": "real066",
  "book": "flow",
  "type": "output",
  "source": "在线实例·异常处理方法",
  "prompt": "程序其中一行输出是什么？",
  "code": "class ExceptionDemo\n{\n    public static void main(String[] args) {\n        try {\n            throw new Exception(\"My Exception\");\n        } catch (Exception e) {\n            System.err.println(\"Caught Exception\");\n            System.err.println(\"getMessage():\" + e.getMessage());\n            System.err.println(\"getLocalizedMessage():\" + e.getLocalizedMessage());\n            System.err.println(\"toString():\" + e);\n            System.err.println(\"printStackTrace():\");\n            e.printStackTrace();\n        }\n    }\n}",
  "options": [
   "at ExceptionDemo.main(ExceptionDemo.java:4)",
   "At ExceptionDemo.main(ExceptionDemo.java:5)",
   "at ExceptionDemo.main(ExceptionDemo.java:5)",
   "at ExceptionDemo.main(ExceptionDemo.java:6)"
  ],
  "answer": 2,
  "explain": "实例「异常处理方法」的真实输出为 Caught Exception ↵ getMessage():My Exception ↵ getLocalizedMessage():My Exception ↵ toString():java.（此处节选at ExceptionDemo.main(ExceptionDemo.java:5)）。来源：https://www.runoob.com/java/exception-method.html"
 },
 {
  "id": "real067",
  "book": "exception",
  "type": "output",
  "source": "在线实例·多个异常处理（多个catch）",
  "prompt": "程序第一行输出是什么？",
  "code": "class Demo\n{\n    int div(int a,int b) throws ArithmeticException,ArrayIndexOutOfBoundsException//在功能上通过throws的关键字声明该功能可能出现问题\n    {\n        int []arr = new int [a];\n\n        System.out.println(arr[4]);//制造的第一处异常\n\n        return a/b;//制造的第二处异常\n    }\n}\n\n\nclass ExceptionDemo\n{\n    public static void main(String[]args) //throws Exception\n    {\n        Demo d = new Demo();\n\n        try\n            {\n                int x = d.div(4,0);//程序运行截图中的三组示例 分别对应此处的三行代码\n                //int x = d.div(5,0);\n                //int x = d.div(4,1);\n                System.out.println(\"x=\"+x);\n        }\n        catch (ArithmeticException e)\n        {\n            System.out.println(e.toString());\n        }\n        catch (ArrayIndexOutOfBoundsException e)\n        {\n            System.out.println(e.toString());\n        }\n        catch (Exception e)//父类 写在此处是为了捕捉其\n// ...（示例节选）",
  "options": [
   "java.lang.ArrayIndexOutOfBoundsException: 5",
   "java.lang.ArrayIndexOutOfBoundsException: 4",
   "java.lang.ArrayIndexOutOfBoundsException: 3",
   "Java.lang.ArrayIndexOutOfBoundsException: 4"
  ],
  "answer": 1,
  "explain": "实例「多个异常处理（多个catch）」的真实输出为 java.lang.ArrayIndexOutOfBoundsException: 4 ↵ Over（此处节选java.lang.ArrayIndexOutOfBoundsException: 4）。来源：https://www.runoob.com/java/exception-hierarchy.html"
 },
 {
  "id": "real068",
  "book": "exception",
  "type": "output",
  "source": "在线实例·Finally的用法",
  "prompt": "程序其中一行输出是什么？",
  "code": "public class ExceptionDemo2 {\n   public static void main(String[] argv) {\n      new ExceptionDemo2().doTheWork();\n   }\n   public void doTheWork() {\n      Object o = null;\n      for (int i=0; i<5; i++) {\n         try {\n            o = makeObj(i);\n         }\n         catch (IllegalArgumentException e) {\n            System.err.println\n            (\"Error: (\"+ e.getMessage()+\").\");\n            return;\n         }\n         finally {\n            System.err.println(\"都已执行完毕\");\n            if (o==null)\n            System.exit(0);\n        }\n        System.out.println(o);\n      }\n   }\n   public Object makeObj(int type)\n   throws IllegalArgumentException {\n      if (type == 1)\n      throw new IllegalArgumentException\n      (\"不是指定的类型： \" + type);\n      return new Object();\n   }\n}",
  "options": [
   "Java.lang.Object@7852e922",
   "编译错误",
   "java.lang.Object@7852e922",
   "运行时异常"
  ],
  "answer": 2,
  "explain": "实例「Finally的用法」的真实输出为 都已执行完毕 ↵ java.lang.Object@7852e922 ↵ Error: (不是指定的类型：1). ↵ 都已执行完毕（此处节选java.lang.Object@7852e922）。来源：https://www.runoob.com/java/exception-finally.html"
 },
 {
  "id": "real069",
  "book": "exception",
  "type": "output",
  "source": "在线实例·使用 catch 处理异常",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main {\n    public static void main (String args[]) {\n        int array[]={20,20,40};\n        int num1=15,num2=10;\n        int result=10;\n        try{\n            result = num1/num2;\n            System.out.println(\"结果为 \" +result);\n            for(int i =5;i >=0; i--) {\n                System.out.println (\"数组的元素值为 \" +array[i]);\n            }\n        }\n        catch (Exception e) {\n            System.out.println(\"触发异常 : \"+e);\n        }\n    }\n}",
  "options": [
   "编译错误",
   "结果为 1",
   "结果为 0",
   "结果为 2"
  ],
  "answer": 1,
  "explain": "实例「使用 catch 处理异常」的真实输出为 结果为 1 ↵ 触发异常 : java.lang.ArrayIndexOutOfBoundsException: 5（此处节选结果为 1）。来源：https://www.runoob.com/java/exception-catch.html"
 },
 {
  "id": "real070",
  "book": "exception",
  "type": "output",
  "source": "在线实例·多线程异常处理",
  "prompt": "程序其中一行输出是什么？",
  "code": "class MyThread extends Thread{\n    public void run(){\n        System.out.println(\"Throwing in \" +\"MyThread\");\n        throw new RuntimeException();\n    }\n}\nclass Main {\n    public static void main(String[] args){\n        MyThread t = new MyThread();\n        t.start();\n        try{\n            Thread.sleep(1000);\n        }\n        catch (Exception x){\n            System.out.println(\"Caught it\" + x);\n        }\n        System.out.println(\"Exiting main\");\n    }\n}",
  "options": [
   "Exception in thread \"Thread-1\" java.lang.RuntimeException",
   "Exception in thread \"Thread-0\" java.lang.RuntimeException",
   "exception in thread \"Thread-0\" java.lang.RuntimeException",
   "Exception in thread \"Thread--1\" java.lang.RuntimeException"
  ],
  "answer": 1,
  "explain": "实例「多线程异常处理」的真实输出为 Throwing in MyThread ↵ Exception in thread \"Thread-0\" java.lang.RuntimeException ↵         at testap（此处节选Exception in thread \"Thread-0\" java.lang.RuntimeException）。来源：https://www.runoob.com/java/exception-thread.html"
 },
 {
  "id": "real071",
  "book": "exception",
  "type": "output",
  "source": "在线实例·获取异常的堆栈信息",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main{\n    public static void main (String args[]){\n        int array[]={20,20,40};\n        int num1=15,num2=10;\n        int result=10;\n        try{\n            result = num1/num2;\n            System.out.println(\"The result is\" +result);\n            for(int i =5; i>=0; i--) {\n                System.out.println(\"The value of array is\" +array[i]);\n            }\n        }\n        catch (Exception e) {\n            e.printStackTrace();\n        }\n    }\n}",
  "options": [
   "编译错误",
   "运行时异常",
   "The result is1",
   "the result is1"
  ],
  "answer": 2,
  "explain": "实例「获取异常的堆栈信息」的真实输出为 The result is1 ↵ java.lang.ArrayIndexOutOfBoundsException: 5 ↵         at testapp.Main.main(Main.jav（此处节选The result is1）。来源：https://www.runoob.com/java/exception-printstack.html"
 },
 {
  "id": "real072",
  "book": "flow",
  "type": "output",
  "source": "在线实例·重载方法异常处理",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main {\n    double method(int i) throws Exception{\n        return i/0;\n    }\n    boolean method(boolean b) {\n        return !b;\n    }\n    static double method(int x, double y) throws Exception  {\n        return x + y ;\n    }\n    static double method(double x, double y) {\n        return x + y - 3;\n    }\n    public static void main(String[] args) {\n        Main mn = new Main();\n        try{\n            System.out.println(method(10, 20.0));\n            System.out.println(method(10.0, 20));\n            System.out.println(method(10.0, 20.0));\n            System.out.println(mn.method(10));\n        }\n        catch (Exception ex){\n            System.out.println(\"exception occoure: \"+ ex);\n        }\n    }\n}",
  "options": [
   "30.0",
   "编译错误",
   "31.0",
   "29.0"
  ],
  "answer": 0,
  "explain": "实例「重载方法异常处理」的真实输出为 30.0 ↵ 27.0 ↵ 27.0 ↵ exception occoure: java.lang.ArithmeticException: / by zero（此处节选30.0）。来源：https://www.runoob.com/java/exception-overloaded-method.html"
 },
 {
  "id": "real073",
  "book": "exception",
  "type": "output",
  "source": "在线实例·链试异常",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main {\n    public static void main (String args[])throws Exception  {\n        int n=20,result=0;\n        try{\n            result=n/0;\n            System.out.println(\"结果为\"+result);\n        }\n        catch(ArithmeticException ex){\n            System.out.println(\"发算术异常: \"+ex);\n            try {\n                throw new NumberFormatException();\n            }\n            catch(NumberFormatException ex1) {\n                System.out.println(\"手动抛出链试异常 : \"+ex1);\n            }\n        }\n    }\n}",
  "options": [
   "发算术异常: java.lang.ArithmeticException: / by zero",
   "编译错误",
   "运行时异常",
   "没有输出"
  ],
  "answer": 0,
  "explain": "实例「链试异常」的真实输出为 发算术异常: java.lang.ArithmeticException: / by zero ↵ 手动抛出链试异常 : java.lang.NumberFormatException（此处节选发算术异常: java.lang.ArithmeticException: / by zero）。来源：https://www.runoob.com/java/exception-chain.html"
 },
 {
  "id": "real074",
  "book": "exception",
  "type": "output",
  "source": "在线实例·自定义异常",
  "prompt": "程序第一行输出是什么？",
  "code": "class WrongInputException extends Exception {  // 自定义的类\n    WrongInputException(String s) {\n        super(s);\n    }\n}\nclass Input {\n    void method() throws WrongInputException {\n        throw new WrongInputException(\"Wrong input\"); // 抛出自定义的类\n    }\n}\nclass TestInput {\n    public static void main(String[] args){\n        try {\n            new Input().method();\n        }\n        catch(WrongInputException wie) {\n            System.out.println(wie.getMessage());\n        }\n    }\n}",
  "options": [
   "编译错误",
   "运行时异常",
   "wrong input",
   "Wrong input"
  ],
  "answer": 3,
  "explain": "实例「自定义异常」的真实输出为 Wrong input（此处节选Wrong input）。来源：https://www.runoob.com/java/exception-user.html"
 },
 {
  "id": "real075",
  "book": "collection",
  "type": "output",
  "source": "在线实例·数字求和运算",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main {\n    public static void main(String[] args) {\n        int limit=100;\n        int sum=0;\n        int i=1;\n        do\n        {\n            sum=sum+i;\n            i++;\n        }\n        while(i<=limit);\n        System.out.println(\"sum=\"+sum);\n    }\n}",
  "options": [
   "sum=5049",
   "Sum=5050",
   "sum=5051",
   "sum=5050"
  ],
  "answer": 3,
  "explain": "实例「数字求和运算」的真实输出为 sum=5050（此处节选sum=5050）。来源：https://www.runoob.com/java/data-add.html"
 },
 {
  "id": "real076",
  "book": "collection",
  "type": "output",
  "source": "在线实例·利用堆栈将中缀表达式转换成后缀",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.IOException;\n\npublic class InToPost {\n   private Stack theStack;\n   private String input;\n   private String output = \"\";\n   public InToPost(String in) {\n      input = in;\n      int stackSize = input.length();\n      theStack = new Stack(stackSize);\n   }\n   public String doTrans() {\n      for (int j = 0; j < input.length(); j++) {\n         char ch = input.charAt(j);\n         switch (ch) {\n            case '+':\n            case '-':\n            gotOper(ch, 1);\n            break;\n            case '*':\n            case '/':\n            gotOper(ch, 2);\n            break;\n            case '(':\n            theStack.push(ch);\n            break;\n            case ')':\n            gotParen(ch);\n            break;\n            default:\n            output = output + ch;\n            break;\n         }\n      }\n      while (!theStack.isEmpty(\n// ...（示例节选）",
  "options": [
   "编译错误",
   "123*5/+7-36/+",
   "125*5/+7-36/+",
   "124*5/+7-36/+"
  ],
  "answer": 3,
  "explain": "实例「利用堆栈将中缀表达式转换成后缀」的真实输出为 124*5/+7-36/+ ↵ Postfix is 124*5/+7-36/+（此处节选124*5/+7-36/+）。来源：https://www.runoob.com/java/data-intopost.html"
 },
 {
  "id": "real077",
  "book": "collection",
  "type": "output",
  "source": "在线实例·在链表（LinkedList）的开头和结",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.LinkedList;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<String> lList = new LinkedList<String>();\n        lList.add(\"1\");\n        lList.add(\"2\");\n        lList.add(\"3\");\n        lList.add(\"4\");\n        lList.add(\"5\");\n        System.out.println(lList);\n        lList.addFirst(\"0\");\n        System.out.println(lList);\n        lList.addLast(\"6\");\n        System.out.println(lList);\n    }\n}",
  "options": [
   "编译错误",
   "2, 2, 3, 4, 5",
   "1, 2, 3, 4, 5",
   "0, 2, 3, 4, 5"
  ],
  "answer": 2,
  "explain": "实例「在链表（LinkedList）的开头和结」的真实输出为 1, 2, 3, 4, 5 ↵ 0, 1, 2, 3, 4, 5 ↵ 0, 1, 2, 3, 4, 5, 6（此处节选1, 2, 3, 4, 5）。来源：https://www.runoob.com/java/data-insert.html"
 },
 {
  "id": "real078",
  "book": "collection",
  "type": "output",
  "source": "在线实例·获取链表（LinkedList）的第一个",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.LinkedList;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<String> lList = new LinkedList<String>();\n        lList.add(\"100\");\n        lList.add(\"200\");\n        lList.add(\"300\");\n        lList.add(\"400\");\n        lList.add(\"500\");\n        System.out.println(\"链表的第一个元素是：\" + lList.getFirst());\n        System.out.println(\"链表的最后一个元素是：\" + lList.getLast());\n    }\n}",
  "options": [
   "链表的第一个元素是：100",
   "编译错误",
   "链表的第一个元素是：99",
   "链表的第一个元素是：101"
  ],
  "answer": 0,
  "explain": "实例「获取链表（LinkedList）的第一个」的真实输出为 链表的第一个元素是：100 ↵ 链表的最后一个元素是：500（此处节选链表的第一个元素是：100）。来源：https://www.runoob.com/java/data-element.html"
 },
 {
  "id": "real079",
  "book": "collection",
  "type": "output",
  "source": "在线实例·删除链表中的元素",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.*;\n\npublic class Main {\n   public static void main(String[] args) {\n      LinkedList<String> lList = new LinkedList<String>();\n      lList.add(\"1\");\n      lList.add(\"8\");\n      lList.add(\"6\");\n      lList.add(\"4\");\n      lList.add(\"5\");\n      System.out.println(lList);\n      lList.subList(2, 4).clear();\n      System.out.println(lList);\n   }\n}",
  "options": [
   "[1, 8, 6, 4, 5]",
   "[0, 8, 6, 4, 5]",
   "编译错误",
   "[2, 8, 6, 4, 5]"
  ],
  "answer": 0,
  "explain": "实例「删除链表中的元素」的真实输出为 [1, 8, 6, 4, 5] ↵ [1, 8, 5]（此处节选[1, 8, 6, 4, 5]）。来源：https://www.runoob.com/java/data-replace.html"
 },
 {
  "id": "real080",
  "book": "collection",
  "type": "output",
  "source": "在线实例·获取向量元素的索引值",
  "prompt": "程序其中一行输出是什么？",
  "code": "import java.util.Collections;\nimport java.util.Vector;\n\npublic class Main {\n   public static void main(String[] args) {\n      Vector v = new Vector();\n      v.add(\"X\");\n      v.add(\"M\");\n      v.add(\"D\");\n      v.add(\"A\");\n      v.add(\"O\");\n      Collections.sort(v);\n      System.out.println(v);\n      int index = Collections.binarySearch(v, \"D\");\n      System.out.println(\"元素索引值为 : \" + index);\n   }\n}",
  "options": [
   "元素索引值为 : 2",
   "元素索引值为 : 0",
   "元素索引值为 : 1",
   "编译错误"
  ],
  "answer": 2,
  "explain": "实例「获取向量元素的索引值」的真实输出为 [A, D, M, O, X] ↵ 元素索引值为 : 1（此处节选元素索引值为 : 1）。来源：https://www.runoob.com/java/data-vecsort.html"
 },
 {
  "id": "real081",
  "book": "collection",
  "type": "output",
  "source": "在线实例·栈的实现",
  "prompt": "程序第一行输出是什么？",
  "code": "public class MyStack {\n   private int maxSize;\n   private long[] stackArray;\n   private int top;\n   public MyStack(int s) {\n      maxSize = s;\n      stackArray = new long[maxSize];\n      top = -1;\n   }\n   public void push(long j) {\n      stackArray[++top] = j;\n   }\n   public long pop() {\n      return stackArray[top--];\n   }\n   public long peek() {\n      return stackArray[top];\n   }\n   public boolean isEmpty() {\n      return (top == -1);\n   }\n   public boolean isFull() {\n      return (top == maxSize - 1);\n   }\n   public static void main(String[] args) {\n      MyStack theStack = new MyStack(10);\n      theStack.push(10);\n      theStack.push(20);\n      theStack.push(30);\n      theStack.push(40);\n      theStack.push(50);\n      while (!theStack.isEmpty()) {\n         long value = theStack.pop();\n         System.out.print(value);\n         System.\n// ...（示例节选）",
  "options": [
   "49 40 30 20 10",
   "编译错误",
   "50 40 30 20 10",
   "51 40 30 20 10"
  ],
  "answer": 2,
  "explain": "实例「栈的实现」的真实输出为 50 40 30 20 10（此处节选50 40 30 20 10）。来源：https://www.runoob.com/java/data-stack.html"
 },
 {
  "id": "real082",
  "book": "collection",
  "type": "output",
  "source": "在线实例·链表元素查找",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.LinkedList;\n\npublic class Main {\n   public static void main(String[] args) {\n      LinkedList lList = new LinkedList();\n      lList.add(\"1\");\n      lList.add(\"2\");\n      lList.add(\"3\");\n      lList.add(\"4\");\n      lList.add(\"5\");\n      lList.add(\"2\");\n      System.out.println(\"元素 2 第一次出现的位置：\" + lList.indexOf(\"2\"));\n      System.out.println(\"元素 2 最后一次出现的位置：\"+ lList.lastIndexOf(\"2\"));\n   }\n}",
  "options": [
   "编译错误",
   "元素 1 第一次出现的位置：1",
   "元素 3 第一次出现的位置：1",
   "元素 2 第一次出现的位置：1"
  ],
  "answer": 3,
  "explain": "实例「链表元素查找」的真实输出为 元素 2 第一次出现的位置：1 ↵ 元素 2 最后一次出现的位置：5（此处节选元素 2 第一次出现的位置：1）。来源：https://www.runoob.com/java/data-search.html"
 },
 {
  "id": "real083",
  "book": "api",
  "type": "output",
  "source": "在线实例·压栈出栈的方法实现字符串反转",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.IOException;\n\npublic class StringReverserThroughStack {\n   private String input;\n   private String output;\n   public StringReverserThroughStack(String in) {\n      input = in;\n   }\n   public String doRev() {\n      int stackSize = input.length();\n      Stack theStack = new Stack(stackSize);\n      for (int i = 0; i < input.length(); i++) {\n         char ch = input.charAt(i);\n         theStack.push(ch);\n      }\n      output = \"\";\n      while (!theStack.isEmpty()) {\n         char ch = theStack.pop();\n         output = output + ch;\n      }\n      return output;\n   }\n   public static void main(String[] args)\n   throws IOException {\n      String input = \"www.w3cschool.cc\";\n      String output;\n      StringReverserThroughStack theReverser =\n      new StringReverserThroughStack(input);\n      output = theReverser.doRev();\n      System.\n// ...（示例节选）",
  "options": [
   "运行时异常",
   "没有输出",
   "反转前： www.w3cschool.cc",
   "编译错误"
  ],
  "answer": 2,
  "explain": "实例「压栈出栈的方法实现字符串反转」的真实输出为 反转前： www.w3cschool.cc ↵ 反转后： cc.loohcsc3w.www（此处节选反转前： www.w3cschool.cc）。来源：https://www.runoob.com/java/data-reverse.html"
 },
 {
  "id": "real084",
  "book": "collection",
  "type": "output",
  "source": "在线实例·队列（Queue）用法",
  "prompt": "程序其中一行输出是什么？",
  "code": "import java.util.LinkedList;\nimport java.util.Queue;\n\npublic class Main {\n    public static void main(String[] args) {\n        //add()和remove()方法在失败的时候会抛出异常(不推荐)\n        Queue<String> queue = new LinkedList<String>();\n        //添加元素\n        queue.offer(\"a\");\n        queue.offer(\"b\");\n        queue.offer(\"c\");\n        queue.offer(\"d\");\n        queue.offer(\"e\");\n        for(String q : queue){\n            System.out.println(q);\n        }\n        System.out.println(\"===\");\n        System.out.println(\"poll=\"+queue.poll()); //返回第一个元素，并在队列中删除\n        for(String q : queue){\n            System.out.println(q);\n        }\n        System.out.println(\"===\");\n        System.out.println(\"element=\"+queue.element()); //返回第一个元素\n        for(String q : queue){\n            System.out.println(q);\n        }\n        System.out.println(\"===\");\n        System.out.p\n// ...（示例节选）",
  "options": [
   "编译错误",
   "Poll=a",
   "运行时异常",
   "poll=a"
  ],
  "answer": 3,
  "explain": "实例「队列（Queue）用法」的真实输出为 a ↵ b ↵ c ↵ d ↵ e ↵ === ↵ poll=a ↵ b ↵ c ↵ d ↵ e ↵ === ↵ element=b ↵ b ↵ c ↵ d ↵ e ↵ === ↵ peek=b ↵ （此处节选poll=a）。来源：https://www.runoob.com/java/data-queue.html"
 },
 {
  "id": "real085",
  "book": "collection",
  "type": "output",
  "source": "在线实例·获取向量的最大元素",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Collections;\nimport java.util.Vector;\n\npublic class Main {\n   public static void main(String[] args) {\n      Vector v = new Vector();\n      v.add(new Double(\"3.4324\"));\n      v.add(new Double(\"3.3532\"));\n      v.add(new Double(\"3.342\"));\n      v.add(new Double(\"3.349\"));\n      v.add(new Double(\"2.3\"));\n      Object obj = Collections.max(v);\n      System.out.println(\"最大元素是：\"+obj);\n   }\n}",
  "options": [
   "最大元素是：3.4324",
   "编译错误",
   "最大元素是：2.4324",
   "最大元素是：4.4324"
  ],
  "answer": 0,
  "explain": "实例「获取向量的最大元素」的真实输出为 最大元素是：3.4324（此处节选最大元素是：3.4324）。来源：https://www.runoob.com/java/data-vec-max.html"
 },
 {
  "id": "real086",
  "book": "collection",
  "type": "output",
  "source": "在线实例·链表修改",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.LinkedList;\n\npublic class Main {\n   public static void main(String[] a) {\n      LinkedList officers = new LinkedList();\n      officers.add(\"B\");\n      officers.add(\"B\");\n      officers.add(\"T\");\n      officers.add(\"H\");\n      officers.add(\"P\");\n      System.out.println(officers);\n      officers.set(2, \"M\");\n      System.out.println(officers);\n   }\n}",
  "options": [
   "[B, B, T, H, P]",
   "没有输出",
   "编译错误",
   "运行时异常"
  ],
  "answer": 0,
  "explain": "实例「链表修改」的真实输出为 [B, B, T, H, P] ↵ [B, B, M, H, P]（此处节选[B, B, T, H, P]）。来源：https://www.runoob.com/java/data-update.html"
 },
 {
  "id": "real087",
  "book": "collection",
  "type": "output",
  "source": "在线实例·旋转向量",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Collections;\nimport java.util.Vector;\n\npublic class Main {\n   public static void main(String[] args) {\n      Vector<String> v = new Vector();\n      v.add(\"1\");\n      v.add(\"2\");\n      v.add(\"3\");\n      v.add(\"4\");\n      v.add(\"5\");\n      System.out.println(v);\n      Collections.swap(v, 0, 4);\n      System.out.println(\"旋转后\");\n      System.out.println(v);\n   }\n}",
  "options": [
   "2 2 3 4 5",
   "1 2 3 4 5",
   "编译错误",
   "0 2 3 4 5"
  ],
  "answer": 1,
  "explain": "实例「旋转向量」的真实输出为 1 2 3 4 5 ↵ 旋转后 ↵ 5 2 3 4 1（此处节选1 2 3 4 5）。来源：https://www.runoob.com/java/data-swap.html"
 },
 {
  "id": "real088",
  "book": "api",
  "type": "output",
  "source": "在线实例·数组转集合",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.*;\nimport java.io.*;\n\npublic class ArrayToCollection{\n   public static void main(String args[])\n   throws IOException{\n      int n = 5;         // 5 个元素\n      String[] name = new String[n];\n      for(int i = 0; i < n; i++){\n         name[i] = String.valueOf(i);\n      }\n      List<String> list = Arrays.asList(name);\n      System.out.println();\n      for(String li: list){\n         String str = li;\n         System.out.print(str + \" \");\n      }\n   }\n}",
  "options": [
   "-1 1 2 3 4",
   "编译错误",
   "0 1 2 3 4",
   "1 1 2 3 4"
  ],
  "answer": 2,
  "explain": "实例「数组转集合」的真实输出为 0 1 2 3 4（此处节选0 1 2 3 4）。来源：https://www.runoob.com/java/collection-array.html"
 },
 {
  "id": "real089",
  "book": "collection",
  "type": "output",
  "source": "在线实例·集合比较",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Collections;\nimport java.util.Set;\nimport java.util.TreeSet;\n\nclass Main {\n    public static void main(String[] args) {\n        String[] coins = { \"Penny\", \"nickel\", \"dime\", \"Quarter\", \"dollar\" };\n        Set<String> set = new TreeSet<String>();\n        for (int i = 0; i < coins.length; i++) {\n            set.add(coins[i]);\n        }\n        System.out.println(Collections.min(set));\n        System.out.println(Collections.min(set, String.CASE_INSENSITIVE_ORDER));\n        for (int i = 0; i <= 10; i++) {\n            System.out.print(\"-\");\n        }\n        System.out.println(\"\");\n        System.out.println(Collections.max(set));\n        System.out.println(Collections.max(set, String.CASE_INSENSITIVE_ORDER));\n    }\n}",
  "options": [
   "编译错误",
   "Penny",
   "penny",
   "运行时异常"
  ],
  "answer": 1,
  "explain": "实例「集合比较」的真实输出为 Penny ↵ dime ↵ ----------- ↵ nickel ↵ Quarter（此处节选Penny）。来源：https://www.runoob.com/java/collection-compare.html"
 },
 {
  "id": "real090",
  "book": "collection",
  "type": "output",
  "source": "在线实例·HashMap遍历",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.*;\n\npublic class Main {\n   public static void main(String[] args) {\n      HashMap< String, String> hMap =\n      new HashMap< String, String>();\n      hMap.put(\"1\", \"1st\");\n      hMap.put(\"2\", \"2nd\");\n      hMap.put(\"3\", \"3rd\");\n      Collection cl = hMap.values();\n      Iterator itr = cl.iterator();\n      while (itr.hasNext()) {\n         System.out.println(itr.next());\n     }\n   }\n}",
  "options": [
   "编译错误",
   "没有输出",
   "1st",
   "运行时异常"
  ],
  "answer": 2,
  "explain": "实例「HashMap遍历」的真实输出为 1st ↵ 2nd ↵ 3rd（此处节选1st）。来源：https://www.runoob.com/java/collection-iterate.html"
 },
 {
  "id": "real091",
  "book": "collection",
  "type": "output",
  "source": "在线实例·集合长度",
  "prompt": "程序其中一行输出是什么？",
  "code": "import java.util.*;\n\npublic class Main {\n   public static void main(String [] args) {\n      System.out.println( \"集合实例!\\n\" );\n      int size;\n      HashSet collection = new HashSet ();\n      String str1 = \"Yellow\", str2 = \"White\", str3 =\n      \"Green\", str4 = \"Blue\";\n      Iterator iterator;\n      collection.add(str1);\n      collection.add(str2);\n      collection.add(str3);\n      collection.add(str4);\n      System.out.print(\"集合数据: \");\n      iterator = collection.iterator();\n      while (iterator.hasNext()){\n         System.out.print(iterator.next() + \" \");\n      }\n      System.out.println();\n      size = collection.size();\n      if (collection.isEmpty()){\n         System.out.println(\"集合是空的\");\n      }\n      else{\n         System.out.println( \"集合长度: \" + size);\n      }\n      System.out.println();\n   }\n}",
  "options": [
   "集合长度: 4",
   "编译错误",
   "集合长度: 3",
   "集合长度: 5"
  ],
  "answer": 0,
  "explain": "实例「集合长度」的真实输出为 集合实例! ↵  ↵ 集合数据: White Yellow Blue Green ↵ 集合长度: 4（此处节选集合长度: 4）。来源：https://www.runoob.com/java/collection-size.html"
 },
 {
  "id": "real092",
  "book": "collection",
  "type": "output",
  "source": "在线实例·集合打乱顺序",
  "prompt": "程序其中一行输出是什么？",
  "code": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> list = new ArrayList<Integer>();\n        for (int i = 0; i < 10; i++)\n            list.add(new Integer(i));\n        System.out.println(\"打乱前:\");\n        System.out.println(list);\n\n        for (int i = 1; i < 6; i++) {\n            System.out.println(\"第\" + i + \"次打乱：\");\n            Collections.shuffle(list);\n            System.out.println(list);\n        }\n    }\n}",
  "options": [
   "编译错误",
   "[1, 1, 2, 3, 4, 5, 6, 7, 8, 9]",
   "[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]",
   "[-1, 1, 2, 3, 4, 5, 6, 7, 8, 9]"
  ],
  "answer": 2,
  "explain": "实例「集合打乱顺序」的真实输出为 打乱前: ↵ [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] ↵ 第1次打乱： ↵ [2, 0, 5, 1, 4, 9, 7, 6, 3, 8] ↵ 第2次打乱： ↵ [2, 6, 4,（此处节选[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]）。来源：https://www.runoob.com/java/collection-shuffle.html"
 },
 {
  "id": "real093",
  "book": "collection",
  "type": "output",
  "source": "在线实例·集合遍历",
  "prompt": "程序其中一行输出是什么？",
  "code": "import java.util.ArrayList;\nimport java.util.HashSet;\nimport java.util.Iterator;\nimport java.util.List;\nimport java.util.Set;\n\npublic class Main {\n\n   public static void main(String[] args) {\n      // List集合的遍历\n      listTest();\n      // Set集合的遍历\n      setTest();\n   }\n\n   private static void setTest() {\n      Set<String> set = new HashSet<String>();\n      set.add(\"JAVA\");\n      set.add(\"C\");\n      set.add(\"C++\");\n      // 重复数据添加失败\n      set.add(\"JAVA\");\n      set.add(\"JAVASCRIPT\");\n\n      // 使用iterator遍历set集合\n      Iterator<String> it = set.iterator();\n      while (it.hasNext()) {\n         String value = it.next();\n         System.out.println(value);\n      }\n\n      // 使用增强for循环遍历set集合\n      for(String s: set){\n         System.out.println(s);\n      }\n   }\n\n   // 遍历list集合\n   private static void listTest() {\n      List<String> list = new Arr\n// ...（示例节选）",
  "options": [
   "www.runoob.com",
   "编译错误",
   "运行时异常",
   "Www.runoob.com"
  ],
  "answer": 0,
  "explain": "实例「集合遍历」的真实输出为 菜 ↵ 鸟 ↵ 教 ↵ 程 ↵ www.runoob.com ↵ 菜 ↵ 鸟 ↵ 教 ↵ 程 ↵ www.runoob.com ↵ 菜 ↵ 鸟 ↵ 教 ↵ 程 ↵ www.runoob.com ↵ J（此处节选www.runoob.com）。来源：https://www.runoob.com/java/collection-iterator.html"
 },
 {
  "id": "real094",
  "book": "collection",
  "type": "output",
  "source": "在线实例·集合反转",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.ArrayList;\nimport java.util.Collections;\nimport java.util.List;\nimport java.util.ListIterator;\n\nclass Main {\n   public static void main(String[] args) {\n      String[] coins = { \"A\", \"B\", \"C\", \"D\", \"E\" };\n      List l = new ArrayList();\n      for (int i = 0; i < coins.length; i++)\n         l.add(coins[i]);\n      ListIterator liter = l.listIterator();\n      System.out.println(\"反转前\");\n      while (liter.hasNext())\n         System.out.println(liter.next());\n      Collections.reverse(l);\n      liter = l.listIterator();\n      System.out.println(\"反转后\");\n      while (liter.hasNext())\n         System.out.println(liter.next());\n   }\n}",
  "options": [
   "运行时异常",
   "反转前",
   "没有输出",
   "编译错误"
  ],
  "answer": 1,
  "explain": "实例「集合反转」的真实输出为 反转前 ↵ A ↵ B ↵ C ↵ D ↵ E ↵ 反转后 ↵ E ↵ D ↵ C ↵ B ↵ A（此处节选反转前）。来源：https://www.runoob.com/java/collection-reverse.html"
 },
 {
  "id": "real095",
  "book": "collection",
  "type": "output",
  "source": "在线实例·删除集合中指定元素",
  "prompt": "程序其中一行输出是什么？",
  "code": "import java.util.*;\n\npublic class Main {\n   public static void main(String [] args) {\n      System.out.println( \"集合实例!\\n\" );\n      int size;\n      HashSet collection = new HashSet ();\n      String str1 = \"Yellow\", str2 = \"White\", str3 =\n      \"Green\", str4 = \"Blue\";\n      Iterator iterator;\n      collection.add(str1);\n      collection.add(str2);\n      collection.add(str3);\n      collection.add(str4);\n      System.out.print(\"集合数据: \");\n      iterator = collection.iterator();\n      while (iterator.hasNext()){\n         System.out.print(iterator.next() + \" \");\n      }\n      System.out.println();\n      collection.remove(str2);\n      System.out.println(\"删除之后 [\" + str2 + \"]\\n\");\n      System.out.print(\"现在集合的数据是: \");\n      iterator = collection.iterator();\n      while (iterator.hasNext()){\n         System.out.print(iterator.next() + \" \");\n      }\n\n// ...（示例节选）",
  "options": [
   "集合大小: 2",
   "集合大小: 4",
   "编译错误",
   "集合大小: 3"
  ],
  "answer": 3,
  "explain": "实例「删除集合中指定元素」的真实输出为 集合实例! ↵  ↵ 集合数据: White Yellow Blue Green ↵ 删除之后 [White] ↵  ↵ 现在集合的数据是: Yellow Blue Green ↵ 集合大小: 3（此处节选集合大小: 3）。来源：https://www.runoob.com/java/collection-remove.html"
 },
 {
  "id": "real096",
  "book": "collection",
  "type": "output",
  "source": "在线实例·只读集合",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.ArrayList;\nimport java.util.Arrays;\nimport java.util.Collections;\nimport java.util.HashMap;\nimport java.util.HashSet;\nimport java.util.List;\nimport java.util.Map;\nimport java.util.Set;\n\npublic class Main {\n   public static void main(String[] argv)\n   throws Exception {\n      List stuff = Arrays.asList(new String[] { \"a\", \"b\" });\n      List list = new ArrayList(stuff);\n      list = Collections.unmodifiableList(list);\n      try {\n         list.set(0, \"new value\");\n      }\n        catch (UnsupportedOperationException e) {\n      }\n      Set set = new HashSet(stuff);\n      set = Collections.unmodifiableSet(set);\n      Map map = new HashMap();\n      map = Collections.unmodifiableMap(map);\n      System.out.println(\"集合现在是只读\");\n   }\n}",
  "options": [
   "没有输出",
   "运行时异常",
   "编译错误",
   "集合现在是只读"
  ],
  "answer": 3,
  "explain": "实例「只读集合」的真实输出为 集合现在是只读（此处节选集合现在是只读）。来源：https://www.runoob.com/java/collection-readonly.html"
 },
 {
  "id": "real097",
  "book": "collection",
  "type": "output",
  "source": "在线实例·集合输出",
  "prompt": "程序其中一行输出是什么？",
  "code": "import java.util.*;\n\npublic class Main{\n   public static void main(String[] args) {\n      System.out.println(\"TreeMap 实例！\\n\");\n      TreeMap tMap = new TreeMap();\n      tMap.put(1, \"Sunday\");\n      tMap.put(2, \"Monday\");\n      tMap.put(3, \"Tuesday\");\n      tMap.put(4, \"Wednesday\");\n      tMap.put(5, \"Thursday\");\n      tMap.put(6, \"Friday\");\n      tMap.put(7, \"Saturday\");\n      System.out.println(\"TreeMap 键：\"\n      + tMap.keySet());\n      System.out.println(\"TreeMap 值：\"\n      + tMap.values());\n      System.out.println(\"键为 5 的值为: \" + tMap.get(5)+ \"\\n\");\n      System.out.println(\"第一个键: \" + tMap.firstKey()\n      + \" Value: \"\n      + tMap.get(tMap.firstKey()) + \"\\n\");\n      System.out.println(\"最后一个键: \" + tMap.lastKey()\n      + \" Value: \"+ tMap.get(tMap.lastKey()) + \"\\n\");\n      System.out.println(\"移除第一个数据: \"\n      + tMap.remove(tMap.firstKey()\n// ...（示例节选）",
  "options": [
   "TreeMap 键：[0, 2, 3, 4, 5, 6, 7]",
   "TreeMap 键：[1, 2, 3, 4, 5, 6, 7]",
   "TreeMap 键：[2, 2, 3, 4, 5, 6, 7]",
   "treeMap 键：[1, 2, 3, 4, 5, 6, 7]"
  ],
  "answer": 1,
  "explain": "实例「集合输出」的真实输出为 TreeMap 实例！ ↵  ↵ TreeMap 键：[1, 2, 3, 4, 5, 6, 7] ↵ TreeMap 值：[Sunday, Monday, Tuesday, Wednesday, Th（此处节选TreeMap 键：[1, 2, 3, 4, 5, 6, 7]）。来源：https://www.runoob.com/java/collection-print.html"
 },
 {
  "id": "real098",
  "book": "api",
  "type": "output",
  "source": "在线实例·集合转数组",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.*;\n\npublic class Main{\n   public static void main(String[] args){\n      List<String> list = new ArrayList<String>();\n      list.add(\"菜\");\n      list.add(\"鸟\");\n      list.add(\"教\");\n      list.add(\"程\");\n      list.add(\"www.runoob.com\");\n      String[] s1 = list.toArray(new String[0]);\n      for(int i = 0; i < s1.length; ++i){\n         String contents = s1[i];\n         System.out.print(contents);\n     }\n   }\n}",
  "options": [
   "没有输出",
   "编译错误",
   "菜鸟教程www.runoob.com",
   "运行时异常"
  ],
  "answer": 2,
  "explain": "实例「集合转数组」的真实输出为 菜鸟教程www.runoob.com（此处节选菜鸟教程www.runoob.com）。来源：https://www.runoob.com/java/collection-conversion.html"
 },
 {
  "id": "real099",
  "book": "collection",
  "type": "output",
  "source": "在线实例·List 循环移动元素",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.*;\n\npublic class Main {\n   public static void main(String[] args) {\n      List list = Arrays.asList(\"one Two three Four five six\".split(\" \"));\n      System.out.println(\"List :\"+list);\n      Collections.rotate(list, 3);\n      System.out.println(\"rotate: \" + list);\n   }\n}",
  "options": [
   "list :[one, Two, three, Four, five, six]",
   "运行时异常",
   "编译错误",
   "List :[one, Two, three, Four, five, six]"
  ],
  "answer": 3,
  "explain": "实例「List 循环移动元素」的真实输出为 List :[one, Two, three, Four, five, six] ↵ rotate: [Four, five, six, one, Two, three]（此处节选List :[one, Two, three, Four, five, six]）。来源：https://www.runoob.com/java/collection-rotate.html"
 },
 {
  "id": "real100",
  "book": "collection",
  "type": "output",
  "source": "在线实例·查找 List 中的最大最小值",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.*;\n\npublic class Main {\n   public static void main(String[] args) {\n      List list = Arrays.asList(\"one Two three Four five six one three Four\".split(\" \"));\n      System.out.println(list);\n      System.out.println(\"最大值: \" + Collections.max(list));\n      System.out.println(\"最小值: \" + Collections.min(list));\n   }\n}",
  "options": [
   "没有输出",
   "[one, Two, three, Four, five, six, one, three, Four]",
   "运行时异常",
   "编译错误"
  ],
  "answer": 1,
  "explain": "实例「查找 List 中的最大最小值」的真实输出为 [one, Two, three, Four, five, six, one, three, Four] ↵ 最大值: three ↵ 最小值: Four（此处节选[one, Two, three, Four, five, six, one, three, Four]）。来源：https://www.runoob.com/java/collection-minmax.html"
 },
 {
  "id": "real101",
  "book": "collection",
  "type": "output",
  "source": "在线实例·使用 Enumeration 遍历 HashTable",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Enumeration;\nimport java.util.Hashtable;\n\npublic class Main {\n   public static void main(String[] args) {\n      Hashtable ht = new Hashtable();\n      ht.put(\"1\", \"One\");\n      ht.put(\"2\", \"Two\");\n      ht.put(\"3\", \"Three\");\n      Enumeration e = ht.elements();\n      while(e.hasMoreElements()){\n         System.out.println(e.nextElement());\n      }\n   }\n}",
  "options": [
   "编译错误",
   "运行时异常",
   "three",
   "Three"
  ],
  "answer": 3,
  "explain": "实例「使用 Enumeration 遍历 HashTable」的真实输出为 Three ↵ Two ↵ One（此处节选Three）。来源：https://www.runoob.com/java/collection-enumeration.html"
 },
 {
  "id": "real102",
  "book": "collection",
  "type": "output",
  "source": "在线实例·集合中添加不同类型元素",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Map;\nimport java.util.Set;\nimport java.util.SortedMap;\nimport java.util.SortedSet;\nimport java.util.TreeMap;\nimport java.util.TreeSet;\n\nimport java.util.ArrayList;\nimport java.util.Collection;\nimport java.util.HashMap;\nimport java.util.HashSet;\nimport java.util.Iterator;\nimport java.util.LinkedHashMap;\nimport java.util.LinkedHashSet;\nimport java.util.LinkedList;\nimport java.util.List;\n\n\npublic class Main {\n   public static void main(String[] args) {\n      List lnkLst = new LinkedList();\n      lnkLst.add(\"element1\");\n      lnkLst.add(\"element2\");\n      lnkLst.add(\"element3\");\n      lnkLst.add(\"element4\");\n      displayAll(lnkLst);\n      List aryLst = new ArrayList();\n      aryLst.add(\"x\");\n      aryLst.add(\"y\");\n      aryLst.add(\"z\");\n      aryLst.add(\"w\");\n      displayAll(aryLst);\n      Set hashSet = new HashSet();\n     \n// ...（示例节选）",
  "options": [
   "element1 element2 element3 element4",
   "编译错误",
   "运行时异常",
   "Element1 element2 element3 element4"
  ],
  "answer": 0,
  "explain": "实例「集合中添加不同类型元素」的真实输出为 element1 element2 element3 element4 ↵ x y z w ↵ set3 set2 set4 set1 ↵ 1 2 3 4 ↵ one two three four ↵（此处节选element1 element2 element3 element4）。来源：https://www.runoob.com/java/collection-all.html"
 },
 {
  "id": "real103",
  "book": "collection",
  "type": "output",
  "source": "在线实例·List 元素替换",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.*;\n\npublic class Main {\n   public static void main(String[] args) {\n      List list = Arrays.asList(\"one Two three Four five six one three Four\".split(\" \"));\n      System.out.println(\"List :\"+list);\n      Collections.replaceAll(list, \"one\", \"hundrea\");\n      System.out.println(\"replaceAll: \" + list);\n   }\n}",
  "options": [
   "运行时异常",
   "编译错误",
   "list :[one, Two, three, Four, five, six, one, three, Four]",
   "List :[one, Two, three, Four, five, six, one, three, Four]"
  ],
  "answer": 3,
  "explain": "实例「List 元素替换」的真实输出为 List :[one, Two, three, Four, five, six, one, three, Four] ↵ replaceAll: [hundrea, Two, three, Four,（此处节选List :[one, Two, three, Four, five, six, one, three, Four]）。来源：https://www.runoob.com/java/collection-replace.html"
 },
 {
  "id": "real104",
  "book": "collection",
  "type": "output",
  "source": "在线实例·List 截取",
  "prompt": "程序其中一行输出是什么？",
  "code": "import java.util.*;\n\npublic class Main {\n   public static void main(String[] args) {\n      List list = Arrays.asList(\"one Two three Four five six one three Four\".split(\" \"));\n      System.out.println(\"List :\"+list);\n      List sublist = Arrays.asList(\"three Four\".split(\" \"));\n      System.out.println(\"子列表 :\"+sublist);\n      System.out.println(\"indexOfSubList: \"\n      + Collections.indexOfSubList(list, sublist));\n      System.out.println(\"lastIndexOfSubList: \"\n      + Collections.lastIndexOfSubList(list, sublist));\n   }\n}",
  "options": [
   "IndexOfSubList: 2",
   "indexOfSubList: 2",
   "indexOfSubList: 3",
   "indexOfSubList: 1"
  ],
  "answer": 1,
  "explain": "实例「List 截取」的真实输出为 List :[one, Two, three, Four, five, six, one, three, Four] ↵ 子列表 :[three, Four] ↵ indexOfSubList: 2 （此处节选indexOfSubList: 2）。来源：https://www.runoob.com/java/collection-sublist.html"
 },
 {
  "id": "real105",
  "book": "io",
  "type": "output",
  "source": "在线实例·获取远程文件大小",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.net.URL;\nimport java.net.URLConnection;\n\npublic class Main {\n   public static void main(String[] args) throws Exception {\n      int size;\n      URL url = new URL(\"http://www.runoob.com/wp-content/themes/runoob/assets/img/newlogo.png\");\n      URLConnection conn = url.openConnection();\n      size = conn.getContentLength();\n      if (size < 0)\n          System.out.println(\"无法获取文件大小。\");\n      else\n        System.out.println(\"文件大小为：\" + size + \" bytes\");\n      conn.getInputStream().close();\n   }\n}",
  "options": [
   "编译错误",
   "文件大小为：4262 bytes",
   "文件大小为：4261 bytes",
   "文件大小为：4260 bytes"
  ],
  "answer": 2,
  "explain": "实例「获取远程文件大小」的真实输出为 文件大小为：4261 bytes（此处节选文件大小为：4261 bytes）。来源：https://www.runoob.com/java/net-serverfile.html"
 },
 {
  "id": "real106",
  "book": "api",
  "type": "output",
  "source": "在线实例·查看主机指定文件的最后修改时间",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.net.URL;\nimport java.net.URLConnection;\nimport java.util.Date;\nimport java.text.SimpleDateFormat;\n\npublic class Main {\n    public static void main(String[] argv) throws Exception {\n        URL u = new URL(\"http://127.0.0.1/test/test.html\");\n        URLConnection uc = u.openConnection();\n        SimpleDateFormat ft = new SimpleDateFormat (\"yyyy-MM-dd hh:mm:ss\");\n        uc.setUseCaches(false);\n        long timestamp = uc.getLastModified();\n        System.out.println(\"test.html 文件最后修改时间 :\" + ft.format(new Date(timestamp)));\n    }\n}",
  "options": [
   "test.html 文件最后修改时间 :2018-09-06 10:06:04",
   "test.html 文件最后修改时间 :2019-09-06 10:06:04",
   "Test.html 文件最后修改时间 :2018-09-06 10:06:04",
   "test.html 文件最后修改时间 :2017-09-06 10:06:04"
  ],
  "answer": 0,
  "explain": "实例「查看主机指定文件的最后修改时间」的真实输出为 test.html 文件最后修改时间 :2018-09-06 10:06:04（此处节选test.html 文件最后修改时间 :2018-09-06 10:06:04）。来源：https://www.runoob.com/java/net-filetime.html"
 },
 {
  "id": "real107",
  "book": "api",
  "type": "output",
  "source": "在线实例·获取 URL响应头的日期信息",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.net.HttpURLConnection;\nimport java.net.URL;\nimport java.util.Date;\n\npublic class Main{\n   public static void main(String args[])\n   throws Exception {\n      URL url = new URL(\"http://www.runoob.com\");\n      HttpURLConnection httpCon =\n      (HttpURLConnection) url.openConnection();\n      long date = httpCon.getDate();\n      if (date == 0)\n      System.out.println(\"无法获取信息。\");\n      else\n      System.out.println(\"Date: \" + new Date(date));\n   }\n}",
  "options": [
   "Date: Mon May 3 11:57:06 CST 2015",
   "Date: Mon May 5 11:57:06 CST 2015",
   "date: Mon May 04 11:57:06 CST 2015",
   "Date: Mon May 04 11:57:06 CST 2015"
  ],
  "answer": 3,
  "explain": "实例「获取 URL响应头的日期信息」的真实输出为 Date: Mon May 04 11:57:06 CST 2015（此处节选Date: Mon May 04 11:57:06 CST 2015）。来源：https://www.runoob.com/java/net-urldate.html"
 },
 {
  "id": "real108",
  "book": "concurrent",
  "type": "output",
  "source": "在线实例·查看线程是否存活",
  "prompt": "程序第一行输出是什么？",
  "code": "public class TwoThreadAlive extends Thread {\n   public void run() {\n      for (int i = 0; i < 10; i++) {\n         printMsg();\n      }\n   }\n\n   public void printMsg() {\n      Thread t = Thread.currentThread();\n      String name = t.getName();\n      System.out.println(\"name=\" + name);\n   }\n\n   public static void main(String[] args) {\n      TwoThreadAlive tt = new TwoThreadAlive();\n      tt.setName(\"Thread\");\n      System.out.println(\"before start(), tt.isAlive()=\" + tt.isAlive());\n      tt.start();\n      System.out.println(\"just after start(), tt.isAlive()=\" + tt.isAlive());\n      for (int i = 0; i < 10; i++) {\n         tt.printMsg();\n      }\n      System.out.println(\"The end of main(), tt.isAlive()=\" + tt.isAlive());\n   }\n}",
  "options": [
   "编译错误",
   "before start(), tt.isAlive()=false",
   "运行时异常",
   "Before start(), tt.isAlive()=false"
  ],
  "answer": 1,
  "explain": "实例「查看线程是否存活」的真实输出为 before start(), tt.isAlive()=false ↵ just after start(), tt.isAlive()=true ↵ name=main ↵ name=Thread（此处节选before start(), tt.isAlive()=false）。来源：https://www.runoob.com/java/thread-alive.html"
 },
 {
  "id": "real109",
  "book": "concurrent",
  "type": "output",
  "source": "在线实例·获取当前线程名称",
  "prompt": "程序其中一行输出是什么？",
  "code": "public class TwoThreadGetName extends Thread {\n   public void run() {\n      for (int i = 0; i < 10; i++) {\n         printMsg();\n      }\n   }\n   public void printMsg() {\n      Thread t = Thread.currentThread();\n      String name = t.getName();\n      System.out.println(\"name=\" + name);\n   }\n   public static void main(String[] args) {\n      TwoThreadGetName tt = new TwoThreadGetName();\n      tt.start();\n      for (int i = 0; i < 10; i++) {\n         tt.printMsg();\n      }\n   }\n}",
  "options": [
   "Name=Thread-0",
   "name=Thread--1",
   "name=Thread-1",
   "name=Thread-0"
  ],
  "answer": 3,
  "explain": "实例「获取当前线程名称」的真实输出为 name=main ↵ name=main ↵ name=main ↵ name=main ↵ name=main ↵ name=Thread-0 ↵ name=Thread-0 ↵ name=Thr（此处节选name=Thread-0）。来源：https://www.runoob.com/java/thread-name.html"
 },
 {
  "id": "real110",
  "book": "concurrent",
  "type": "output",
  "source": "在线实例·状态监测",
  "prompt": "程序其中一行输出是什么？",
  "code": "class MyThread extends Thread{\n   boolean waiting= true;\n   boolean ready= false;\n   MyThread() {\n   }\n   public void run() {\n      String thrdName = Thread.currentThread().getName();\n      System.out.println(thrdName + \" starting.\");\n      while(waiting)\n      System.out.println(\"waiting:\"+waiting);\n      System.out.println(\"waiting...\");\n      startWait();\n      try {\n         Thread.sleep(1000);\n      }\n      catch(Exception exc) {\n         System.out.println(thrdName + \" interrupted.\");\n      }\n      System.out.println(thrdName + \" terminating.\");\n   }\n   synchronized void startWait() {\n      try {\n         while(!ready) wait();\n      }\n      catch(InterruptedException exc) {\n         System.out.println(\"wait() interrupted\");\n      }\n   }\n   synchronized void notice() {\n      ready = true;\n      notify();\n   }\n}\npublic class Main {\n  \n// ...（示例节选）",
  "options": [
   "MyThread #2 terminating.",
   "MyThread #0 terminating.",
   "myThread #1 terminating.",
   "MyThread #1 terminating."
  ],
  "answer": 3,
  "explain": "实例「状态监测」的真实输出为 …… ↵ alive ↵ alive ↵ MyThread #1 terminating. ↵ alive ↵ ……（此处节选MyThread #1 terminating.）。来源：https://www.runoob.com/java/thread-monitor.html"
 },
 {
  "id": "real111",
  "book": "concurrent",
  "type": "output",
  "source": "在线实例·线程优先级设置",
  "prompt": "程序第一行输出是什么？",
  "code": "public class SimplePriorities extends Thread {\n   private int countDown = 5;\n   private volatile double d = 0;\n   public SimplePriorities(int priority) {\n      setPriority(priority);\n      start();\n   }\n   public String toString() {\n      return super.toString() + \": \" + countDown;\n   }\n   public void run() {\n      while(true) {\n         for(int i = 1; i < 100000; i++)\n         d = d + (Math.PI + Math.E) / (double)i;\n         System.out.println(this);\n         if(--countDown == 0) return;\n      }\n   }\n   public static void main(String[] args) {\n      new SimplePriorities(Thread.MAX_PRIORITY);\n      for(int i = 0; i < 5; i++)\n      new SimplePriorities(Thread.MIN_PRIORITY);\n   }\n}",
  "options": [
   "Thread[Thread-0,1,main]: 5",
   "thread[Thread-1,1,main]: 5",
   "Thread[Thread-2,1,main]: 5",
   "Thread[Thread-1,1,main]: 5"
  ],
  "answer": 3,
  "explain": "实例「线程优先级设置」的真实输出为 Thread[Thread-1,1,main]: 5 ↵ Thread[Thread-2,1,main]: 5 ↵ Thread[Thread-3,1,main]: 5 ↵ Thread[Thread（此处节选Thread[Thread-1,1,main]: 5）。来源：https://www.runoob.com/java/thread-getpri.html"
 },
 {
  "id": "real112",
  "book": "flow",
  "type": "output",
  "source": "在线实例·死锁及解决方法",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Date;\n\npublic class LockTest {\n   public static String obj1 = \"obj1\";\n   public static String obj2 = \"obj2\";\n   public static void main(String[] args) {\n      LockA la = new LockA();\n      new Thread(la).start();\n      LockB lb = new LockB();\n      new Thread(lb).start();\n   }\n}\nclass LockA implements Runnable{\n   public void run() {\n      try {\n         System.out.println(new Date().toString() + \" LockA 开始执行\");\n         while(true){\n            synchronized (LockTest.obj1) {\n               System.out.println(new Date().toString() + \" LockA 锁住 obj1\");\n               Thread.sleep(3000); // 此处等待是给B能锁住机会\n               synchronized (LockTest.obj2) {\n                  System.out.println(new Date().toString() + \" LockA 锁住 obj2\");\n                  Thread.sleep(60 * 1000); // 为测试，占用了就不放\n               }\n            }\n         }\n// ...（示例节选）",
  "options": [
   "Tue May 6 10:51:06 CST 2015 LockB 开始执行",
   "Tue May 05 10:51:06 CST 2015 LockB 开始执行",
   "Tue May 4 10:51:06 CST 2015 LockB 开始执行",
   "tue May 05 10:51:06 CST 2015 LockB 开始执行"
  ],
  "answer": 1,
  "explain": "实例「死锁及解决方法」的真实输出为 Tue May 05 10:51:06 CST 2015 LockB 开始执行 ↵ Tue May 05 10:51:06 CST 2015 LockA 开始执行 ↵ Tue May 05 10:51（此处节选Tue May 05 10:51:06 CST 2015 LockB 开始执行）。来源：https://www.runoob.com/java/thread-deadlock.html"
 },
 {
  "id": "real113",
  "book": "concurrent",
  "type": "output",
  "source": "在线实例·获取线程id",
  "prompt": "程序其中一行输出是什么？",
  "code": "public class Main extends Object implements Runnable {\n  private ThreadID var;\n\n  public Main(ThreadID v) {\n    this.var = v;\n  }\n\n  public void run() {\n    try {\n      print(\"var getThreadID =\" + var.getThreadID());\n      Thread.sleep(2000);\n      print(\"var getThreadID =\" + var.getThreadID());\n    } catch (InterruptedException x) {\n    }\n  }\n\n  private static void print(String msg) {\n    String name = Thread.currentThread().getName();\n    System.out.println(name + \": \" + msg);\n  }\n\n  public static void main(String[] args) {\n    ThreadID tid = new ThreadID();\n    Main shared = new Main(tid);\n\n    try {\n      Thread threadA = new Thread(shared, \"threadA\");\n      threadA.start();\n\n      Thread.sleep(500);\n\n      Thread threadB = new Thread(shared, \"threadB\");\n      threadB.start();\n\n      Thread.sleep(500);\n\n      Thread threadC = new Thre\n// ...（示例节选）",
  "options": [
   "threadA: var getThreadID =10002",
   "threadA: var getThreadID =10001",
   "threadA: var getThreadID =10000",
   "ThreadA: var getThreadID =10001"
  ],
  "answer": 1,
  "explain": "实例「获取线程id」的真实输出为 threadA: in initialValue() ↵ threadA: var getThreadID =10001 ↵ threadB: in initialValue() ↵ threadB:（此处节选threadA: var getThreadID =10001）。来源：https://www.runoob.com/java/thread-id.html"
 },
 {
  "id": "real114",
  "book": "concurrent",
  "type": "output",
  "source": "在线实例·线程挂起",
  "prompt": "程序第一行输出是什么？",
  "code": "public class SleepingThread extends Thread {\n   private int countDown = 5;\n   private static int threadCount = 0;\n   public SleepingThread() {\n      super(\"\" + ++threadCount);\n      start();\n   }\n   public String toString() {\n      return \"#\" + getName() + \": \" + countDown;\n   }\n   public void run() {\n      while (true) {\n         System.out.println(this);\n         if (--countDown == 0)\n            return;\n         try {\n            sleep(100);\n         }\n         catch (InterruptedException e) {\n            throw new RuntimeException(e);\n         }\n      }\n   }\n   public static void main(String[] args)\n   throws InterruptedException {\n      for (int i = 0; i < 5; i++)\n      new SleepingThread().join();\n      System.out.println(\"线程已被挂起\");\n   }\n}",
  "options": [
   "#2: 5",
   "编译错误",
   "#1: 5",
   "#0: 5"
  ],
  "answer": 2,
  "explain": "实例「线程挂起」的真实输出为 #1: 5 ↵ #1: 4 ↵ #1: 3 ↵ #1: 2 ↵ #1: 1 ↵ …… ↵ #5: 3 ↵ #5: 2 ↵ #5: 1 ↵ 线程已被挂起（此处节选#1: 5）。来源：https://www.runoob.com/java/thread-suspend.html"
 },
 {
  "id": "real115",
  "book": "concurrent",
  "type": "output",
  "source": "在线实例·终止线程",
  "prompt": "程序第一行输出是什么？",
  "code": "public class ThreadInterrupt extends Thread\n{\n    public void run()\n    {\n        try\n        {\n            sleep(50000);  // 延迟50秒\n        }\n        catch (InterruptedException e)\n        {\n            System.out.println(e.getMessage());\n        }\n    }\n    public static void main(String[] args) throws Exception\n    {\n        Thread thread = new ThreadInterrupt();\n        thread.start();\n        System.out.println(\"在50秒之内按任意键中断线程!\");\n        System.in.read();\n        thread.interrupt();\n        thread.join();\n        System.out.println(\"线程已经退出!\");\n    }\n}",
  "options": [
   "运行时异常",
   "没有输出",
   "编译错误",
   "在50秒之内按任意键中断线程!"
  ],
  "answer": 3,
  "explain": "实例「终止线程」的真实输出为 在50秒之内按任意键中断线程! ↵  ↵ sleep interrupted ↵ 线程已经退出!（此处节选在50秒之内按任意键中断线程!）。来源：https://www.runoob.com/java/thread-stop.html"
 },
 {
  "id": "real116",
  "book": "concurrent",
  "type": "output",
  "source": "在线实例·获取线程状态",
  "prompt": "程序第一行输出是什么？",
  "code": "// Java 程序 - 演示线程状态\nclass thread implements Runnable\n{\n    public void run()\n    {\n        //  thread2  - 超时等待\n        try\n        {\n            Thread.sleep(1500);\n        }\n        catch (InterruptedException e)\n        {\n            e.printStackTrace();\n        }\n\n        System.out.println(\"State of thread1 while it called join() method on thread2 -\"+\n            Test.thread1.getState());\n        try\n        {\n            Thread.sleep(200);\n        }\n        catch (InterruptedException e)\n        {\n            e.printStackTrace();\n        }\n    }\n}\n\npublic class Test implements Runnable\n{\n    public static Thread thread1;\n    public static Test obj;\n\n    public static void main(String[] args)\n    {\n        obj = new Test();\n        thread1 = new Thread(obj);\n\n        // 创建 thread1，现在是初始状态\n        System.out.println(\"State of thread1 a\n// ...（示例节选）",
  "options": [
   "运行时异常",
   "state of thread1 after creating it - NEW",
   "编译错误",
   "State of thread1 after creating it - NEW"
  ],
  "answer": 3,
  "explain": "实例「获取线程状态」的真实输出为 State of thread1 after creating it - NEW ↵ State of thread1 after calling .start() method on it - RU（此处节选State of thread1 after creating it - NEW）。来源：https://www.runoob.com/java/thread-status.html"
 },
 {
  "id": "real117",
  "book": "concurrent",
  "type": "output",
  "source": "在线实例·获取所有线程",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main extends Thread {\n   public static void main(String[] args) {\n      Main t1 = new Main();\n      t1.setName(\"thread1\");\n      t1.start();\n      ThreadGroup currentGroup =\n      Thread.currentThread().getThreadGroup();\n      int noThreads = currentGroup.activeCount();\n      Thread[] lstThreads = new Thread[noThreads];\n      currentGroup.enumerate(lstThreads);\n      for (int i = 0; i < noThreads; i++)\n      System.out.println(\"线程号：\" + i + \" = \" + lstThreads[i].getName());\n   }\n}",
  "options": [
   "线程号：0 = main",
   "线程号：1 = main",
   "编译错误",
   "线程号：-1 = main"
  ],
  "answer": 0,
  "explain": "实例「获取所有线程」的真实输出为 线程号：0 = main ↵ 线程号：1 = thread1（此处节选线程号：0 = main）。来源：https://www.runoob.com/java/thread-showall.html"
 },
 {
  "id": "real118",
  "book": "concurrent",
  "type": "output",
  "source": "在线实例·查看线程优先级",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main extends Object {\n   private static Runnable makeRunnable() {\n      Runnable r = new Runnable() {\n         public void run() {\n            for (int i = 0; i < 5; i++) {\n               Thread t = Thread.currentThread();\n               System.out.println(\"in run() - priority=\"\n               + t.getPriority()+ \", name=\" + t.getName());\n               try {\n                  Thread.sleep(2000);\n               }\n               catch (InterruptedException x) {\n               }\n            }\n         }\n      };\n      return r;\n   }\n   public static void main(String[] args) {\n      System.out.println(\"in main() - Thread.currentThread().getPriority()=\" + Thread.currentThread().getPriority());\n      System.out.println(\"in main() - Thread.currentThread().getName()=\"+ Thread.currentThread().getName());\n      Thread threadA = new Thr\n// ...（示例节选）",
  "options": [
   "In main() - Thread.currentThread().getPriority()=5",
   "in main() - Thread.currentThread().getPriority()=4",
   "in main() - Thread.currentThread().getPriority()=5",
   "in main() - Thread.currentThread().getPriority()=6"
  ],
  "answer": 2,
  "explain": "实例「查看线程优先级」的真实输出为 in main() - Thread.currentThread().getPriority()=5 ↵ in main() - Thread.currentThread().getName()=ma（此处节选in main() - Thread.currentThread().getPriority()=5）。来源：https://www.runoob.com/java/thread-priorityinfo.html"
 },
 {
  "id": "real119",
  "book": "concurrent",
  "type": "output",
  "source": "在线实例·中断线程",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main extends Object\nimplements Runnable {\n   public void run() {\n      try {\n         System.out.println(\"in run() - 将运行 work2() 方法\");\n         work2();\n         System.out.println(\"in run() - 从 work2() 方法回来\");\n      }\n      catch (InterruptedException x) {\n         System.out.println(\"in run() - 中断 work2() 方法\");\n         return;\n      }\n      System.out.println(\"in run() - 休眠后执行\");\n      System.out.println(\"in run() - 正常离开\");\n   }\n   public void work2() throws InterruptedException {\n      while (true) {\n         if (Thread.currentThread().isInterrupted()) {\n            System.out.println(\"C isInterrupted()=\" + Thread.currentThread().isInterrupted());\n            Thread.sleep(2000);\n            System.out.println(\"D isInterrupted()=\" + Thread.currentThread().isInterrupted());\n         }\n      }\n   }\n   public void work() thro\n// ...（示例节选）",
  "options": [
   "运行时异常",
   "In run() - 将运行 work2() 方法",
   "in run() - 将运行 work2() 方法",
   "编译错误"
  ],
  "answer": 2,
  "explain": "实例「中断线程」的真实输出为 in run() - 将运行 work2() 方法 ↵ in main() - 中断其他线程 ↵ in main() - 离开 ↵ C isInterrupted()=true ↵ in run() （此处节选in run() - 将运行 work2() 方法）。来源：https://www.runoob.com/java/thread-interrupt.html"
 }
];
