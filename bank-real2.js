window.JAVA_REAL2_QUESTIONS = [
 {
  "id": "mr0001",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-array",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Start\n{\n    public static void main(String[] args)\n    {\n        int[] arr={20,60,51,81,285,12,165,51,81,318,186,9,70};\n        for(int a:arr)\n        {\n            System.out.print(a+\" \");\n        }\n        System.out.println(\"\\n\"+\"---------------从小到大---------------\");\n        arr=toSmall(arr);\n        for(int a:arr)\n        {\n            System.out.print(a+\" \");\n        }\n        System.out.println(\"\\n\"+\"---------------从大到小---------------\");\n        arr=toBig(arr);\n        for(int a:arr)\n        {\n            System.out.print(a+\" \");\n        }\n    }\n//    从大到小\n    public static int[] toSmall(int[] arr)\n    {\n//遍历数组里除最后一个的其他所有数，因为最后的对象没有与之可以相比较的数\n        for(int i=0;i<arr.length-1;i++)\n        {\n/*遍历数组里没有排序的所有数，并与上一个数进行比较\n *“k=i+1”因为自身一定等于自身，所以相比没有意义\n *而前面已经排好序的数，在比较也没有意义\n */\n            for(int k=i+1;k<arr.length;k++)\n            {\n                if(arr[k]<arr[i])//交换条件（排\n// ...（示例节选）",
  "options": [
   "填充数组：Arrays.fill(array, 5)：",
   "填充数组：Arrays.fill(array, 6)：",
   "填充数组：Arrays.fill(array, 4)：",
   "编译错误"
  ],
  "answer": 0,
  "explain": "实例「java-array」的真实输出为 填充数组：Arrays.fill(array, 5)： ↵ 5 5 5 5 5 ↵ 将数组的第2和第3个元素赋值为8：Arrays.fill(array, 2, 4, 8)： ↵ 5 5 8 8 5 （此处节选填充数组：Arrays.fill(array, 5)：）。来源：https://www.runoob.com/java/java-array.html"
 },
 {
  "id": "mr0002",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-array",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Arrays;\npublic class TestArrays {\n    public static void output(int[] array) {\n        if (array != null) {\n            for (int i = 0; i < array.length; i++) {\n                System.out.print(array[i] + \" \");\n            }\n        }\n        System.out.println();\n    }\n    public static void main(String[] args) {\n        int[] array = new int[5];\n        // 填充数组\n        Arrays.fill(array, 5);\n        System.out.println(\"填充数组：Arrays.fill(array, 5)：\");\n        TestArrays.output(array);\n        // 将数组的第2和第3个元素赋值为8\n        Arrays.fill(array, 2, 4, 8);\n        System.out.println(\"将数组的第2和第3个元素赋值为8：Arrays.fill(array, 2, 4, 8)：\");\n        TestArrays.output(array);\n        int[] array1 = { 7, 8, 3, 2, 12, 6, 3, 5, 4 };\n        // 对数组的第2个到第6个进行排序进行排序\n        Arrays.sort(array1, 2, 7);\n        System.out.println(\"对数组的第2个到第6个元素进行排序进行排序：Arrays.sort(array,2,7)：\");\n        TestArrays.\n// ...（示例节选）",
  "options": [
   "编译错误",
   "填充数组：Arrays.fill(array, 6)：",
   "填充数组：Arrays.fill(array, 5)：",
   "填充数组：Arrays.fill(array, 4)："
  ],
  "answer": 2,
  "explain": "实例「java-array」的真实输出为 填充数组：Arrays.fill(array, 5)： ↵ 5 5 5 5 5 ↵ 将数组的第2和第3个元素赋值为8：Arrays.fill(array, 2, 4, 8)： ↵ 5 5 8 8 5 （此处节选填充数组：Arrays.fill(array, 5)：）。来源：https://www.runoob.com/java/java-array.html"
 },
 {
  "id": "mr0003",
  "book": "collection",
  "type": "output",
  "source": "在线实例·java-arraylist",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.ArrayList;\npublic class RunoobTest {\n    public static void main(String[] args) {\n        ArrayList<String> sites = new ArrayList<String>();\n        sites.add(\"Google\");\n        sites.add(\"Runoob\");\n        sites.add(\"Taobao\");\n        sites.add(\"Weibo\");\n        System.out.println(sites);\n    }\n}",
  "options": [
   "没有输出",
   "编译错误",
   "运行时异常",
   "[Google, Runoob, Taobao, Weibo]"
  ],
  "answer": 3,
  "explain": "实例「java-arraylist」的真实输出为 [Google, Runoob, Taobao, Weibo]（此处节选[Google, Runoob, Taobao, Weibo]）。来源：https://www.runoob.com/java/java-arraylist.html"
 },
 {
  "id": "mr0004",
  "book": "collection",
  "type": "output",
  "source": "在线实例·java-arraylist",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.ArrayList;\npublic class RunoobTest {\n    public static void main(String[] args) {\n        ArrayList<Integer> myNumbers = new ArrayList<Integer>();\n        myNumbers.add(10);\n        myNumbers.add(15);\n        myNumbers.add(20);\n        myNumbers.add(25);\n        for (int i : myNumbers) {\n            System.out.println(i);\n        }\n    }\n}",
  "options": [
   "编译错误",
   "11",
   "10",
   "9"
  ],
  "answer": 2,
  "explain": "实例「java-arraylist」的真实输出为 10 ↵ 15 ↵ 20 ↵ 25（此处节选10）。来源：https://www.runoob.com/java/java-arraylist.html"
 },
 {
  "id": "mr0005",
  "book": "io",
  "type": "output",
  "source": "在线实例·java-arraylist",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.ArrayList;\nimport java.util.Collections;  // 引入 Collections 类\npublic class RunoobTest {\n    public static void main(String[] args) {\n        ArrayList<String> sites = new ArrayList<String>();\n        sites.add(\"Taobao\");\n        sites.add(\"Wiki\");\n        sites.add(\"Runoob\");\n        sites.add(\"Weibo\");\n        sites.add(\"Google\");\n        Collections.sort(sites);  // 字母排序\n        for (String i : sites) {\n            System.out.println(i);\n        }\n    }\n}",
  "options": [
   "google",
   "运行时异常",
   "Google",
   "编译错误"
  ],
  "answer": 2,
  "explain": "实例「java-arraylist」的真实输出为 Google ↵ Runoob ↵ Taobao ↵ Weibo ↵ Wiki（此处节选Google）。来源：https://www.runoob.com/java/java-arraylist.html"
 },
 {
  "id": "mr0006",
  "book": "io",
  "type": "output",
  "source": "在线实例·java-arraylist",
  "prompt": "程序其中一行输出是什么？",
  "code": "import java.util.ArrayList;\nimport java.util.Collections;  // 引入 Collections 类\npublic class RunoobTest {\n    public static void main(String[] args) {\n        ArrayList<Integer> myNumbers = new ArrayList<Integer>();\n        myNumbers.add(33);\n        myNumbers.add(15);\n        myNumbers.add(20);\n        myNumbers.add(34);\n        myNumbers.add(8);\n        myNumbers.add(12);\n        Collections.sort(myNumbers);  // 数字排序\n        for (int i : myNumbers) {\n            System.out.println(i);\n        }\n    }\n}",
  "options": [
   "13",
   "11",
   "编译错误",
   "12"
  ],
  "answer": 3,
  "explain": "实例「java-arraylist」的真实输出为 8 ↵ 12 ↵ 15 ↵ 20 ↵ 33 ↵ 34（此处节选12）。来源：https://www.runoob.com/java/java-arraylist.html"
 },
 {
  "id": "mr0007",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-character",
  "prompt": "程序第一行输出是什么？",
  "code": "public class UpperLowerCase {\n    public static void main(String []args) {\n        String StrA=\"I am Tom.I am from China.\";\n        String StrB=\"\";\n        String StrC=\"\";\n        for(int i=0;i<StrA.length();i++){\n            if(Character.isUpperCase(StrA.charAt(i)))\n                StrB +=StrA.charAt(i)+\"  \";\n            if(Character.isLowerCase(StrA.charAt(i)))\n                StrC +=StrA.charAt(i)+\"  \";\n            }\n        System.out.println(\"字符串中大写字母有：\"+StrB);\n        System.out.println(\"字符串中小写字母有：\"+StrC);\n    }\n}",
  "options": [
   "编译错误",
   "没有输出",
   "字符串中大写字母有：I  T  I  C",
   "运行时异常"
  ],
  "answer": 2,
  "explain": "实例「java-character」的真实输出为 字符串中大写字母有：I  T  I  C ↵ 字符串中小写字母有：a  m  o  m  a  m  f  r  o  m  h  i  n  a（此处节选字符串中大写字母有：I  T  I  C）。来源：https://www.runoob.com/java/java-character.html"
 },
 {
  "id": "mr0008",
  "book": "io",
  "type": "output",
  "source": "在线实例·java-date-time",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.time.LocalDate;\nimport java.time.format.DateTimeFormatter;\npublic class RunoobTest {\n    public static void main(String[] args) {\n        // 获取当前日期\n        LocalDate today = LocalDate.now();\n        System.out.println(\"当前日期: \" + today);\n        // 创建特定日期\n        LocalDate nationalDay = LocalDate.of(2025, 10, 1);\n        System.out.println(\"国庆节: \" + nationalDay);\n        // 日期加减\n        LocalDate tomorrow = today.plusDays(1);\n        LocalDate nextMonth = today.plusMonths(1);\n        LocalDate lastYear = today.minusYears(1);\n        System.out.println(\"明天: \" + tomorrow);\n        System.out.println(\"下个月: \" + nextMonth);\n        System.out.println(\"去年今天: \" + lastYear);\n    }\n}",
  "options": [
   "当前日期: 2026-05-01",
   "当前日期: 2024-05-01",
   "编译错误",
   "当前日期: 2025-05-01"
  ],
  "answer": 3,
  "explain": "实例「java-date-time」的真实输出为 当前日期: 2025-05-01 ↵ 国庆节: 2025-10-01 ↵ 明天: 2025-05-02 ↵ 下个月: 2025-06-01 ↵ 去年今天: 2024-05-01（此处节选当前日期: 2025-05-01）。来源：https://www.runoob.com/java/java-date-time.html"
 },
 {
  "id": "mr0009",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-date-time",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Date;\npublic class DateComparison {\n    public static void main(String[] args) {\n        Date date1 = new Date(121, 5, 15); // 2021年6月15日\n        Date date2 = new Date(121, 5, 20); // 2021年6月20日\n        // 比较毫秒数\n        if (date1.getTime() < date2.getTime()) {\n            System.out.println(\"date1 在 date2 之前\");\n        } else if (date1.getTime() > date2.getTime()) {\n            System.out.println(\"date1 在 date2 之后\");\n        } else {\n            System.out.println(\"两个日期相同\");\n        }\n    }\n}",
  "options": [
   "运行时异常",
   "Date1 在 date2 之前",
   "date1 在 date2 之前",
   "编译错误"
  ],
  "answer": 2,
  "explain": "实例「java-date-time」的真实输出为 date1 在 date2 之前（此处节选date1 在 date2 之前）。来源：https://www.runoob.com/java/java-date-time.html"
 },
 {
  "id": "mr0010",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-date-time",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Date;\npublic class DateComparison {\n    public static void main(String[] args) {\n        Date date1 = new Date(121, 5, 15); // 2021年6月15日\n        Date date2 = new Date(121, 5, 20); // 2021年6月20日\n        // 使用 before() 方法\n        System.out.println(\"date1 在 date2 之前吗？ \" + date1.before(date2));\n        // 使用 after() 方法\n        System.out.println(\"date1 在 date2 之后吗？ \" + date1.after(date2));\n        // 使用 equals() 方法\n        System.out.println(\"两个日期相同吗？ \" + date1.equals(date2));\n    }\n}",
  "options": [
   "编译错误",
   "运行时异常",
   "date1 在 date2 之前吗？ true",
   "Date1 在 date2 之前吗？ true"
  ],
  "answer": 2,
  "explain": "实例「java-date-time」的真实输出为 date1 在 date2 之前吗？ true ↵ date1 在 date2 之后吗？ false ↵ 两个日期相同吗？ false（此处节选date1 在 date2 之前吗？ true）。来源：https://www.runoob.com/java/java-date-time.html"
 },
 {
  "id": "mr0011",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-date-time",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Date;\npublic class DateComparison {\n    public static void main(String[] args) {\n        Date date1 = new Date(121, 5, 15); // 2021年6月15日\n        Date date2 = new Date(121, 5, 20); // 2021年6月20日\n        int result = date1.compareTo(date2);\n        if (result < 0) {\n            System.out.println(\"date1 在 date2 之前\");\n        } else if (result > 0) {\n            System.out.println(\"date1 在 date2 之后\");\n        } else {\n            System.out.println(\"两个日期相同\");\n        }\n    }\n}",
  "options": [
   "date1 在 date2 之前",
   "Date1 在 date2 之前",
   "编译错误",
   "运行时异常"
  ],
  "answer": 0,
  "explain": "实例「java-date-time」的真实输出为 date1 在 date2 之前（此处节选date1 在 date2 之前）。来源：https://www.runoob.com/java/java-date-time.html"
 },
 {
  "id": "mr0012",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-date-time",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Date;\npublic class DateFormatExample {\n   public static void main(String[] args) {\n      Date date = new Date();\n      System.out.printf(\"%tY-%tm-%td %tH:%tM:%tS %tZ\", date, date, date, date, date, date, date);\n   }\n}",
  "options": [
   "编译错误",
   "2023-02-24 13:34:45 GMT+08:00",
   "2024-02-24 13:34:45 GMT+08:00",
   "2022-02-24 13:34:45 GMT+08:00"
  ],
  "answer": 1,
  "explain": "实例「java-date-time」的真实输出为 2023-02-24 13:34:45 GMT+08:00（此处节选2023-02-24 13:34:45 GMT+08:00）。来源：https://www.runoob.com/java/java-date-time.html"
 },
 {
  "id": "mr0013",
  "book": "collection",
  "type": "output",
  "source": "在线实例·java-date-time",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Calendar;\npublic class Test {\n    public static void main(String[] args) {\n            Calendar c1 = Calendar.getInstance();\n            c1.set(2017, 1, 1);\n            System.out.println(c1.get(Calendar.YEAR)\n                    +\"-\"+c1.get(Calendar.MONTH)\n                    +\"-\"+c1.get(Calendar.DATE));\n            c1.set(2017, 1, 0);\n            System.out.println(c1.get(Calendar.YEAR)\n                    +\"-\"+c1.get(Calendar.MONTH)\n                    +\"-\"+c1.get(Calendar.DATE));\n    }\n}",
  "options": [
   "编译错误",
   "全部日期和时间信息：周六 8月 21 11:53:36 CST 2020",
   "全部日期和时间信息：周六 8月 22 11:53:36 CST 2020",
   "全部日期和时间信息：周六 8月 23 11:53:36 CST 2020"
  ],
  "answer": 2,
  "explain": "实例「java-date-time」的真实输出为 全部日期和时间信息：周六 8月 22 11:53:36 CST 2020 ↵ 年-月-日格式：2020-08-22 ↵ 月/日/年格式：08/22/20 ↵ HH:MM:SS PM格式（12时制）：1（此处节选全部日期和时间信息：周六 8月 22 11:53:36 CST 2020）。来源：https://www.runoob.com/java/java-date-time.html"
 },
 {
  "id": "mr0014",
  "book": "collection",
  "type": "output",
  "source": "在线实例·java-date-time",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.Calendar;\npublic class Test {\n    public static void main(String[] args) {\n            Calendar c1 = Calendar.getInstance();\n            c1.set(2017, 2, 1);\n            System.out.println(c1.get(Calendar.YEAR)\n                    +\"-\"+c1.get(Calendar.MONTH)\n                    +\"-\"+c1.get(Calendar.DATE));\n            c1.set(2017, 2, 0);\n            System.out.println(c1.get(Calendar.YEAR)\n                    +\"-\"+c1.get(Calendar.MONTH)\n                    +\"-\"+c1.get(Calendar.DATE));\n    }\n}",
  "options": [
   "全部日期和时间信息：周六 8月 21 11:53:36 CST 2020",
   "全部日期和时间信息：周六 8月 22 11:53:36 CST 2020",
   "编译错误",
   "全部日期和时间信息：周六 8月 23 11:53:36 CST 2020"
  ],
  "answer": 1,
  "explain": "实例「java-date-time」的真实输出为 全部日期和时间信息：周六 8月 22 11:53:36 CST 2020 ↵ 年-月-日格式：2020-08-22 ↵ 月/日/年格式：08/22/20 ↵ HH:MM:SS PM格式（12时制）：1（此处节选全部日期和时间信息：周六 8月 22 11:53:36 CST 2020）。来源：https://www.runoob.com/java/java-date-time.html"
 },
 {
  "id": "mr0015",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-enum",
  "prompt": "程序第一行输出是什么？",
  "code": "enum Color\n{\n    RED, GREEN, BLUE;\n}\npublic class Test\n{\n    // 执行输出结果\n    public static void main(String[] args)\n    {\n        Color c1 = Color.RED;\n        System.out.println(c1);\n    }\n}",
  "options": [
   "运行时异常",
   "编译错误",
   "RED",
   "rED"
  ],
  "answer": 2,
  "explain": "实例「java-enum」的真实输出为 RED（此处节选RED）。来源：https://www.runoob.com/java/java-enum.html"
 },
 {
  "id": "mr0016",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-enum",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Test\n{\n    enum Color\n    {\n        RED, GREEN, BLUE;\n    }\n    // 执行输出结果\n    public static void main(String[] args)\n    {\n        Color c1 = Color.RED;\n        System.out.println(c1);\n    }\n}",
  "options": [
   "编译错误",
   "RED",
   "运行时异常",
   "rED"
  ],
  "answer": 1,
  "explain": "实例「java-enum」的真实输出为 RED（此处节选RED）。来源：https://www.runoob.com/java/java-enum.html"
 },
 {
  "id": "mr0017",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-enum",
  "prompt": "程序第一行输出是什么？",
  "code": "enum Color\n{\n    RED, GREEN, BLUE;\n}\npublic class MyClass {\n  public static void main(String[] args) {\n    for (Color myVar : Color.values()) {\n      System.out.println(myVar);\n    }\n  }\n}",
  "options": [
   "编译错误",
   "rED",
   "运行时异常",
   "RED"
  ],
  "answer": 3,
  "explain": "实例「java-enum」的真实输出为 RED ↵ GREEN ↵ BLUE（此处节选RED）。来源：https://www.runoob.com/java/java-enum.html"
 },
 {
  "id": "mr0018",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-enum",
  "prompt": "程序第一行输出是什么？",
  "code": "enum Color\n{\n    RED, GREEN, BLUE;\n}\npublic class MyClass {\n  public static void main(String[] args) {\n    Color myVar = Color.BLUE;\n    switch(myVar) {\n      case RED:\n        System.out.println(\"红色\");\n        break;\n      case GREEN:\n         System.out.println(\"绿色\");\n        break;\n      case BLUE:\n        System.out.println(\"蓝色\");\n        break;\n    }\n  }\n}",
  "options": [
   "蓝色",
   "没有输出",
   "编译错误",
   "运行时异常"
  ],
  "answer": 0,
  "explain": "实例「java-enum」的真实输出为 蓝色（此处节选蓝色）。来源：https://www.runoob.com/java/java-enum.html"
 },
 {
  "id": "mr0019",
  "book": "exception",
  "type": "output",
  "source": "在线实例·java-enum",
  "prompt": "程序第一行输出是什么？",
  "code": "enum Color\n{\n    RED, GREEN, BLUE;\n}\npublic class Test\n{\n    public static void main(String[] args)\n    {\n        // 调用 values()\n        Color[] arr = Color.values();\n        // 迭代枚举\n        for (Color col : arr)\n        {\n            // 查看索引\n            System.out.println(col + \" at index \" + col.ordinal());\n        }\n        // 使用 valueOf() 返回枚举常量，不存在的会报错 IllegalArgumentException\n        System.out.println(Color.valueOf(\"RED\"));\n        // System.out.println(Color.valueOf(\"WHITE\"));\n    }\n}",
  "options": [
   "RED at index 0",
   "RED at index -1",
   "RED at index 1",
   "rED at index 0"
  ],
  "answer": 0,
  "explain": "实例「java-enum」的真实输出为 RED at index 0 ↵ GREEN at index 1 ↵ BLUE at index 2 ↵ RED（此处节选RED at index 0）。来源：https://www.runoob.com/java/java-enum.html"
 },
 {
  "id": "mr0020",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-enum",
  "prompt": "程序第一行输出是什么？",
  "code": "enum Color\n{\n    RED, GREEN, BLUE;\n    // 构造函数\n    private Color()\n    {\n        System.out.println(\"Constructor called for : \" + this.toString());\n    }\n    public void colorInfo()\n    {\n        System.out.println(\"Universal Color\");\n    }\n}\npublic class Test\n{\n    // 输出\n    public static void main(String[] args)\n    {\n        Color c1 = Color.RED;\n        System.out.println(c1);\n        c1.colorInfo();\n    }\n}",
  "options": [
   "Constructor called for : RED",
   "运行时异常",
   "编译错误",
   "constructor called for : RED"
  ],
  "answer": 0,
  "explain": "实例「java-enum」的真实输出为 Constructor called for : RED ↵ Constructor called for : GREEN ↵ Constructor called for : BLUE ↵ RED （此处节选Constructor called for : RED）。来源：https://www.runoob.com/java/java-enum.html"
 },
 {
  "id": "mr0021",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-enum",
  "prompt": "程序第一行输出是什么？",
  "code": "enum Color{\n    RED{\n        public String getColor(){//枚举对象实现抽象方法\n            return \"红色\";\n        }\n    },\n    GREEN{\n        public String getColor(){//枚举对象实现抽象方法\n            return \"绿色\";\n        }\n    },\n    BLUE{\n        public String getColor(){//枚举对象实现抽象方法\n            return \"蓝色\";\n        }\n    };\n    public abstract String getColor();//定义抽象方法\n}\npublic class Test{\n    public static void main(String[] args) {\n        for (Color c:Color.values()){\n            System.out.print(c.getColor() + \"、\");\n        }\n    }\n}",
  "options": [
   "MONDAY",
   "编译错误",
   "运行时异常",
   "mONDAY"
  ],
  "answer": 0,
  "explain": "实例「java-enum」的真实输出为 MONDAY ↵ TUESDAY ↵ WEDNESDAY ↵ THURSDAY ↵ FRIDAY ↵ SATURDAY ↵ SUNDAY（此处节选MONDAY）。来源：https://www.runoob.com/java/java-enum.html"
 },
 {
  "id": "mr0023",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-enum",
  "prompt": "程序第一行输出是什么？",
  "code": "enum Day {\n    MONDAY(\"Monday\"),\n    TUESDAY(\"Tuesday\"),\n    WEDNESDAY(\"Wednesday\"),\n    THURSDAY(\"Thursday\"),\n    FRIDAY(\"Friday\"),\n    SATURDAY(\"Saturday\"),\n    SUNDAY(\"Sunday\");\n    private final String name;\n    private Day(String name) {\n        this.name = name;\n    }\n    public String getName() {\n        return name;\n    }\n    public boolean isWeekend() {\n        return this == SATURDAY || this == SUNDAY;\n    }\n}\npublic class Test{\n    public static void main(String[] args) {\n    for (Day day : Day.values()) {\n        System.out.println(day);\n    // System.out.println(day.isWeekend());\n    }\n    }\n}",
  "options": [
   "MONDAY",
   "mONDAY",
   "运行时异常",
   "编译错误"
  ],
  "answer": 0,
  "explain": "实例「java-enum」的真实输出为 MONDAY ↵ TUESDAY ↵ WEDNESDAY ↵ THURSDAY ↵ FRIDAY ↵ SATURDAY ↵ SUNDAY（此处节选MONDAY）。来源：https://www.runoob.com/java/java-enum.html"
 },
 {
  "id": "mr0024",
  "book": "exception",
  "type": "output",
  "source": "在线实例·java-exceptions",
  "prompt": "程序第一行输出是什么？",
  "code": "// 文件名 : ExcepTest.java\nimport java.io.*;\npublic class ExcepTest{\n   public static void main(String args[]){\n      try{\n         int a[] = new int[2];\n         System.out.println(\"Access element three :\" + a[3]);\n      }catch(ArrayIndexOutOfBoundsException e){\n         System.out.println(\"Exception thrown  :\" + e);\n      }\n      System.out.println(\"Out of the block\");\n   }\n}",
  "options": [
   "Exception thrown  :java.lang.ArrayIndexOutOfBoundsException: 4",
   "exception thrown  :java.lang.ArrayIndexOutOfBoundsException: 3",
   "Exception thrown  :java.lang.ArrayIndexOutOfBoundsException: 3",
   "Exception thrown  :java.lang.ArrayIndexOutOfBoundsException: 2"
  ],
  "answer": 2,
  "explain": "实例「java-exceptions」的真实输出为 Exception thrown  :java.lang.ArrayIndexOutOfBoundsException: 3 ↵ Out of the block（此处节选Exception thrown  :java.lang.ArrayIndexOutOfBoundsException: 3）。来源：https://www.runoob.com/java/java-exceptions.html"
 },
 {
  "id": "mr0025",
  "book": "exception",
  "type": "output",
  "source": "在线实例·java-exceptions",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.*;\npublic class RunoobTest {\n    public static void main(String[] args) {\n    String line;\n        try(BufferedReader br = new BufferedReader(new FileReader(\"test.txt\"))) {\n            while ((line = br.readLine()) != null) {\n                System.out.println(\"Line =>\"+line);\n            }\n        } catch (IOException e) {\n            System.out.println(\"IOException in try block =>\" + e.getMessage());\n        }\n    }\n}",
  "options": [
   "IOException in try block =>test.txt (No such file or directory)",
   "iOException in try block =>test.txt (No such file or directory)",
   "编译错误",
   "运行时异常"
  ],
  "answer": 0,
  "explain": "实例「java-exceptions」的真实输出为 IOException in try block =>test.txt (No such file or directory)（此处节选IOException in try block =>test.txt (No such file or directory)）。来源：https://www.runoob.com/java/java-exceptions.html"
 },
 {
  "id": "mr0026",
  "book": "collection",
  "type": "output",
  "source": "在线实例·java-generics",
  "prompt": "程序其中一行输出是什么？",
  "code": "import java.util.*;\npublic class GenericTest {\n    public static void main(String[] args) {\n        List<String> name = new ArrayList<String>();\n        List<Integer> age = new ArrayList<Integer>();\n        List<Number> number = new ArrayList<Number>();\n        name.add(\"icon\");\n        age.add(18);\n        number.add(314);\n        getData(name);\n        getData(age);\n        getData(number);\n   }\n   public static void getData(List<?> data) {\n      System.out.println(\"data :\" + data.get(0));\n   }\n}",
  "options": [
   "data :18",
   "data :17",
   "Data :18",
   "data :19"
  ],
  "answer": 0,
  "explain": "实例「java-generics」的真实输出为 data :icon ↵ data :18 ↵ data :314（此处节选data :18）。来源：https://www.runoob.com/java/java-generics.html"
 },
 {
  "id": "mr0027",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-generics",
  "prompt": "程序其中一行输出是什么？",
  "code": "package test;\n//指定了两个类型参数：T和V，使用逗号将它们隔开。\npublic class Box<T, V> {\n    private T obj1;\n    private V obj2;\n    public Box(T o1,V o2) {\n        obj1 = o1;\n        obj2 = o2;\n    }\n    public void showTypes() {\n        System.out.println(\"Type of T is \" + obj1.getClass().getName());\n        System.out.println(\"Type of V is \" + obj2.getClass().getName());\n    }\n    public T getObj1() {\n        return obj1;\n    }\n    public V getObj2() {\n        return obj2;\n    }\n    public static void main(String[] args) {\n        //创建对象时必须为Box传递两个类型参数，这里Integer替换T，String替换V。\n        Box<Integer,String> testObj1 = new Box<>(88,\"Runoob\");\n        testObj1.showTypes();\n        int t1 = testObj1.getObj1();\n        System.out.println(\"value: \" + t1);\n        String v1 = testObj1.getObj2();\n        System.out.println(\"value: \" + v1);\n        System.out.println(\"-----------------------------\");\n        //在这个例子中，尽\n// ...（示例节选）",
  "options": [
   "value: 87",
   "value: 89",
   "value: 88",
   "Value: 88"
  ],
  "answer": 2,
  "explain": "实例「java-generics」的真实输出为 Type of T is java.lang.Integer ↵ Type of V is java.lang.String ↵ value: 88 ↵ value: Runoob ↵ -------（此处节选value: 88）。来源：https://www.runoob.com/java/java-generics.html"
 },
 {
  "id": "mr0028",
  "book": "collection",
  "type": "output",
  "source": "在线实例·java-hashmap",
  "prompt": "程序第一行输出是什么？",
  "code": "// 引入 HashMap 类\nimport java.util.HashMap;\npublic class RunoobTest {\n    public static void main(String[] args) {\n        // 创建 HashMap 对象 Sites\n        HashMap<Integer, String> Sites = new HashMap<Integer, String>();\n        // 添加键值对\n        Sites.put(1, \"Google\");\n        Sites.put(2, \"Runoob\");\n        Sites.put(3, \"Taobao\");\n        Sites.put(4, \"Zhihu\");\n        System.out.println(Sites);\n    }\n}",
  "options": [
   "{0=Google, 2=Runoob, 3=Taobao, 4=Zhihu}",
   "{1=Google, 2=Runoob, 3=Taobao, 4=Zhihu}",
   "{2=Google, 2=Runoob, 3=Taobao, 4=Zhihu}",
   "编译错误"
  ],
  "answer": 1,
  "explain": "实例「java-hashmap」的真实输出为 {1=Google, 2=Runoob, 3=Taobao, 4=Zhihu}（此处节选{1=Google, 2=Runoob, 3=Taobao, 4=Zhihu}）。来源：https://www.runoob.com/java/java-hashmap.html"
 },
 {
  "id": "mr0029",
  "book": "collection",
  "type": "output",
  "source": "在线实例·java-hashmap",
  "prompt": "程序第一行输出是什么？",
  "code": "// 引入 HashMap 类\nimport java.util.HashMap;\npublic class RunoobTest {\n    public static void main(String[] args) {\n        // 创建 HashMap 对象 Sites\n        HashMap<String, String> Sites = new HashMap<String, String>();\n        // 添加键值对\n        Sites.put(\"one\", \"Google\");\n        Sites.put(\"two\", \"Runoob\");\n        Sites.put(\"three\", \"Taobao\");\n        Sites.put(\"four\", \"Zhihu\");\n        System.out.println(Sites);\n    }\n}",
  "options": [
   "没有输出",
   "{four=Zhihu, one=Google, two=Runoob, three=Taobao}",
   "运行时异常",
   "编译错误"
  ],
  "answer": 1,
  "explain": "实例「java-hashmap」的真实输出为 {four=Zhihu, one=Google, two=Runoob, three=Taobao}（此处节选{four=Zhihu, one=Google, two=Runoob, three=Taobao}）。来源：https://www.runoob.com/java/java-hashmap.html"
 },
 {
  "id": "mr0030",
  "book": "collection",
  "type": "output",
  "source": "在线实例·java-hashset",
  "prompt": "程序第一行输出是什么？",
  "code": "// 引入 HashSet 类\nimport java.util.HashSet;\npublic class RunoobTest {\n    public static void main(String[] args) {\n    HashSet<String> sites = new HashSet<String>();\n        sites.add(\"Google\");\n        sites.add(\"Runoob\");\n        sites.add(\"Taobao\");\n        sites.add(\"Zhihu\");\n        sites.add(\"Runoob\");  // 重复的元素不会被添加\n        System.out.println(sites);\n    }\n}",
  "options": [
   "没有输出",
   "编译错误",
   "运行时异常",
   "[Google, Runoob, Zhihu, Taobao]"
  ],
  "answer": 3,
  "explain": "实例「java-hashset」的真实输出为 [Google, Runoob, Zhihu, Taobao]（此处节选[Google, Runoob, Zhihu, Taobao]）。来源：https://www.runoob.com/java/java-hashset.html"
 },
 {
  "id": "mr0031",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-if-else-switch",
  "prompt": "程序其中一行输出是什么？",
  "code": "public class Demo2 {\n    // 下面是升序的代码\n    public void prit1(float c) {\n        float p = c / 2;// 升序排序\n        float d;// 声明行数变量\n        float e;// 声明打印*号的变量\n        float f;// 声明打印空格的变量\n        float r;// 声明升序排序\n        float s = c % 2;// 取模\n        if (s == 0) {\n            System.out.println(\"你输入的数据不能形成菱形结构\");\n        } else {\n            for (d = 1; d <= p; d++) {\n                for (f = p; f >= d; f--) {\n                    System.out.print(\" \");\n                }\n                for (e = 1; e <= d * 2 - 1; e++) {\n                    if (e == 1 || e == d * 2 - 1) {\n                        System.out.print(\"*\");// 如果是第一个数和最后一个数，就输入*\n                    } else {\n                        System.out.print(\" \");// 否则输入空格\n                    }\n                }\n                System.out.println();\n            }\n        }\n    }\n    // 下面是打印倒序的代码\n    public void prit2(float m) {\n        flo\n// ...（示例节选）",
  "options": [
   "System.out.println(\"输出200以内能被7整除但是不能被4整除的数字\");",
   "编译错误",
   "system.out.println(\"输出200以内能被7整除但是不能被4整除的数字\");",
   "运行时异常"
  ],
  "answer": 0,
  "explain": "实例「java-if-else-switch」的真实输出为 public class  Test{ ↵     public static void main(String[] args) { ↵         // TODO Auto-generated （此处节选System.out.println(\"输出200以内能被7整除但是不能被4整除的数字\");）。来源：https://www.runoob.com/java/java-if-else-switch.html"
 },
 {
  "id": "mr0032",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-if-else-switch",
  "prompt": "程序其中一行输出是什么？",
  "code": "public class Draw{\n    int a,b;    //a是要生成的菱形行数\n    int h;      //h是方法中的参数，也是行数\n    int i,j;    //i j是循环结构参数\n    public void draw(int h ){\n        for(i = 1 ;i <= h ;i++){         //逐行打印\n            for(j = 1;j <= h;j++){       //每行打印个数与行数保持一致\n                //下面语句是菱形四条边的函数，在边上的坐标点，打印*，否则打印空格\n                if(j == (h + 3) / 2 - i || j == (h - 1) / 2 + i || j == i - (h - 1 ) / 2 || j == (3 * h + 1) / 2 - i){\n                    System.out.print(\"*\");\n                }else{\n                    System.out.print(\" \");\n                }\n            }\n            System.out.println();        //第 i 行打印完换行\n        }\n    }\n    public static void main(String[] args){       //静态方法\n        Draw b = new Draw();                  //初始化方法\n        int a = 35;                          //赋值并执行draw方法\n        b.draw(a);\n    }\n}",
  "options": [
   "运行时异常",
   "system.out.println(\"输出200以内能被7整除但是不能被4整除的数字\");",
   "编译错误",
   "System.out.println(\"输出200以内能被7整除但是不能被4整除的数字\");"
  ],
  "answer": 3,
  "explain": "实例「java-if-else-switch」的真实输出为 public class  Test{ ↵     public static void main(String[] args) { ↵         // TODO Auto-generated （此处节选System.out.println(\"输出200以内能被7整除但是不能被4整除的数字\");）。来源：https://www.runoob.com/java/java-if-else-switch.html"
 },
 {
  "id": "mr0033",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-inheritance",
  "prompt": "程序第一行输出是什么？",
  "code": "class Animal {\n    void eat() {\n        System.out.println(\"animal : eat\");\n    }\n}\nclass Dog extends Animal {\n    void eat() {\n        System.out.println(\"dog : eat\");\n    }\n    void eatTest() {\n        this.eat();   // this 调用自己的方法\n        super.eat();  // super 调用父类方法\n    }\n}\npublic class Test {\n    public static void main(String[] args) {\n        Animal a = new Animal();\n        a.eat();\n        Dog d = new Dog();\n        d.eatTest();\n    }\n}",
  "options": [
   "Animal : eat",
   "animal : eat",
   "编译错误",
   "运行时异常"
  ],
  "answer": 1,
  "explain": "实例「java-inheritance」的真实输出为 animal : eat ↵ dog : eat ↵ animal : eat（此处节选animal : eat）。来源：https://www.runoob.com/java/java-inheritance.html"
 },
 {
  "id": "mr0034",
  "book": "collection",
  "type": "output",
  "source": "在线实例·java-iterator",
  "prompt": "程序第一行输出是什么？",
  "code": "// 引入 ArrayList 和 Iterator 类\nimport java.util.ArrayList;\nimport java.util.Iterator;\npublic class RunoobTest {\n    public static void main(String[] args) {\n        // 创建集合\n        ArrayList<String> sites = new ArrayList<String>();\n        sites.add(\"Google\");\n        sites.add(\"Runoob\");\n        sites.add(\"Taobao\");\n        sites.add(\"Zhihu\");\n        // 获取迭代器\n        Iterator<String> it = sites.iterator();\n        // 输出集合中的第一个元素\n        System.out.println(it.next());\n    }\n}",
  "options": [
   "编译错误",
   "google",
   "运行时异常",
   "Google"
  ],
  "answer": 3,
  "explain": "实例「java-iterator」的真实输出为 Google（此处节选Google）。来源：https://www.runoob.com/java/java-iterator.html"
 },
 {
  "id": "mr0035",
  "book": "collection",
  "type": "output",
  "source": "在线实例·java-iterator",
  "prompt": "程序第一行输出是什么？",
  "code": "// 引入 ArrayList 和 Iterator 类\nimport java.util.ArrayList;\nimport java.util.Iterator;\npublic class RunoobTest {\n    public static void main(String[] args) {\n        ArrayList<Integer> numbers = new ArrayList<Integer>();\n        numbers.add(12);\n        numbers.add(8);\n        numbers.add(2);\n        numbers.add(23);\n        Iterator<Integer> it = numbers.iterator();\n        while(it.hasNext()) {\n            Integer i = it.next();\n            if(i < 10) {\n                it.remove();  // 删除小于 10 的元素\n            }\n        }\n        System.out.println(numbers);\n    }\n}",
  "options": [
   "[11, 23]",
   "[12, 23]",
   "[13, 23]",
   "编译错误"
  ],
  "answer": 1,
  "explain": "实例「java-iterator」的真实输出为 [12, 23]（此处节选[12, 23]）。来源：https://www.runoob.com/java/java-iterator.html"
 },
 {
  "id": "mr0036",
  "book": "collection",
  "type": "output",
  "source": "在线实例·java-linkedlist",
  "prompt": "程序第一行输出是什么？",
  "code": "// 引入 LinkedList 类\nimport java.util.LinkedList;\npublic class RunoobTest {\n    public static void main(String[] args) {\n        LinkedList<String> sites = new LinkedList<String>();\n        sites.add(\"Google\");\n        sites.add(\"Runoob\");\n        sites.add(\"Taobao\");\n        sites.add(\"Weibo\");\n        System.out.println(sites);\n    }\n}",
  "options": [
   "运行时异常",
   "[Google, Runoob, Taobao, Weibo]",
   "没有输出",
   "编译错误"
  ],
  "answer": 1,
  "explain": "实例「java-linkedlist」的真实输出为 [Google, Runoob, Taobao, Weibo]（此处节选[Google, Runoob, Taobao, Weibo]）。来源：https://www.runoob.com/java/java-linkedlist.html"
 },
 {
  "id": "mr0037",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-loop",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Test {\n    public static void main(String args[]) {\n        for(int i=1;i<=9;i++){\n            for(int j=1;j<=i;j++){\n                System.out.print(j+\"*\"+i+\"=\"+i*j+\" \");\n            }\n            System.out.println();\n        }\n    }\n}",
  "options": [
   "编译错误",
   "1  01  02  03  04  05  06  07  08  09",
   "00  01  02  03  04  05  06  07  08  09",
   "-1  01  02  03  04  05  06  07  08  09"
  ],
  "answer": 2,
  "explain": "实例「java-loop」的真实输出为 00  01  02  03  04  05  06  07  08  09 ↵  -------------------------------------- ↵ 10  11  12  13  1（此处节选00  01  02  03  04  05  06  07  08  09）。来源：https://www.runoob.com/java/java-loop.html"
 },
 {
  "id": "mr0038",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-loop",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Test {\n    public static void main(String[] args) {\n        //定义变量\n        int i,j,q;\n        //打印菱形的上半部分，左边打印倒直角三角形的空格，右边打印等腰三角形\n        for( i = 1;i < 6; i ++) //外循环控制行数，共打印五行\n        {\n            //左边打印倒直角三角形空格\n            for( j = 5; j > i; j--) //与外循环关联，初始值不变，表达式变化，控制打印的列数\n            {\n                System.out.print(\" \");\n            }\n            //右边等腰三角形\n            for( q = 1;q < i*2; q++) //与外循环关联，初始值不变，表达式变化，打印奇数列1，3，5，7，9\n            {\n                System.out.print(\"*\");\n            }\n            System.out.println();    //换行\n        }\n        //打印菱形的下半部分，左边为直角三角形的空格，右边为倒的等腰三角形\n        for(i = 1; i < 5; i++) //外循环控制行数，共打印四行\n        {\n            //左边直角三角形空格\n            for(j = 1;j <= i; j++) {    //与外循环关联，初始值不变，表达式变化，共打印五行\n                System.out.print(\" \");\n            }\n            //右边倒直角三角形\n            for( q = i*2; q < 9 ; q++) {    //与外循环关联，初始值变化，\n// ...（示例节选）",
  "options": [
   "00  01  02  03  04  05  06  07  08  09",
   "1  01  02  03  04  05  06  07  08  09",
   "编译错误",
   "-1  01  02  03  04  05  06  07  08  09"
  ],
  "answer": 0,
  "explain": "实例「java-loop」的真实输出为 00  01  02  03  04  05  06  07  08  09 ↵  -------------------------------------- ↵ 10  11  12  13  1（此处节选00  01  02  03  04  05  06  07  08  09）。来源：https://www.runoob.com/java/java-loop.html"
 },
 {
  "id": "mr0039",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-loop",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Test {\n    public static void main(String []args) {\n        for(int i = 0; i < 10; i++){\n            for(int j = 0; j < 10; j++){\n                System.out.print(\"\" + i + j +\"  \");\n            }\n            System.out.println(\"\\n -------------------------------------- \\n\");\n        }\n        System.out.println(\"输出完毕！\");\n    }\n}",
  "options": [
   "编译错误",
   "1  01  02  03  04  05  06  07  08  09",
   "-1  01  02  03  04  05  06  07  08  09",
   "00  01  02  03  04  05  06  07  08  09"
  ],
  "answer": 3,
  "explain": "实例「java-loop」的真实输出为 00  01  02  03  04  05  06  07  08  09 ↵  -------------------------------------- ↵ 10  11  12  13  1（此处节选00  01  02  03  04  05  06  07  08  09）。来源：https://www.runoob.com/java/java-loop.html"
 },
 {
  "id": "mr0040",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-loop",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Test {\n    public static void main(String []args) {\n        for(int i = 0; i < 10; i++){\n            for(int j = 0; j < 10; j++){\n                if(i * 10 + j > 29){\n                    break;\n                }\n                System.out.print(\"\" + i + j +\"  \");\n            }\n            System.out.println(\"\\n -------------------------------------- \\n\");\n        }\n        System.out.println(\"输出完毕！\");\n    }\n}",
  "options": [
   "1  01  02  03  04  05  06  07  08  09",
   "编译错误",
   "-1  01  02  03  04  05  06  07  08  09",
   "00  01  02  03  04  05  06  07  08  09"
  ],
  "answer": 3,
  "explain": "实例「java-loop」的真实输出为 00  01  02  03  04  05  06  07  08  09 ↵  -------------------------------------- ↵ 10  11  12  13  1（此处节选00  01  02  03  04  05  06  07  08  09）。来源：https://www.runoob.com/java/java-loop.html"
 },
 {
  "id": "mr0041",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-loop",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Test {\n    public static void main(String []args) {\n        lable:\n        for(int i = 0; i < 10; i++){\n            for(int j = 0; j < 10; j++){\n                if(i * 10 + j > 29){\n                    break lable;\n                }\n                System.out.print(\"\" + i + j +\"  \");\n            }\n            System.out.println(\"\\n -------------------------------------- \\n\");\n        }\n        System.out.println(\"输出完毕！\");\n    }\n}",
  "options": [
   "-1  01  02  03  04  05  06  07  08  09",
   "1  01  02  03  04  05  06  07  08  09",
   "00  01  02  03  04  05  06  07  08  09",
   "编译错误"
  ],
  "answer": 2,
  "explain": "实例「java-loop」的真实输出为 00  01  02  03  04  05  06  07  08  09 ↵  -------------------------------------- ↵ 10  11  12  13  1（此处节选00  01  02  03  04  05  06  07  08  09）。来源：https://www.runoob.com/java/java-loop.html"
 },
 {
  "id": "mr0042",
  "book": "concurrent",
  "type": "output",
  "source": "在线实例·java-multithreading",
  "prompt": "程序其中一行输出是什么？",
  "code": "import java.util.concurrent.CompletableFuture;\nimport java.util.concurrent.CountDownLatch;\npublic class CompletableFutureDemo {\n    public static void main(String[] args) throws InterruptedException {\n        long l = System.currentTimeMillis();\n        CompletableFuture<Integer> completableFuture = CompletableFuture.supplyAsync(() -> {\n            System.out.println(\"执行耗时操作...\");\n            timeConsumingOperation();\n            return 100;\n        });\n        completableFuture.whenComplete((result, e) -> {\n            System.out.println(\"结果：\" + result);\n        });\n        System.out.println(\"主线程运算耗时:\" + (System.currentTimeMillis() - l) + \" ms\");\n        new CountDownLatch(1).await();\n    }\n    static void timeConsumingOperation() {\n        try {\n            Thread.sleep(3000);\n        } catch (Exception e) {\n            e.printStackTrace();\n        }\n    }\n}",
  "options": [
   "主线程运算耗时:74 ms",
   "主线程运算耗时:73 ms",
   "主线程运算耗时:75 ms",
   "编译错误"
  ],
  "answer": 0,
  "explain": "实例「java-multithreading」的真实输出为 执行耗时操作... ↵ 主线程运算耗时:74 ms ↵ 结果：100（此处节选主线程运算耗时:74 ms）。来源：https://www.runoob.com/java/java-multithreading.html"
 },
 {
  "id": "mr0043",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-number",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main {\n  public static void main(String[] args) {\n    double[] nums = { 1.4, 1.5, 1.6, -1.4, -1.5, -1.6 };\n    for (double num : nums) {\n      test(num);\n    }\n  }\n  private static void test(double num) {\n    System.out.println(\"Math.floor(\" + num + \")=\" + Math.floor(num));\n    System.out.println(\"Math.round(\" + num + \")=\" + Math.round(num));\n    System.out.println(\"Math.ceil(\" + num + \")=\" + Math.ceil(num));\n  }\n}",
  "options": [
   "Math.floor(0.4)=1.0",
   "math.floor(1.4)=1.0",
   "Math.floor(1.4)=1.0",
   "Math.floor(2.4)=1.0"
  ],
  "answer": 2,
  "explain": "实例「java-number」的真实输出为 Math.floor(1.4)=1.0 ↵ Math.round(1.4)=1 ↵ Math.ceil(1.4)=2.0 ↵ Math.floor(1.5)=1.0 ↵ Math.round(1.5)（此处节选Math.floor(1.4)=1.0）。来源：https://www.runoob.com/java/java-number.html"
 },
 {
  "id": "mr0044",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-operators",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main {\n    public static void main(String[] args) {\n        byte a = 1;\n        int b = 2;\n        long b2 = 3;\n        byte c = a + b;  // 报错\n        int c2 = b2 + b;  // 报错\n    }\n}",
  "options": [
   "byte b = -2",
   "Byte b = -1",
   "byte b = -0",
   "byte b = -1"
  ],
  "answer": 3,
  "explain": "实例「java-operators」的真实输出为 byte b = -1 ↵ (b >> 1) = -1 ↵ (b >>> 1) = 2147483647 ↵ hexof (b >> 1) = ffffffff ↵ hexof (b >>> 1) =（此处节选byte b = -1）。来源：https://www.runoob.com/java/java-operators.html"
 },
 {
  "id": "mr0045",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-operators",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Opetator {\n    public static void main(String[] args) {\n        byte b = -1;\n        short s = -1;\n        int i = -1;\n        long l = -1;\n        System.out.println(\"byte b = \" + b);\n        System.out.println(\"(b >> 1) = \" + (b >> 1));\n        System.out.println(\"(b >>> 1) = \" + (b >>> 1));\n        System.out.println(String.format(\"hexof (b >> 1) = %x\", (b >> 1)));\n        System.out.println(String.format(\"hexof (b >>> 1) = %x\", (b >>> 1)));\n        System.out.println(\"short s = \" + s);\n        System.out.println(\"(s >> 1) = \" + (s >> 1));\n        System.out.println(\"(s >>> 1) = \" + (s >>> 1));\n        System.out.println(String.format(\"hexof (s >> 1) = %x\", (s >> 1)));\n        System.out.println(String.format(\"hexof (s >>> 1) = %x\", (s >>> 1)));\n        System.out.println(\"int i = \" + i);\n        System.out.println(\"(i >> 1) = \" + (i >> 1));\n        System.out.println(\"(i\n// ...（示例节选）",
  "options": [
   "byte b = -1",
   "byte b = -2",
   "Byte b = -1",
   "byte b = -0"
  ],
  "answer": 0,
  "explain": "实例「java-operators」的真实输出为 byte b = -1 ↵ (b >> 1) = -1 ↵ (b >>> 1) = 2147483647 ↵ hexof (b >> 1) = ffffffff ↵ hexof (b >>> 1) =（此处节选byte b = -1）。来源：https://www.runoob.com/java/java-operators.html"
 },
 {
  "id": "mr0046",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-override-overload",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Overloading {\n    private static int i = 1;\n    private static double l = 3.1415;\n    private static String k = \"我是栗子\";\n    //参数类型不同\n    public void test(int a){\n        System.out.println(\"你输入了整数:\"+a);\n    }\n    public void test(double a){\n        System.out.println(\"你输入了浮点数:\"+a);\n    }\n    public void test(String a){\n        System.out.println(\"你输入了字符串:\"+a);\n    }\n    public static void main(String[] args){\n        Overloading lizi = new Overloading();\n        lizi.test(i);\n        lizi.test(l);\n        lizi.test(k);\n    }\n}",
  "options": [
   "你输入了整数：2",
   "编译错误",
   "你输入了整数：0",
   "你输入了整数：1"
  ],
  "answer": 3,
  "explain": "实例「java-override-overload」的真实输出为 你输入了整数：1 ↵ 你输入了浮点数：3.1415 ↵ 你输入了字符串：我是栗子（此处节选你输入了整数：1）。来源：https://www.runoob.com/java/java-override-overload.html"
 },
 {
  "id": "mr0047",
  "book": "io",
  "type": "output",
  "source": "在线实例·java-override-overload",
  "prompt": "程序第一行输出是什么？",
  "code": "/**\n * @author tangjia\n * @date 2017年10月29日 下午4:29:06\n * @version 1.0\n * @since jdk 1.8.0_65\n * 类说明:测试重载函数\n */\npublic class Main {\n    public static void main(String[] args) {\n        int age = 10;\n        String name = \"ii\";\n        handle(age);\n        handle(name);\n        handle(name,age);\n                handle(age,name);\n    }\n    public static void handle(int age) {\n        System.out.println(age);\n    }\n    public static void handle(String name) {\n        System.out.println(name);\n    }\n    public static void handle(int age,String name) {\n        System.out.println(\"the age of \"+name+\" is \"+age);\n    }\n    public static void handle(String name, int age) {\n        System.out.println(\"the age of \"+name+\" is \"+age);\n    }\n}",
  "options": [
   "hello!",
   "编译错误",
   "Hello!",
   "运行时异常"
  ],
  "answer": 2,
  "explain": "实例「java-override-overload」的真实输出为 Hello! ↵ 鸽了鸽了，不播了 ↵ 6（此处节选Hello!）。来源：https://www.runoob.com/java/java-override-overload.html"
 },
 {
  "id": "mr0048",
  "book": "exception",
  "type": "output",
  "source": "在线实例·java-override-overload",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.IOException;\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        People a=new People();\n        People b=new Up(6);\n        a.bark();\n        b.bark();\n        System.out.println(((Up)b).level); // 强制类型转换\n    }\n}\nclass People{\n    public void bark(){\n        System.out.println(\"Hello!\");\n    }\n}\nclass Up extends People{\n    public int level;\n    public Up(int lv){\n        level=lv;\n    }\n    public void bark(){\n        System.out.println(\"鸽了鸽了，不播了\");\n    }\n}",
  "options": [
   "Hello!",
   "hello!",
   "编译错误",
   "运行时异常"
  ],
  "answer": 0,
  "explain": "实例「java-override-overload」的真实输出为 Hello! ↵ 鸽了鸽了，不播了 ↵ 6（此处节选Hello!）。来源：https://www.runoob.com/java/java-override-overload.html"
 },
 {
  "id": "mr0051",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-polymorphism",
  "prompt": "程序其中一行输出是什么？",
  "code": "public class Test {\n    public static void main(String[] args) {\n      //show(new Cat());  // 以 Cat 对象调用 show 方法\n      //show(new Dog());  // 以 Dog 对象调用 show 方法\n      Animal a;\n      a = new Cat();\n      a.eat();\n      a.work();\n      a = new Dog();\n      a.eat();\n      a.work();\n  }\n    public static void show(Animal a)  {\n      a.eat();\n      a.work();\n    }\n}\nabstract class Animal {\n    abstract void eat();\n    abstract void work();\n}\nclass Cat extends Animal {\n    public void eat() {\n        System.out.println(\"吃鱼\");\n    }\n    public void work() {\n        System.out.println(\"抓老鼠\");\n    }\n}\nclass Dog extends Animal {\n    public void eat() {\n        System.out.println(\"吃骨头\");\n    }\n    public void work() {\n        System.out.println(\"看家\");\n    }\n}",
  "options": [
   "prter's age is 2",
   "prter's age is 4",
   "prter's age is 3",
   "Prter's age is 3"
  ],
  "answer": 2,
  "explain": "实例「java-polymorphism」的真实输出为 Polymorghpic Test ↵ prter's age is 3 ↵ alex's age is 1 ↵ Greeting from Animal ↵ null's age is 0 ↵ Gr（此处节选prter's age is 3）。来源：https://www.runoob.com/java/java-polymorphism.html"
 },
 {
  "id": "mr0052",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-polymorphism",
  "prompt": "程序其中一行输出是什么？",
  "code": "public class Test {\n    public static void main(String[] args) {\n        System.out.println(\"Polymorghpic Test\");\n        Animal a = new Dog();\n        Animal b = new Dog(\"smith\", 5);\n        // 子类的非静态方法与变量覆盖父类\n        a.getInfo();\n        // 子类通过super调用父类的非静态成员方法和变量\n        a.getSuperInfo();\n        // 子类的静态方法被父类隐藏\n        a.hello();\n        b.getInfo();\n        b.hello();\n    }\n}\nclass Animal {\n    String name;\n    int age;\n    public Animal() {\n        name = \"alex\";\n        age = 1;\n    }\n    public Animal(String nm, int ag) {\n        name = nm;\n        age = ag;\n    }\n    public void getInfo() {\n        System.out.print(name + \"'s age is \" + age + '\\n');\n    }\n    public void getSuperInfo() {}\n    public static void hello() {\n        System.out.println(\"Greeting from Animal\");\n    }\n}\nclass Dog extends Animal {\n    String name;\n    int age;\n    public Dog() {\n        name = \"prter\";\n// ...（示例节选）",
  "options": [
   "prter's age is 3",
   "prter's age is 2",
   "Prter's age is 3",
   "prter's age is 4"
  ],
  "answer": 0,
  "explain": "实例「java-polymorphism」的真实输出为 Polymorghpic Test ↵ prter's age is 3 ↵ alex's age is 1 ↵ Greeting from Animal ↵ null's age is 0 ↵ Gr（此处节选prter's age is 3）。来源：https://www.runoob.com/java/java-polymorphism.html"
 },
 {
  "id": "mr0053",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-polymorphism",
  "prompt": "程序其中一行输出是什么？",
  "code": "public class Test {\n    public static void main(String[] args) {\n        System.out.println(\"Polymorghpic Test\");\n        Animal a = new Dog();\n        Animal b = new Dog(\"smith\", 5);\n        Dog c = new Dog();\n        // 子类的非静态方法与变量覆盖父类\n        a.getInfo();\n        // 子类通过super调用父类的非静态成员方法和变量\n        a.getSuperInfo();\n        // 子类的静态方法被父类隐藏\n        a.hello();\n        b.getInfo();\n        b.hello();\n        // 调用子类的静态方法\n        c.hello();\n    }\n}\nclass Animal {\n    String name;\n    int age;\n    public Animal() {\n        name = \"alex\";\n        age = 1;\n    }\n    public Animal(String nm, int ag) {\n        name = nm;\n        age = ag;\n    }\n    public void getInfo() {\n        System.out.print(name + \"'s age is \" + age + '\\n');\n    }\n    public void getSuperInfo() {}\n    public static void hello() {\n        System.out.println(\"Greeting from Animal\");\n    }\n}\nclass Dog extends Animal {\n    S\n// ...（示例节选）",
  "options": [
   "prter's age is 2",
   "Prter's age is 3",
   "prter's age is 4",
   "prter's age is 3"
  ],
  "answer": 3,
  "explain": "实例「java-polymorphism」的真实输出为 Polymorghpic Test ↵ prter's age is 3 ↵ alex's age is 1 ↵ Greeting from Animal ↵ null's age is 0 ↵ Gr（此处节选prter's age is 3）。来源：https://www.runoob.com/java/java-polymorphism.html"
 },
 {
  "id": "mr0054",
  "book": "collection",
  "type": "output",
  "source": "在线实例·java-string",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.ArrayList;\nimport java.util.List;\npublic class Main {\n    public static void main(String[] args) {\n        String array[] = { \"First\", \"Second\", \"Third\" };\n        String a = \"HelloWorld\";\n        List<String> list = new ArrayList<String>();\n        list.add(a);\n        System.out.println(\"数组array的长度为\" + array.length);\n        System.out.println(\"字符串a的长度为\" + a.length());\n        System.out.println(\"list中元素个数为\" + list.size());\n    }\n}",
  "options": [
   "没有输出",
   "编译错误",
   "运行时异常",
   "数组array的长度为3"
  ],
  "answer": 3,
  "explain": "实例「java-string」的真实输出为 数组array的长度为3 ↵ 字符串a的长度为10 ↵ list中元素个数为1（此处节选数组array的长度为3）。来源：https://www.runoob.com/java/java-string.html"
 },
 {
  "id": "mr0055",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-tutorial",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Test {\n    public static void main(String[] args) {\n        System.out.println(args[0]);\n    }\n}",
  "options": [
   "没有输出",
   "$ javac Test.java",
   "运行时异常",
   "编译错误"
  ],
  "answer": 1,
  "explain": "实例「java-tutorial」的真实输出为 $ javac Test.java ↵ $ java Test runoob ↵ runoob（此处节选$ javac Test.java）。来源：https://www.runoob.com/java/java-tutorial.html"
 },
 {
  "id": "mr0057",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-variable-types",
  "prompt": "程序第一行输出是什么？",
  "code": "public class RunoobTest {\n    public static void main(String[] args) {\n        int a = 10, b = 20;\n        swap(a, b); // 调用swap方法\n        System.out.println(\"a = \" + a + \", b = \" + b); // 输出a和b的值\n    }\n    public static void swap(int x, int y) {\n        int temp = x;\n        x = y;\n        y = temp;\n    }\n}",
  "options": [
   "a = 11, b = 20",
   "a = 9, b = 20",
   "A = 10, b = 20",
   "a = 10, b = 20"
  ],
  "answer": 3,
  "explain": "实例「java-variable-types」的真实输出为 a = 10, b = 20（此处节选a = 10, b = 20）。来源：https://www.runoob.com/java/java-variable-types.html"
 },
 {
  "id": "mr0058",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-variable-types",
  "prompt": "程序第一行输出是什么？",
  "code": "public class StaticTest {\n    private static int staticInt = 2;\n    private int random = 2;\n    public StaticTest() {\n        staticInt++;\n        random++;\n        System.out.println(\"staticInt = \"+staticInt+\"  random = \"+random);\n    }\n    public static void main(String[] args) {\n        StaticTest test = new StaticTest();\n        StaticTest test2 = new StaticTest();\n    }\n}",
  "options": [
   "staticInt = 2  random = 3",
   "staticInt = 4  random = 3",
   "StaticInt = 3  random = 3",
   "staticInt = 3  random = 3"
  ],
  "answer": 3,
  "explain": "实例「java-variable-types」的真实输出为 staticInt = 3  random = 3 ↵ staticInt = 4  random = 3（此处节选staticInt = 3  random = 3）。来源：https://www.runoob.com/java/java-variable-types.html"
 },
 {
  "id": "mr0059",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-variable-types",
  "prompt": "程序第一行输出是什么？",
  "code": "class A{\n    static int i;\n    void change(int i1){i=i1;}\n}\npublic class Test{\n    public static void main(String[] args){\n    A.i=10;\n    A a=new A();\n    A b=new A();\n    System.out.println(A.i+\",\"+a.i+\",\"+b.i);//10,10,10\n    a.change(40);\n    System.out.println(A.i+\",\"+a.i+\",\"+b.i);//40,40,40\n    b.i+=10;\n    System.out.println(A.i+\",\"+a.i+\",\"+b.i);//50,50,50\n    }\n}",
  "options": [
   "staticVar1,instanceVar=2",
   "StaticVar1,instanceVar=1",
   "staticVar1,instanceVar=0",
   "staticVar1,instanceVar=1"
  ],
  "answer": 3,
  "explain": "实例「java-variable-types」的真实输出为 staticVar1,instanceVar=1 ↵ staticVar2,instanceVar=1 ↵ staticVar3,instanceVar=1 ↵ staticVar4,instance（此处节选staticVar1,instanceVar=1）。来源：https://www.runoob.com/java/java-variable-types.html"
 },
 {
  "id": "mr0060",
  "book": "api",
  "type": "output",
  "source": "在线实例·java-variable-types",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Test {\n    public static int staticVar=0;//静态变量,加static关键字\n    public int instanceVar=0;//实例变量\n    public void VariantTest(){\n           staticVar++;\n           instanceVar++;\n           System.out.println(\"staticVar\"+staticVar+\",instanceVar=\"+instanceVar);\n    }\n    public static void main(String[] args) {\n        for(int k=0;k<6;k++){\n            Test p=new Test();\n            p.VariantTest();\n        }\n    }\n}",
  "options": [
   "staticVar1,instanceVar=2",
   "staticVar1,instanceVar=0",
   "staticVar1,instanceVar=1",
   "StaticVar1,instanceVar=1"
  ],
  "answer": 2,
  "explain": "实例「java-variable-types」的真实输出为 staticVar1,instanceVar=1 ↵ staticVar2,instanceVar=1 ↵ staticVar3,instanceVar=1 ↵ staticVar4,instance（此处节选staticVar1,instanceVar=1）。来源：https://www.runoob.com/java/java-variable-types.html"
 },
 {
  "id": "mr0061",
  "book": "api",
  "type": "output",
  "source": "在线实例·java_class_methods",
  "prompt": "程序其中一行输出是什么？",
  "code": "public class Main {\n  static void myMethod() {\n    System.out.println(\"Hello World!\");\n  }\n  public static void main(String[] args) {\n    myMethod();\n  }\n}\n// 输出 \"Hello World!\"",
  "options": [
   "编译错误",
   "最高速是：199",
   "最高速是：200",
   "最高速是：201"
  ],
  "answer": 2,
  "explain": "实例「java_class_methods」的真实输出为 这辆车正以最快的速度行驶！ ↵ 最高速是：200（此处节选最高速是：200）。来源：https://www.w3school.com.cn/java/java_class_methods.asp"
 },
 {
  "id": "mr0062",
  "book": "api",
  "type": "output",
  "source": "在线实例·java_class_methods",
  "prompt": "程序其中一行输出是什么？",
  "code": "public class Main {\n  // 静态方法：\n  static void myStaticMethod() {\n    System.out.println(\"无需创建对象即可调用静态方法\");\n  }\n  // 公共方法：\n  public void myPublicMethod() {\n    System.out.println(\"公共方法必须通过创建对象来调用\");\n  }\n  // 主方法：\n  public static void main(String[] args) {\n    myStaticMethod(); // 调用静态方法\n    // myPublicMethod(); 这会编译错误\n    Main myObj = new Main(); // 创建 Main 的对象\n    myObj.myPublicMethod(); // 调用对象的公共方法\n  }\n}",
  "options": [
   "编译错误",
   "最高速是：199",
   "最高速是：201",
   "最高速是：200"
  ],
  "answer": 3,
  "explain": "实例「java_class_methods」的真实输出为 这辆车正以最快的速度行驶！ ↵ 最高速是：200（此处节选最高速是：200）。来源：https://www.w3school.com.cn/java/java_class_methods.asp"
 },
 {
  "id": "mr0063",
  "book": "api",
  "type": "output",
  "source": "在线实例·java_class_methods",
  "prompt": "程序其中一行输出是什么？",
  "code": "// 创建 Main 类\npublic class Main {\n  // 创建 fullThrottle() 方法\n  public void fullThrottle() {\n    System.out.println(\"这辆车正以最快的速度行驶！\");\n  }\n  // 创建 speed() 方法并添加参数\n  public void speed(int maxSpeed) {\n    System.out.println(\"最高速是：\" + maxSpeed);\n  }\n  // 在 main 中，调用 myCar 对象上的方法\n  public static void main(String[] args) {\n    Main myCar = new Main();   // 创建 myCar 对象\n    myCar.fullThrottle();      // 调用 fullThrottle() 方法\n    myCar.speed(200);          // 调用 speed() 方法\n  }\n}\n// 这辆车正以最快的速度行驶！\n// 最高速是：200",
  "options": [
   "最高速是：200",
   "最高速是：201",
   "编译错误",
   "最高速是：199"
  ],
  "answer": 0,
  "explain": "实例「java_class_methods」的真实输出为 这辆车正以最快的速度行驶！ ↵ 最高速是：200（此处节选最高速是：200）。来源：https://www.w3school.com.cn/java/java_class_methods.asp"
 },
 {
  "id": "mr0064",
  "book": "api",
  "type": "output",
  "source": "在线实例·java_date",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.time.LocalDate; // 导入 LocalDate 类\npublic class Main {\n  public static void main(String[] args) {\n    LocalDate myObj = LocalDate.now(); // 创建日期对象\n    System.out.println(myObj); // 显示当前日期\n  }\n}",
  "options": [
   "2020-10-27",
   "2022-10-27",
   "2021-10-27",
   "编译错误"
  ],
  "answer": 2,
  "explain": "实例「java_date」的真实输出为 2021-10-27（此处节选2021-10-27）。来源：https://www.w3school.com.cn/java/java_date.asp"
 },
 {
  "id": "mr0065",
  "book": "api",
  "type": "output",
  "source": "在线实例·java_date",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.time.LocalTime; // 导入 LocalTime 类\npublic class Main {\n  public static void main(String[] args) {\n    LocalTime myObj = LocalTime.now();\n    System.out.println(myObj);\n  }\n}",
  "options": [
   "17:00:57.186168",
   "编译错误",
   "16:00:57.186168",
   "18:00:57.186168"
  ],
  "answer": 0,
  "explain": "实例「java_date」的真实输出为 17:00:57.186168（此处节选17:00:57.186168）。来源：https://www.w3school.com.cn/java/java_date.asp"
 },
 {
  "id": "mr0066",
  "book": "api",
  "type": "output",
  "source": "在线实例·java_date",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.time.LocalDateTime; // 导入 LocalDateTime 类\npublic class Main {\n  public static void main(String[] args) {\n    LocalDateTime myObj = LocalDateTime.now();\n    System.out.println(myObj);\n  }\n}",
  "options": [
   "编译错误",
   "2020-10-27T17:00:57.189681",
   "2021-10-27T17:00:57.189681",
   "2022-10-27T17:00:57.189681"
  ],
  "answer": 2,
  "explain": "实例「java_date」的真实输出为 2021-10-27T17:00:57.189681（此处节选2021-10-27T17:00:57.189681）。来源：https://www.w3school.com.cn/java/java_date.asp"
 },
 {
  "id": "mr0067",
  "book": "api",
  "type": "output",
  "source": "在线实例·java_date",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.time.LocalDateTime; // 导入 LocalDateTime 类\nimport java.time.format.DateTimeFormatter; // 导入 DateTimeFormatter 类\npublic class Main {\n  public static void main(String[] args) {\n    LocalDateTime myDateObj = LocalDateTime.now();\n    System.out.println(\"格式化之前：\" + myDateObj);\n    DateTimeFormatter myFormatObj = DateTimeFormatter.ofPattern(\"dd-MM-yyyy HH:mm:ss\");\n    String formattedDate = myDateObj.format(myFormatObj);\n    System.out.println(\"格式化之后：\" + formattedDate);\n  }\n}",
  "options": [
   "格式化之前：2020-10-27T17:00:57.189091",
   "编译错误",
   "格式化之前：2022-10-27T17:00:57.189091",
   "格式化之前：2021-10-27T17:00:57.189091"
  ],
  "answer": 3,
  "explain": "实例「java_date」的真实输出为 格式化之前：2021-10-27T17:00:57.189091 ↵ 格式化之后：27-10-2021 17:00:57（此处节选格式化之前：2021-10-27T17:00:57.189091）。来源：https://www.w3school.com.cn/java/java_date.asp"
 },
 {
  "id": "mr0068",
  "book": "io",
  "type": "output",
  "source": "在线实例·java_encapsulation",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main {\n  public static void main(String[] args) {\n    Person myObj = new Person();\n    myObj.name = \"Bill\";  // 错误\n    System.out.println(myObj.name); // 错误\n  }\n}",
  "options": [
   "运行时异常",
   "Bill",
   "编译错误",
   "bill"
  ],
  "answer": 1,
  "explain": "实例「java_encapsulation」的真实输出为 Bill（此处节选Bill）。来源：https://www.w3school.com.cn/java/java_encapsulation.asp"
 },
 {
  "id": "mr0069",
  "book": "api",
  "type": "output",
  "source": "在线实例·java_enums",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main {\n  enum Level {\n    LOW,\n    MEDIUM,\n    HIGH\n  }\n  public static void main(String[] args) {\n    Level myVar = Level.MEDIUM;\n    System.out.println(myVar);\n  }\n}",
  "options": [
   "mEDIUM",
   "MEDIUM",
   "运行时异常",
   "编译错误"
  ],
  "answer": 1,
  "explain": "实例「java_enums」的真实输出为 MEDIUM（此处节选MEDIUM）。来源：https://www.w3school.com.cn/java/java_enums.asp"
 },
 {
  "id": "mr0070",
  "book": "api",
  "type": "output",
  "source": "在线实例·java_enums",
  "prompt": "程序第一行输出是什么？",
  "code": "enum Level {\n  LOW,\n  MEDIUM,\n  HIGH\n}\npublic class Main {\n  public static void main(String[] args) {\n    Level myVar = Level.MEDIUM;\n    switch(myVar) {\n      case LOW:\n        System.out.println(\"低级\");\n        break;\n      case MEDIUM:\n        System.out.println(\"中级\");\n        break;\n      case HIGH:\n        System.out.println(\"高级\");\n        break;\n    }\n  }\n}",
  "options": [
   "运行时异常",
   "中级",
   "没有输出",
   "编译错误"
  ],
  "answer": 1,
  "explain": "实例「java_enums」的真实输出为 中级（此处节选中级）。来源：https://www.w3school.com.cn/java/java_enums.asp"
 },
 {
  "id": "mr0071",
  "book": "exception",
  "type": "output",
  "source": "在线实例·java_files_create",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;  // 导入 File 类\nimport java.io.IOException;  // 导入 IOException 类来处理错误\npublic class CreateFile {\n  public static void main(String[] args) {\n    try {\n      File myObj = new File(\"filename.txt\");\n      if (myObj.createNewFile()) {\n        System.out.println(\"文件已创建：\" + myObj.getName());\n      } else {\n        System.out.println(\"文件已存在。\");\n      }\n    } catch (IOException e) {\n      System.out.println(\"发生错误。\");\n      e.printStackTrace();\n    }\n  }\n}",
  "options": [
   "文件已创建：filename.txt",
   "没有输出",
   "编译错误",
   "运行时异常"
  ],
  "answer": 0,
  "explain": "实例「java_files_create」的真实输出为 文件已创建：filename.txt（此处节选文件已创建：filename.txt）。来源：https://www.w3school.com.cn/java/java_files_create.asp"
 },
 {
  "id": "mr0072",
  "book": "exception",
  "type": "output",
  "source": "在线实例·java_files_create",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.FileWriter;   // 导入 FileWriter 类\nimport java.io.IOException;  // 导入 IOException 类来处理错误\npublic class WriteToFile {\n  public static void main(String[] args) {\n    try {\n      FileWriter myWriter = new FileWriter(\"filename.txt\");\n      myWriter.write(\"Java 中的文件可能很棘手，但它很有趣！\");\n      myWriter.close();\n      System.out.println(\"成功写入文件。\");\n    } catch (IOException e) {\n      System.out.println(\"发生错误。\");\n      e.printStackTrace();\n    }\n  }\n}",
  "options": [
   "运行时异常",
   "编译错误",
   "成功写入文件。",
   "没有输出"
  ],
  "answer": 2,
  "explain": "实例「java_files_create」的真实输出为 成功写入文件。（此处节选成功写入文件。）。来源：https://www.w3school.com.cn/java/java_files_create.asp"
 },
 {
  "id": "mr0073",
  "book": "io",
  "type": "output",
  "source": "在线实例·java_files_delete",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;  // 导入 File 类\npublic class DeleteFile {\n  public static void main(String[] args) {\n    File myObj = new File(\"filename.txt\");\n    if (myObj.delete()) {\n      System.out.println(\"已删除文件：\" + myObj.getName());\n    } else {\n      System.out.println(\"删除文件失败。\");\n    }\n  }\n}",
  "options": [
   "运行时异常",
   "没有输出",
   "编译错误",
   "已删除文件：filename.txt"
  ],
  "answer": 3,
  "explain": "实例「java_files_delete」的真实输出为 已删除文件：filename.txt（此处节选已删除文件：filename.txt）。来源：https://www.w3school.com.cn/java/java_files_delete.asp"
 },
 {
  "id": "mr0074",
  "book": "io",
  "type": "output",
  "source": "在线实例·java_files_delete",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;\npublic class DeleteFolder {\n  public static void main(String[] args) {\n    File myObj = new File(\"C:\\\\Users\\\\MyName\\\\Test\");\n    if (myObj.delete()) {\n      System.out.println(\"已删除文件夹：\" + myObj.getName());\n    } else {\n      System.out.println(\"删除文件夹失败。\");\n    }\n  }\n}",
  "options": [
   "没有输出",
   "编译错误",
   "已删除文件夹：Test",
   "运行时异常"
  ],
  "answer": 2,
  "explain": "实例「java_files_delete」的真实输出为 已删除文件夹：Test（此处节选已删除文件夹：Test）。来源：https://www.w3school.com.cn/java/java_files_delete.asp"
 },
 {
  "id": "mr0075",
  "book": "exception",
  "type": "output",
  "source": "在线实例·java_files_read",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.File;  // 导入 File 类\nimport java.io.FileNotFoundException;  // 导入这个类来处理错误\nimport java.util.Scanner; // 导入 Scanner 类以读取文本文件\npublic class ReadFile {\n  public static void main(String[] args) {\n    try {\n      File myObj = new File(\"filename.txt\");\n      Scanner myReader = new Scanner(myObj);\n      while (myReader.hasNextLine()) {\n        String data = myReader.nextLine();\n        System.out.println(data);\n      }\n      myReader.close();\n    } catch (FileNotFoundException e) {\n      System.out.println(\"发生错误。\");\n      e.printStackTrace();\n    }\n  }\n}",
  "options": [
   "编译错误",
   "运行时异常",
   "Java 中的文件可能很棘手，但它很有趣！",
   "java 中的文件可能很棘手，但它很有趣！"
  ],
  "answer": 2,
  "explain": "实例「java_files_read」的真实输出为 Java 中的文件可能很棘手，但它很有趣！（此处节选Java 中的文件可能很棘手，但它很有趣！）。来源：https://www.w3school.com.cn/java/java_files_read.asp"
 },
 {
  "id": "mr0076",
  "book": "io",
  "type": "output",
  "source": "在线实例·java_files_read",
  "prompt": "程序其中一行输出是什么？",
  "code": "import java.io.File;  // 导入 File 类\npublic class GetFileInfo {\n  public static void main(String[] args) {\n    File myObj = new File(\"filename.txt\");\n    if (myObj.exists()) {\n      System.out.println(\"文件名称：\" + myObj.getName());\n      System.out.println(\"绝对路径：\" + myObj.getAbsolutePath());\n      System.out.println(\"是否可写：\" + myObj.canWrite());\n      System.out.println(\"是否可读：\" + myObj.canRead());\n      System.out.println(\"文件大小：\" + myObj.length());\n    } else {\n      System.out.println(\"文件不存在。\");\n    }\n  }\n}",
  "options": [
   "文件大小：-1",
   "文件大小：0",
   "编译错误",
   "文件大小：1"
  ],
  "answer": 1,
  "explain": "实例「java_files_read」的真实输出为 文件名称：filename.txt ↵ 绝对路径：C:\\Users\\MyName\\filename.txt ↵ 是否可写：true ↵ 是否可读：true ↵ 文件大小：0（此处节选文件大小：0）。来源：https://www.w3school.com.cn/java/java_files_read.asp"
 },
 {
  "id": "mr0077",
  "book": "api",
  "type": "output",
  "source": "在线实例·java_getstarted",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello World\");\n  }\n}",
  "options": [
   "Hello World",
   "编译错误",
   "hello World",
   "运行时异常"
  ],
  "answer": 0,
  "explain": "实例「java_getstarted」的真实输出为 Hello World（此处节选Hello World）。来源：https://www.w3school.com.cn/java/java_getstarted.asp"
 },
 {
  "id": "mr0078",
  "book": "concurrent",
  "type": "output",
  "source": "在线实例·java_try_catch",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main {\n  public static void main(String[ ] args) {\n    int[] myNumbers = {1, 2, 3};\n    System.out.println(myNumbers[10]); // error!\n  }\n}",
  "options": [
   "exception in thread \"main\" java.lang.ArrayIndexOutOfBoundsException: 10",
   "Exception in thread \"main\" java.lang.ArrayIndexOutOfBoundsException: 10",
   "Exception in thread \"main\" java.lang.ArrayIndexOutOfBoundsException: 11",
   "Exception in thread \"main\" java.lang.ArrayIndexOutOfBoundsException: 9"
  ],
  "answer": 1,
  "explain": "实例「java_try_catch」的真实输出为 Exception in thread \"main\" java.lang.ArrayIndexOutOfBoundsException: 10 ↵         at Main.main(Main.（此处节选Exception in thread \"main\" java.lang.ArrayIndexOutOfBoundsException: 10）。来源：https://www.w3school.com.cn/java/java_try_catch.asp"
 },
 {
  "id": "mr0079",
  "book": "exception",
  "type": "output",
  "source": "在线实例·java_try_catch",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main {\n  public static void main(String[ ] args) {\n    try {\n      int[] myNumbers = {1, 2, 3};\n      System.out.println(myNumbers[10]);\n    } catch (Exception e) {\n      System.out.println(\"出错了。\");\n    }\n  }\n}",
  "options": [
   "出错了。",
   "没有输出",
   "编译错误",
   "运行时异常"
  ],
  "answer": 0,
  "explain": "实例「java_try_catch」的真实输出为 出错了。（此处节选出错了。）。来源：https://www.w3school.com.cn/java/java_try_catch.asp"
 },
 {
  "id": "mr0080",
  "book": "exception",
  "type": "output",
  "source": "在线实例·java_try_catch",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main {\n  public static void main(String[] args) {\n    try {\n      int[] myNumbers = {1, 2, 3};\n      System.out.println(myNumbers[10]);\n    } catch (Exception e) {\n      System.out.println(\"出错了。\");\n    } finally {\n      System.out.println(\"'try catch' 已结束。\");\n    }\n  }\n}",
  "options": [
   "编译错误",
   "没有输出",
   "出错了。",
   "运行时异常"
  ],
  "answer": 2,
  "explain": "实例「java_try_catch」的真实输出为 出错了。 ↵ 'try catch' 已结束。（此处节选出错了。）。来源：https://www.w3school.com.cn/java/java_try_catch.asp"
 },
 {
  "id": "mr0081",
  "book": "concurrent",
  "type": "output",
  "source": "在线实例·java_try_catch",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main {\n  static void checkAge(int age) {\n    if (age < 18) {\n      throw new ArithmeticException(\"拒绝访问 - 您需要至少满 18 岁。\");\n    }\n    else {\n      System.out.println(\"允许访问 - 您的年纪够大！\");\n    }\n  }\n  public static void main(String[] args) {\n    checkAge(15); // 将年龄设置为 15（低于 18 ...）\n  }\n}",
  "options": [
   "Exception in thread \"main\" java.lang.ArithmeticException: 拒绝访问 - 您需要至少满 18 岁。",
   "Exception in thread \"main\" java.lang.ArithmeticException: 拒绝访问 - 您需要至少满 19 岁。",
   "exception in thread \"main\" java.lang.ArithmeticException: 拒绝访问 - 您需要至少满 18 岁。",
   "Exception in thread \"main\" java.lang.ArithmeticException: 拒绝访问 - 您需要至少满 17 岁。"
  ],
  "answer": 0,
  "explain": "实例「java_try_catch」的真实输出为 Exception in thread \"main\" java.lang.ArithmeticException: 拒绝访问 - 您需要至少满 18 岁。 ↵         at Main.chec（此处节选Exception in thread \"main\" java.lang.ArithmeticException: 拒绝访问 - 您需要至少满 18 岁。）。来源：https://www.w3school.com.cn/java/java_try_catch.asp"
 },
 {
  "id": "mr0082",
  "book": "api",
  "type": "output",
  "source": "在线实例·java_type_casting",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main {\n  public static void main(String[] args) {\n    int myInt = 9;\n    double myDouble = myInt; // 自动转换：int 到 double\n    System.out.println(myInt);      // 输出 9\n    System.out.println(myDouble);   // 输出 9.0\n  }\n}",
  "options": [
   "// 将游戏中的最高可能得分设置为 499",
   "// 将游戏中的最高可能得分设置为 501",
   "// 将游戏中的最高可能得分设置为 500",
   "编译错误"
  ],
  "answer": 2,
  "explain": "实例「java_type_casting」的真实输出为 // 将游戏中的最高可能得分设置为 500 ↵ int maxScore = 500; ↵ // 用户的实际得分 ↵ int userScore = 423; ↵ /* 计算用户得分与最高可得分数之间（此处节选// 将游戏中的最高可能得分设置为 500）。来源：https://www.w3school.com.cn/java/java_type_casting.asp"
 },
 {
  "id": "mr0083",
  "book": "api",
  "type": "output",
  "source": "在线实例·java_type_casting",
  "prompt": "程序第一行输出是什么？",
  "code": "public class Main {\n  public static void main(String[] args) {\n    double myDouble = 9.78d;\n    int myInt = (int) myDouble; // 手动转换：double 转换为 int\n    System.out.println(myDouble);   // 输出 9.78\n    System.out.println(myInt);      // 输出 9\n  }\n}",
  "options": [
   "// 将游戏中的最高可能得分设置为 500",
   "// 将游戏中的最高可能得分设置为 499",
   "// 将游戏中的最高可能得分设置为 501",
   "编译错误"
  ],
  "answer": 0,
  "explain": "实例「java_type_casting」的真实输出为 // 将游戏中的最高可能得分设置为 500 ↵ int maxScore = 500; ↵ // 用户的实际得分 ↵ int userScore = 423; ↵ /* 计算用户得分与最高可得分数之间（此处节选// 将游戏中的最高可能得分设置为 500）。来源：https://www.w3school.com.cn/java/java_type_casting.asp"
 },
 {
  "id": "mr0084",
  "book": "api",
  "type": "output",
  "source": "在线实例·数组反转",
  "prompt": "程序其中一行输出是什么？",
  "code": "public class RunoobTest {\n\n    /* 创建方法，第一个与最后一个交互，第二个与倒数第二个交换，以此类推*/\n    static void reverse(int a[], int n)\n    {\n        int i, k, t;\n        for (i = 0; i < n / 2; i++) {\n            t = a[i];\n            a[i] = a[n - i - 1];\n            a[n - i - 1] = t;\n        }\n\n        System.out.println(\"反转后的数组是: \\n\");\n        for (k = 0; k < n; k++) {\n            System.out.println(a[k]);\n        }\n    }\n\n    public static void main(String[] args)\n    {\n        int [] arr = {10, 20, 30, 40, 50};\n        reverse(arr, arr.length);\n    }\n}",
  "options": [
   "49",
   "51",
   "编译错误",
   "50"
  ],
  "answer": 3,
  "explain": "实例「数组反转」的真实输出为 反转后数组是: ↵  ↵ 50 ↵ 40 ↵ 30 ↵ 20 ↵ 10（此处节选50）。来源：https://www.runoob.com/java/arrays-reverse.html"
 },
 {
  "id": "mr0085",
  "book": "io",
  "type": "output",
  "source": "在线实例·数组反转",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.*;\n\npublic class RunoobTest {\n\n    /* 使用 java.util.Arrays.asList(array) 方法*/\n    static void reverse(Integer a[])\n    {\n        Collections.reverse(Arrays.asList(a));\n        System.out.println(Arrays.asList(a));\n    }\n\n    public static void main(String[] args)\n    {\n        Integer [] arr = {10, 20, 30, 40, 50};\n        reverse(arr);\n    }\n}",
  "options": [
   "[51, 40, 30, 20, 10]",
   "编译错误",
   "[49, 40, 30, 20, 10]",
   "[50, 40, 30, 20, 10]"
  ],
  "answer": 3,
  "explain": "实例「数组反转」的真实输出为 [50, 40, 30, 20, 10]（此处节选[50, 40, 30, 20, 10]）。来源：https://www.runoob.com/java/arrays-reverse.html"
 },
 {
  "id": "mr0086",
  "book": "collection",
  "type": "output",
  "source": "在线实例·删除数组元素",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.util.ArrayList;\n\npublic class Main {\n    public static void main(String[] args)  {\n        ArrayList<String> objArray = new ArrayList<String>();\n        objArray.clear();\n        objArray.add(0,\"第 0 个元素\");\n        objArray.add(1,\"第 1 个元素\");\n        objArray.add(2,\"第 2 个元素\");\n        System.out.println(\"数组删除元素前：\"+objArray);\n        objArray.remove(1);\n        objArray.remove(\"第 0 个元素\");\n        System.out.println(\"数组删除元素后：\"+objArray);\n    }\n}",
  "options": [
   "数组删除元素前：[第 -1 个元素, 第 1 个元素, 第 2 个元素]",
   "数组删除元素前：[第 1 个元素, 第 1 个元素, 第 2 个元素]",
   "编译错误",
   "数组删除元素前：[第 0 个元素, 第 1 个元素, 第 2 个元素]"
  ],
  "answer": 3,
  "explain": "实例「删除数组元素」的真实输出为 数组删除元素前：[第 0 个元素, 第 1 个元素, 第 2 个元素] ↵ 数组删除元素后：[第 2 个元素]（此处节选数组删除元素前：[第 0 个元素, 第 1 个元素, 第 2 个元素]）。来源：https://www.runoob.com/java/arrays-remove.html"
 },
 {
  "id": "mr0087",
  "book": "exception",
  "type": "output",
  "source": "在线实例·查看端口是否已使用",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.IOException;\nimport java.net.InetSocketAddress;\nimport java.net.Socket;\nimport java.net.SocketAddress;\nimport java.net.SocketTimeoutException;\n\n\n\npublic class Main {\n\n    public static void main(String[] args) {\n        // 检测本地 80 端口\n        log(isSocketAliveUitlitybyCrunchify(\"localhost\", 80));\n\n        // 检测本地 8080 端口\n        log(isSocketAliveUitlitybyCrunchify(\"localhost\", 8080));\n\n        // 检测本地 8081 端口\n        log(isSocketAliveUitlitybyCrunchify(\"localhost\", 8081));\n\n        // 检测 runoob.com 的 80 端口\n        log(isSocketAliveUitlitybyCrunchify(\"runoob.com\", 80));\n\n         // 检测 runoob.com 的 443 端口\n        log(isSocketAliveUitlitybyCrunchify(\"runoob.com\", 443));\n\n        // 检测 runoob.com 的 81 端口\n        log(isSocketAliveUitlitybyCrunchify(\"runoob.com\", 81));\n    }\n\n    /**\n     * 判断主机端口\n     *\n     * @param hostName\n     * @param port\n     * @return boolean - true/fal\n// ...（示例节选）",
  "options": [
   "hostName: localhost, port: 79",
   "hostName: localhost, port: 80",
   "hostName: localhost, port: 81",
   "HostName: localhost, port: 80"
  ],
  "answer": 1,
  "explain": "实例「查看端口是否已使用」的真实输出为 hostName: localhost, port: 80 ↵ IOException - Unable to connect to localhost:80. Connection refused （此处节选hostName: localhost, port: 80）。来源：https://www.runoob.com/java/net-port.html"
 },
 {
  "id": "mr0088",
  "book": "concurrent",
  "type": "output",
  "source": "在线实例·Socket 实现多线程服务器程序",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.*;\nimport java.net.*;\n\npublic class Client {\n    public static void main(String[] args) {\n        String serverAddress = \"localhost\";\n        int port = 12345; // 服务器端口\n\n        try (Socket socket = new Socket(serverAddress, port)) {\n            System.out.println(\"已连接到服务器\");\n\n            OutputStream output = socket.getOutputStream();\n            PrintWriter writer = new PrintWriter(output, true);\n            InputStream input = socket.getInputStream();\n            BufferedReader reader = new BufferedReader(new InputStreamReader(input));\n            BufferedReader consoleReader = new BufferedReader(new InputStreamReader(System.in));\n\n            String userInput;\n            while ((userInput = consoleReader.readLine()) != null) {\n                writer.println(userInput);\n                String serverResponse = reader.readLine();\n                System.out.println(\"服务器回应\n// ...（示例节选）",
  "options": [
   "已连接到服务器",
   "没有输出",
   "编译错误",
   "运行时异常"
  ],
  "answer": 0,
  "explain": "实例「Socket 实现多线程服务器程序」的真实输出为 已连接到服务器（此处节选已连接到服务器）。来源：https://www.runoob.com/java/net-multisoc.html"
 },
 {
  "id": "mr0089",
  "book": "exception",
  "type": "output",
  "source": "在线实例·ServerSocket 和 Socket 通信实例",
  "prompt": "程序第一行输出是什么？",
  "code": "import java.io.BufferedReader;\nimport java.io.BufferedWriter;\nimport java.io.IOException;\nimport java.io.InputStream;\nimport java.io.InputStreamReader;\nimport java.io.OutputStream;\nimport java.io.OutputStreamWriter;\nimport java.net.Socket;\nimport java.net.UnknownHostException;\n\npublic class Client {\n   public static void main(String[] args) {\n      try {\n         Socket s = new Socket(\"127.0.0.1\",8888);\n\n         //构建IO\n         InputStream is = s.getInputStream();\n         OutputStream os = s.getOutputStream();\n\n         BufferedWriter bw = new BufferedWriter(new OutputStreamWriter(os));\n         //向服务器端发送一条消息\n         bw.write(\"测试客户端和服务器通信，服务器接收到消息返回到客户端\\n\");\n         bw.flush();\n\n         //读取服务器返回的消息\n         BufferedReader br = new BufferedReader(new InputStreamReader(is));\n         String mess = br.readLine();\n         System.out.println(\"服务器：\"+mess);\n      } catch (UnknownHostExce\n// ...（示例节选）",
  "options": [
   "没有输出",
   "运行时异常",
   "服务器：测试客户端和服务器通信，服务器接收到消息返回到客户端",
   "编译错误"
  ],
  "answer": 2,
  "explain": "实例「ServerSocket 和 Socket 通信实例」的真实输出为 服务器：测试客户端和服务器通信，服务器接收到消息返回到客户端（此处节选服务器：测试客户端和服务器通信，服务器接收到消息返回到客户端）。来源：https://www.runoob.com/java/net-serversocket-socket.html"
 }
];
