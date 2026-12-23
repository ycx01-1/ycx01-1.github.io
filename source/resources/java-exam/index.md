---
title: Java 期末三套题 · 完整试卷带答案
date: 2026-12-23 22:30:00
layout: page
---

老师给的三套题，答案直接印在试卷上。正确选项加粗打勾，填空答案填在空里，程序阅读给输出，编程给完整代码。

[第一套](#第一套) · [第二套](#第二套) · [第三套](#第三套)

## 第一套

### 一、单项选择题

1、Java 语言中，byte 类型占用的二进制位数是：（　　）
- A、1 位
- B、2 位
- C、4 位
- **D、8 位 ✅**

> 解析：byte 占 1 字节，即 8 位。

2、下面定义数组的格式中正确的是：（　　）
- A、`int a[10]`
- B、`int a=new int[10]`
- **C、`int [] a=new int[5]` ✅**
- D、`int a[]`

> 解析：`int[] a = new int[5]` 是声明并创建数组；原题瑕疵：D 仅声明未初始化本身也合法，但题意选更完整的 C。

3、在 Java 中，下列哪些标识符是非法的？（　　）
- A、YourName
- B、isEmpty
- **C、3second ✅**
- D、abc3

> 解析：标识符不能以数字开头，`3second` 非法。

4、下列哪项是正确的 char 型变量的申明？（　　）
- A、`char ch = "R"`
- **B、`char ch= 'R'` ✅**
- C、`char ch="ABCD"`
- D、`char ch=' ABCD '`

> 解析：char 用单引号且只能放一个字符，如 `'R'`。

5、设 int x=1, float y=2，则表达式 x / y 的值是：（　　）
- A、0
- B、1
- C、2
- **D、以上都不是 ✅**

> 解析：有 float 参与运算，结果是 0.5，不是整数 0。

6、在 Java 语言中，用于标记回车符的转义字符是：（　　）
- A、`\b`
- B、`/b`
- **C、`\n` ✅**
- D、`/n`

> 解析：选项里只有 `\n` 可选；原题瑕疵：严格说 `\n` 是换行、`\r` 才是回车。

7、有如下程序段，该程序段执行后的 x 值：（　　）

```java
int x = 2;
do {
    x *= x;
} while (x < 16);
```

- A、32
- **B、16 ✅**
- C、8
- D、4

> 解析：do-while 先执行后判断，x 由 2 变 4、再变 16 后停下。

8、Java 中有三种循环语句，为了方便循环流程的控制，经常会使用 break 语句，关于 continue 语句的描述，正确的是（　　）。
- A、break 语句可以出现在循环控制语句之外的任何地方
- B、执行 break 语句的结果是本次循环必须执行完毕
- **C、执行到 break，则直接跳出该循环体，继续执行循环体后面的语句 ✅**
- D、break 语句是终止本次循环的执行，然后测试循环条件，准备进行下一次循环过程

> 解析：break 直接跳出循环；原题瑕疵：题干问 continue，四个选项说的却全是 break，选 C。

9、以下代码执行后的输出结果是：（　　）

```java
int i = 1;
switch (i) {
    case 0: System.out.print("Zero"); break;
    case 1: System.out.print("One"); break;
    case 2: System.out.print("Two"); break;
    default: System.out.print("Default");
}
```

- A、ZeroOneTwoDefault
- B、OneTwoDefault
- C、Default
- **D、One ✅**

> 解析：i=1 命中 case 1，输出 One 后被 break 跳出。

10、不能被再继承的类是：（　　）
- **A、final 类 ✅**
- B、abstract 类
- C、public 类
- D、用户自定义类

> 解析：final 类不能被继承。

11、下面关于构造方法的说法中，错误的是：（　　）
- A、构造方法也属于类的方法，用于创建对象的时候给成员变量赋值
- **B、构造方法不可以重载 ✅**
- C、构造方法不返回结果
- D、构造方法一定要和类名相同

> 解析：构造方法可以重载，说「不可以重载」是错误的。

12、要想定义个一个接口，则应该使用下面的哪个关键字：（　　）
- A、package
- B、class
- C、enum
- **D、interface ✅**

> 解析：定义接口用 interface 关键字。

13、现有两个类 A、B，以下描述中表示 B 继承自 A 的是：（　　）
- A、`class A extends`
- B、`class B implements A`
- C、`class A implements B`
- **D、`class B extends A` ✅**

> 解析：继承用 extends，`class B extends A` 表示 B 继承 A。

14、有如下两个类，若要在 Child 类中对 addvalue 方法进行重写，下面对于 Child 类中的 addvalue 方法头的描述哪个是正确的：（　　）

```java
class Parent {
    public int addvalue(int a, int b) {
        int s;
        s = a + b;
        return s;
    }
}
class Child extends Parent {
}
```

- **A、`int addvalue(int I,int j)` ✅**
- B、`void addvalue(int i,int j)`
- C、`void addvalue(double i)`
- D、`int addvalue(double a,int w)`

> 解析：重写要求返回类型和参数与父类一致，即 `int addvalue(int, int)`。

15、若想让一个线程进入睡眠状态，则要调用的方法是：（　　）
- A、init()
- B、run()
- **C、sleep() ✅**
- D、stop( )

> 解析：线程睡眠调用 sleep()。

16、已知一个多线程类 Athread，下列语句中哪个是新建并执行线程的语句？（　　）
- A、`Athread mythread; mythread.start();`
- B、`Athread mythread=new Athread(); mythread.run();`
- C、`Athread mythread; mythread.run();`
- **D、`Athread mythread=new Athread(); mythread.start();` ✅**

> 解析：先 new 创建对象，再 start() 启动线程；直接 run() 只是普通方法调用。

17、下列关于接口的描述中正确的是：（　　）
- A、一个类只能实现一个接口
- B、一个类在实现接口时可以不用实现接口中的所有方法
- C、接口不能从其他接口直接继承
- **D、接口中的方法都是抽象方法 ✅**

> 解析：接口中的方法都是抽象方法（Java 8 前的说法，默认方法除外）。

18、定义一个 int 类型的数组 iArr 后，可以用下面哪个选项可以获得数组的长度（　　）。
- A、`iArr.Length;`
- **B、`iArr.length` ✅**
- C、`iArr.size`
- D、`iArr.Size`

> 解析：数组长度是属性 length，不加括号；String 的 length() 才是方法。

19、顺序执行下列语句后，str2 的值是（　　）。`String str1 = "Thanks"; String str2 = str1.substring(0,2);`
- A、Thanks
- B、ks
- **C、Th ✅**
- D、hanks

> 解析：substring(0,2) 含头不含尾，取到 "Th"。

20、下面是 try-catch-finally 语句的模板，关于该语句，描述正确的是（　　）。

```java
try {
    语句 1；
} catch (Exception e) {
    语句 2；
} finally {
    语句 3；
}
```

- A、语句 2 一定会执行
- B、语句 2 是否执行与语句 1 没有关系
- C、语句 3 未必会执行
- **D、语句 3 是否执行与语句 2 没有关系 ✅**

> 解析：finally 里的语句 3 一定会执行，与 catch 的语句 2 无关。

### 二、填空题

1、在 Java 的基本数据类型中，char 型采用 Unicode 编码方案，每个 Unicode 码占用 **2** 字节内存空间，这样，无论是中文字符还是英文字符，都是占用 **2** 字节内存空间。

2、设 x = 2，则表达式 ( x + + )／3 的值是 **0**。

3、若 x = 5，y = 10，则表达式 x < y 和 x >= y 的值分别为 **true** 和 **false**。

4、**抽象（abstract）** 方法是一种仅有方法声明，没有具体方法体和操作实现的方法，该方法必须定义在抽象类之中。**final** 方法是不能被当前类的子类重写的方法。

5、若要给当前的程序添加一个包名，添加包名的语句关键字为：**package**，应该放在程序的位置为：**程序最前面（第一行）**，添加有包名的类的实际类名为：**包名.类名**。

### 三、程序阅读题

1、以下程序的输出结果为 **true---false**。

```java
class Test1 {
    public static void main(String[] args) {
        String s1 = new String("abcde");
        String s2 = new String("abcde");
        boolean b1 = s1.equals(s2);
        boolean b2 = s1 == s2;
        System.out.print(b1 + "---" + b2);
    }
}
```

> 解析：equals 比内容为 true，== 比地址为 false。

2、以下程序的输出结果为第一行 **1**，第二行 **Zi run**。

```java
public class Test2 {
    public static void main(String[] args) {
        Fu f = new Zi();
        System.out.println(f.num);
        f.show();
    }
}
class Fu {
    public int num = 1;
    public void show() {
        System.out.println("Fu run");
    }
}
class Zi extends Fu {
    public int num = 10;
    public void show() {
        System.out.println("Zi run");
    }
}
```

> 解析：多态中变量看父类（num=1），方法看子类（Zi run）。

### 四、程序填空题

> 原卷此大题标题写作「程序阅读题」，实际是程序填空。

1、程序实现功能为：1、将字符串 s1 转换成 Integer 对象，2、使用字符串 s1 和 s2 分别输出其对应整形数据相加的值 50，3、字符串拼接的结果 2327。

```java
class Test2 {
    public static void main(String[] args) {
        String s1 = "23";
        String s2 = "27";
        Integer integer = Integer.valueOf(s1); // 字符串转 Integer 对象，也可 new Integer(s1)
        int i1 = Integer.parseInt(s1);         // 转成 int：23
        int i2 = Integer.parseInt(s2);         // 转成 int：27
        System.out.print(i1 + i2);             // 数值相加：50
        System.out.print(s1 + s2);             // 字符串拼接：2327
    }
}
```

2、程序实现功能为判断 2016 年是否为闰年，闰年的算法为要么可以被 4 整除但不能被 100 整除，要么可以被 400 整除。

```java
public class Demo {
    public static void main(String[] args) {
        judge(2016);
    }
    public static void judge(int year) {
        // 能被 4 整除且不能被 100 整除，或能被 400 整除
        if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
            System.out.println(year + "是闰年");
        } else {
            System.out.println(year + "不是闰年");
        }
    }
}
```

### 五、编程题

1、存在一个抽象的 Animal 类，里面有一个抽象方法 eat()，写出其两个子类 Cat 类和 Dog 类，重写了 eat() 方法后的内容为打印一句 eat fish 和 eat bone。在测试类中提供一个方法可以使用多态的思想接收 Animal 类型的对象分别执行 Cat 和 Dog 中的 eat() 方法。

```java
abstract class Animal {
    abstract void eat(); // 抽象方法，子类必须重写
}
class Cat extends Animal {
    void eat() { System.out.println("eat fish"); }
}
class Dog extends Animal {
    void eat() { System.out.println("eat bone"); }
}
class Test {
    static void feed(Animal a) { a.eat(); } // 多态：形参是父类，传子类对象
    public static void main(String[] args) {
        feed(new Cat()); // 输出 eat fish
        feed(new Dog()); // 输出 eat bone
    }
}
```

2、分别用饿汉式和懒汉式两种方式写出单例设计模式的程序（懒汉式不考虑线程安全）。

```java
// 饿汉式：类一加载就创建对象
class Singleton1 {
    private static Singleton1 instance = new Singleton1(); // 自己持有自己
    private Singleton1() {}                                // 构造方法私有，外部不能 new
    public static Singleton1 getInstance() { return instance; }
}
// 懒汉式：用到时才创建（不考虑线程安全）
class Singleton2 {
    private static Singleton2 instance;                    // 先不创建
    private Singleton2() {}
    public static Singleton2 getInstance() {
        if (instance == null) instance = new Singleton2(); // 第一次调用才创建
        return instance;
    }
}
```

> 要点：构造方法 private、类自己持有自己的实例、对外提供 getInstance()。

---

## 第二套

### 一、判断题

1. 即使一个类中未显式定义构造函数，也会有一个缺省的构造函数，缺省的构造函数是无参函数，函数体为空。 **√** — 未显式定义时系统提供缺省无参构造函数。
2. 在 Java 的方法中定义一个常量要用 const 关键字。 **×** — Java 没有 const 定义常量，用 final。
3. 在异常处理中总是将可能产生异常的语句放在 try 块中，用 catch 子句去处理异常，而且一个 try 块之后只能对应一个 catch 语句。 **×** — 一个 try 可对应多个 catch。
4. Applet 是一种特殊的 Panel，它是 Java Applet 程序的最外层容器。 **√** — Applet 是特殊的 Panel，是最外层容器。
5. 一个线程对象的具体操作是由 run()方法的内容确定的，但是 Thread 类的 run()方法是空的,其中没有内容;所以用户程序要么派生一个 Thread 的子类并在子类里重新定义 run()方法,要么使一个类实现 Runnable 接口并书写其中 run()方法的方法体。 **√** — run() 定线程体，Thread 的 run() 为空，需重写或实现 Runnable。
6. Java 的字符类型采用的是 Unicode 编码，但所占字节由具体软硬件环境决定。 **×** — char 固定 2 字节，与软硬件无关。
7. 所有的鼠标事件都由 MouseListener 监听接口的监听者来处理。 **×** — 鼠标移动/拖动归 MouseMotionListener。
8. Java 语言中的数组元素下标总是从 0 开始，下标可以是整数或整型表达式。 **√** — 数组下标从 0 开始。
9. 如果 p 是父类 Parent 的对象，而 c 是子类 Child 的对象，则语句 p=c 是正确的。 **√** — 子类对象可赋给父类变量（向上转型）。
10. Java 程序里,创建新的类对象用关键字 new，回收无用的类对象使用关键字 free。 **×** — 没有 free，垃圾回收自动回收。
11. 由继承性可知，程序中子类拥有的成员数目一定大于等于父类拥有的成员数目。 **×** — private 成员子类继承但不能访问，数目不一定 ≥（此题有争议，倾向 ×）。
12. 静态初始化器是在其所属的类加载内存时由系统自动调用执行。 **√** — 静态初始化器类加载时执行。
13. Applet 是一种特殊的 Panel，它是 Java Applet 程序的最外层容器。 **√** — 同第 4 题（原卷重复）。
14. 注释的作用是使程序在执行时在屏幕上显示//之后的内容。 **×** — 注释不显示。
15. 在异常处理中，若 try 中的代码可能产生多种异常则可以对应多个 catch 语句，若 catch 中的参数类型有父类子类关系，此时应该将父类放在后面，子类放在前面。 **√** — catch 子类在前、父类在后。

### 二、选择题

1. 以下哪个方法用于定义线程的执行体？（ ）
   - A、start()
   - B、init()
   - **C、run()** ✅
   - D、synchronized()
   > 解析：run() 定线程执行体。
2. 下面哪个不是 Java 中的容器?（ ）
   - A、ScrollPane
   - **B、Canvas** ✅
   - C、Applet
   - D、Dialog
   > 解析：Canvas 不是容器，是组件。
3. 下面哪个方法与 applet 的显示无关?（ ）
   - **A、draw()** ✅
   - B、update()
   - C、repaint()
   - D、paint()
   > 解析：draw() 与 applet 显示无关，paint/update/repaint 相关。
4. 当 Frame 改变大小时，放在其中的按钮大小不变，则使用如下哪种布局方式?（ ）
   - **A、FlowLayout** ✅
   - B、CardLayout
   - C、BorderLayout
   - D、GridLayout
   > 解析：FlowLayout 下按钮大小不变。
5. 有如下代码段: 1) 2) { if(unsafe()){//do something…} 3) else if(safe()){//do the other…} 4) } 其中，方法 unsafe() 将抛出 IOException, 请问可将以下哪项填入第 1 行？（ ）
   - A、public IOException methodName()
   - B、public void methodName()
   - C、public void methodName() throw IOException
   - **D、public void methodName() throws IOException** ✅
   > 解析：throws IOException 声明抛出。
6. 以下哪个关键字可以用来对对象加互斥锁？（ ）
   - A、transient
   - **B、synchronized** ✅
   - C、serialize
   - D、static
   > 解析：synchronized 加互斥锁。
7. 在使用 interface 声明一个接口时，只可以使用（ ）修饰符修饰该接口。
   - A、private
   - B、protected
   - C、private protected
   - **D、public** ✅
   > 解析：interface 只能 public 修饰（与第 26 题重复）。
8. 编译并运行以下程序，以下描述哪个选项是正确的（ ）1. class A{ 2. protected boolean equals(){ 3. return super.equals();} 4. }
   - A、编译通过运行无异常
   - B、编译通过但运行时出错
   - **C、行 2 出错，不能成功编译** ✅
   - D、不能成功编译，行 3 出错
   > 解析：equals() 重写时父类 Object 的 equals 是 public，子类 protected 缩小权限，编译错（行 2）。
9. Java 的字符类型采用的是 Unicode 编码方案，每个 Unicode 码占用（ ）个比特位。
   - A、8
   - **B、16** ✅
   - C、32
   - D、64
   > 解析：char = 16 比特位。
10. 在编写 Java Applet 程序时，若需要对发生的事件作出响应和处理，一般需要在程序的开头写上( )语句。
    - A、import java.awt.* ;
    - B、import java.applet.* ;
    - C、import java.io.* ;
    - **D、import java.awt.event.* ;** ✅
    > 解析：事件处理导入 java.awt.event.*（与第 18 题重复）。
11. 以下关于构造函数的描述错误的是（ ）。
    - **A、构造函数的返回类型只能是 void 型。** ✅
    - B、构造函数是类的一种特殊函数，它的方法名必须与类名相同。
    - C、构造函数的主要作用是完成对类的对象的初始化工作。
    - D、一般在创建新对象时，系统会自动调用构造函数。
    > 解析：构造方法没有返回类型，说 void 错误。
12. 有程序如下，关于程序的描述哪个是正确的？（ ）public class Person{ static int arr[] = new int[10]; public static void main(String a[]) { System.out.println(arr[1]); } }
    - A、编译将产生错误
    - B、编译时正确，但运行时将产生错误
    - **C、正确，输出 0** ✅
    - D、正确，输出 null
    > 解析：int 数组默认 0，输出 0。
13. 有语句 String s="hello world"; ，以下操作哪个是不合法的？（ ）
    - A、int i=s.length();
    - **B、s>>>=3;** ✅
    - C、String ts=s.trim();
    - D、String t=s+"!";
    > 解析：s>>>=3 不合法，String 不能移位。
14. 给出如下代码: class Test{ private int m; public static void fun() { // some code... } } 如何使成员变量 m 被函数 fun()直接访问?（ ）
    - A、将 private int m 改为 protected int m
    - B、将 private int m 改为 public int m
    - **C、将 private int m 改为 static int m** ✅
    - D、将 private int m 改为 int m
    > 解析：static 方法只能直接访问 static 变量，m 改 static。
15. Java application 中的主类需包含 main 方法，main 方法的返回类型是什么？（ ）
    - A、int
    - B、float
    - C、double
    - **D、void** ✅
    > 解析：main 返回 void。
16. 有以下方法的定义，请选择该方法的返回类型（ ）。ReturnType method(byte x, double y) { return (short)x/y*2; }
    - A、byte
    - B、short
    - C、int
    - **D、double** ✅
    > 解析：(short)x/y*2，y 是 double，结果 double。
17. 下列哪些语句关于 Java 内存回收的说明是正确的?（ ）
    - A、程序员必须创建一个线程来释放内存
    - **B、内存回收程序负责释放无用内存** ✅
    - C、内存回收程序允许程序员直接释放内存
    - D、内存回收程序可以在指定的时间释放内存对象
    > 解析：内存回收负责释放无用内存。
18. 在编写 Java Applet 程序时，若需要对发生的事件作出响应和处理，一般需要在程序的开头写上( )语句。
    - A、import java.awt.* ;
    - B、import java.applet.* ;
    - C、import java.io.* ;
    - **D、import java.awt.event.* ;** ✅
    > 解析：同第 10 题（原卷重复）。
19. 容器 Panel 和 Applet 缺省使用的布局编辑策略是（ ）
    - A、BorderLayout
    - **B、FlowLayout** ✅
    - C、GridLayout
    - D、CardLayout
    > 解析：Panel/Applet 默认 FlowLayout，Frame 默认 BorderLayout。
20. 设有下面两个赋值语句：a = Integer.parseInt("123"); b = Integer.valueOf("123").intValue(); 下述说法正确的是（ ）。
    - A、a 是整数类型变量，b 是整数类对象。
    - B、a 是整数类对象，b 是整数类型变量。
    - C、a 和 b 都是整数类对象并且值相等。
    - **D、a 和 b 都是整数类型变量并且值相等。** ✅
    > 解析：parseInt 和 valueOf().intValue() 都是 int 值。
21. 编译并运行以下程序，以下描述哪个选项是正确的（ ）。1. class A{ 2. protected String toString(){ 3. return super.toString();} 4. }
    - A、编译通过运行无异常
    - B、编译通过但运行时出错
    - **C、行 2 出错，不能成功编译** ✅
    - D、不能成功编译，行 3 出错
    > 解析：toString() 同理，protected 缩小 public 权限编译错。
22. 有以下程序片段，下列哪个选项不能插入到行 1。（ ）1. 2.public class Interesting{ 3.//do sth 4. }
    - A、import java.awt.*;
    - B、package mypackage;
    - C、class OtherClass{ }
    - **D、public class MyClass{ }** ✅
    > 解析：一个文件只能一个 public 类，不能再加 public class。
23. 以下哪个不是 Java 的关键字？（ ）
    - **A、TRUE** ✅
    - B、const
    - C、super
    - D、void
    > 解析：TRUE 不是关键字（true 是字面量；const 是保留字算关键字）。
24. 关于以下 application 的说明，正确的是（ ）。1．class StaticStuff 2．{ 3．static int x；4．static { x+=5；} 5．public static void main（String args[ ]）6．{ 7．System.out.println("x=" + x); 8．} 9．static { x/=5;} 10．}
    - A、4 行与 9 行不能通过编译，因为缺少方法名和返回类型
    - B、9 行不能通过编译，因为只能有一个静态初始化器
    - **C、编译通过，执行结果为：x=1** ✅
    - D、能通过编译，但程序运行结果不可预知，因为变量 x 没有初始化
    > 解析：静态块按顺序：x=0→+5→/5=1，输出 x=1。
25. FilterOutputStream 是 BufferedOutputStream、DataOutputStream 及 PrintStream 的父类，以下哪个类可能是 FilterOutputStream 构造函数的参数类型？(
    - **A、OutputStream** ✅
    - B、File
    - C、InputStream
    - D、BufferedOutputStream
    > 解析：FilterOutputStream 构造参数是 OutputStream。
26. 在使用 interface 声明一个接口时，只可以使用（ ）修饰符修饰该接口。
    - A、private
    - B、protected
    - C、private protected
    - **D、public** ✅
    > 解析：同第 7 题（原卷重复）。
27. 有程序片段如下，以下哪个表示式的结果为 true？（ ）Float s=new Float(0.1f); Float t=new Float(0.1f); Double u=new Double(0.1);
    - A、s==t
    - **B、s.equals(t)** ✅
    - C、u.equals(s)
    - D、t.equals(u)
    > 解析：Float equals 比值 true；== 比地址 false；Float 与 Double equals 必 false。

### 三、程序阅读题

1. 写出以下程序的运行结果。()

```java
public class TestArray
{ public static void main(String args[ ]){
        int i , j ;
        int a[ ] = {1,3,2,5,4};
        for ( i = 0 ; i < a.length-1; i ++ ) {
             int k = i;
             for ( j = i ; j < a.length ; j++ )
                    if ( a[j]>a[k] ) k = j;
             int temp =a[i];
             a[i] = a[k];
             a[k] = temp; }
        for ( i =0 ; i<a.length; i++ )
              System.out.print(a[i]+" ");
        System.out.println( ); }
}
```

输出：**`5 4 3 2 1 `**

说明：选择排序降序。

2. 写出以下程序的功能。()

```java
import java.io.*;
class FileIODemo{
       public static void main(String[ ] args) throws IOException{
              int b;
              FileInputStream fileIn=new FileInputStream("test.java");
              while((b=fileIn.read())!=-1){
                     System.out.print((char)b); } }
}
```

功能：**读取 test.java 文件内容并逐字输出到屏幕**。

3. 写出以下程序的运行结果。

```java
import java.util.*;
public class Vec{
  public static void main(String[] args) {
     String[] s;
     s=new String[2];
     s[0]=new String("str1");
     s[1]=new String("str2");
     Vector v = new Vector();
     for(int i = 0; i <2; i++) v.addElement(s[i]);
     v.insertElementAt(new String("str0"),0);
     Enumeration e = v.elements();
     while(e.hasMoreElements()) System.out.print(e.nextElement()+" ");
     System.out.println();
     v.removeElement("str1" );
     for(int i = 0; i < v.size() ; i++) System.out.print(v.elementAt(i) +" ");
     System.out.println(); }
}
```

输出：第一行 **`str0 str1 str2 `**；第二行 **`str0 str2 `**

说明：头部插入 str0 后遍历，再删 str1。

4. 写出以下程序的运行结果。

```java
class OverloadDemo{
      void testOverload( int i ){
          System.out.println("int"); }
      void testOverload(String s){
            System.out.println("String"); }
     public static void main(String args[ ]){
            OverloadDemo a=new OverloadDemo ( );
            char ch='x';
            a.testOverload(ch); }
}
```

输出：**`int`**

说明：char 自动提升为 int，无 char 重载时走 int。

5. 阅读以下程序，写出输出结果。

```java
class First{
      public First(){
            aMethod(); }
      public void aMethod(){
            System.out.println("in First class");}
}
public class Second extends First{
      public void aMethod(){
            System.out.println("in Second class");}
      public static void main(String[ ] args){
            new Second( ); }
}
```

输出：**`in Second class`**

说明：父类构造调 aMethod，多态走子类重写。

6. 写出以下程序的运行结果。

```java
class StaticTest {
        static int x=1;
         int y;
              StaticTest()
          { y++; }
          public static void main(String args[ ]){
                StaticTest st=new StaticTest();
                System.out.println("x=" + x);
                System.out.println("st.y=" + st.y);
                st=new StaticTest();
                System.out.println("st.y=" + st.y); }
          static { x++;}
}
```

输出：**`x=2`** / **`st.y=1`** / **`st.y=1`**

说明：静态块 x++→2；y 是实例变量，每次 new 重新 0++=1。

7. 阅读以下程序：

```java
class Exp1
{
public static void main(String[] args)
 {
       String s,s1="";
       char c;
       s=args[0];
       for (int i=0;i<s.length();i++)
       { c=s.charAt(i);
              if(c>='a' && c<='z'){
                     s1=s1+Character.toUpperCase(c);
}else{
                    s1=s1+Character.toLowerCase(c); }
       }
          System.out.println(s1);
  }
 }
```

若在 dos 命令行输入：java Exp1 cHINA，则输出为 **China**。

说明：小写转大写、大写转小写。

8. 阅读以下程序：

```java
import java.io.*;public class AboutFile{
       public static void main(String[ ] args){
              BufferedReader b=new BufferedReader (new InputStreamReader(System.in));
              String s;
              System.out.flush();
              s=b.readLine();
              System.out.println("String is:"+s);
       }
 }
```

运行以上程序，若从键盘输入：java<回车>，则输出结果为 **String is:java**。

说明：原题瑕疵——原代码 readLine 未处理 IOException，严格编译报错，考试按意图答。

9. 阅读以下程序，写出输出结果。。

```java
class Animal {
   Animal() {
     System.out.print ("Animal "); }
}
public class Cat extends Animal {
  Cat() {
     System.out.print ("Cat "); }

     public static void main(String[] args) {
       Cat kitty= new Cat(); }
}
```

输出：**`Animal Cat `**

说明：先父类构造后子类。

10. 以下程序段的输出结果为 。

```java
class Cruncher{
      void crunch( int i ){
              System.out.print("int"); }
       void crunch(String s){
             System.out.print("String"); }
      public static void main(String args[ ]){
            Cruncher crun=new Cruncher ( );
            char ch='h';
            int i=12;
            crun.crunch(ch);
            System.out.print(",");
            crun.crunch(i); }
}
```

输出：**`int,int`**

说明：char→int 提升。

11. 阅读以下程序，输出结果为 。

```java
import java.io.*;
public class TestString
{ public static void main(String args[ ])
        { StringC s = new StringC ("cool","java");
              System.out.println(s); }
}
class StringC {
   String s1;
   String s2;
   StringC( String str1 , String str2 )
   { s1 = str1; s2 = str2; }
   public String toString( )
   { return s1+s2;}
}
```

输出：**`cooljava`**

说明：println 对象调 toString。

12. 以下程序段的输出结果为 。

```java
import java.util.*;
public class VecApp {
    public static void main(String[] args) {
      Vector v = new Vector();
      for(int i = 0; i <2; i++)
         v.addElement("v"+i);
      v.insertElementAt(new Integer(1),0);
      Enumeration e = v.elements();
      while(e.hasMoreElements())
         System.out.print(e.nextElement()+" ");
      System.out.println();
      v.removeElement("v1" );
      for(int i = 0; i < v.size() ; i++)
         System.out.print(v.elementAt(i) +" ");
      System.out.println();
  }
}
```

输出：第一行 **`1 v0 v1 `**；第二行 **`1 v0 `**

说明：头部插入 1 后遍历，再删 v1。

---

## 第三套

### 一、选择题

**1．下面用来运行 Java 应用程序的命令是（            ）**

A、javac
B、jdk
C、appletviewer
**D、java** ✅

> 解析：java 命令运行，javac 负责编译。

**2．main 方法是 Java Application 程序执行的入口点，关于 main 方法的方法头以下哪项是合法的（          ）**

A、public static void main（ ）
**B、public static void main（ String args[] ）** ✅
C、public static int main（String [] arg ）
D、public void main（String arg[] ）

> 解析：main 必须是 public static void 且带 String 数组参数。

**3．为 AB 类的一个无形式参数无返回值的方法 method 书写方法头，使得使用类名 AB 作为前缀就可以调用它，该方法头的形式为（        ）。**

**A、static void method( )** ✅
B、public void method( )
C、final void method( )
D、abstract void method( )

> 解析：用类名调用靠 static 修饰。

**4．下列哪个是合法的 Java 标识符？（              ）**

A、Tree&Glasses
B、case
**C、_$theLastOne** ✅
D、273.5

> 解析：标识符可由字母、$、_ 开头，case 是关键字，273.5 以数字开头且含小数点。

**5）给定 java 代码，如下：**

```java
public byte count（byte b1，byte b2）{
        return______；
}
```

**要使用这段代码能够编译成功，横线处可以填入（）。（选择一项）**

**a） (byte) (b1-b2)** ✅
b） (byte) b1-b2
c) b1-b2
d) (byte) b1/b2

> 解析：byte 运算先提升为 int，须对整个结果强制转换为 byte。

**6 编译 Java Application 源程序文件将产生相应的字节码文件，这些字节码文件的扩展名为（ ）。**

A、.Java
**B、.class** ✅
C、.html
D、.exe

> 解析：Java 字节码文件扩展名是 .class。

**7．若 a 的值为 3 时，下列程序段被执行后，c 的值是多少？（                      ）**

```java
c = 1;
if ( a>0 )
    if ( a>3 ) c = 2;
       else c = 3;
else c = 4;
```

A、1
B、2
**C、3** ✅
D、4

> 解析：a=3 时 a>0 为真、a>3 为假，else 就近配对，故 c=3。

**8．对于构造函数，下列叙述不正确的是（ ）。**

A、构造函数是类的一种特殊函数，它的方法名必须与类名相同。
**B、构造函数的返回类型只能是 void 型。** ✅
C、构造函数的主要作用是完成对类的对象的初始化工作。
D、一般在创建新对象时，系统会自动调用构造函数。

> 解析：构造方法没有返回类型，写 void 就不正确。

**9．下面的是关于类及其修饰符的一些描述，不正确的是：（ ）。**

A、abstract 类只能用来派生子类，不能用来创建 abstract 类的对象。
**B、final 类不但可以用来派生子类，也可以用来创建 final 类的对象。** ✅
C、abstract 不能与 final 同时修饰一个类。
D、abstract 方法必须在 abstract 类中声明，但 abstract 类定义中可以没有 abstract 方法。

> 解析：final 类不能派生子类，说“可以”不正确。

**10．在类设计中，类的成员变量要求仅仅能够被同一 package 下的类访问，请问应该使用下列（      ）哪个修辞词**

A. protected
B. public
C. private
**D. 不需要任何修辞词** ✅

> 解析：同包访问用默认权限，不加任何修饰符。

**11．若在某一个类定义中定义有如下的方法：abstract void performDial( ); 该方法属于（           ）。**

A、本地方法
B、最终方法
C、多态方法
**D、抽象方法** ✅

> 解析：abstract 修饰的方法就是抽象方法。

**12．以下语句不能通过编译的是（                   ）。**

A. int[] a={1,2,3,4};
B. int b[];
C. int c[]=new int[3];
**D. int d=new int[];** ✅

> 解析：D 类型不匹配且数组没给长度，不能通过编译。

**13．在 switch（表达式）语句中，表达式的类型不能为（              ）。**

A、byte
B、char
**C、long** ✅
D、int

> 解析：switch 不能用 long，byte/short/char/int/String/枚举可以。

**14．设有下面两个类的定义：**

```java
class Person {
}
class Student extends Person {
      long     id;    // 身份证号
           int score; // 入学总分
      String name;    // 姓名
     int getScore(){
         return score;
      }
}
```

**问：类 Person 和类 Student 的关系是（         ）。**

A、包含关系
**B、继承关系** ✅
C、关联关系
D、无关系，上述类定义有语法错误

> 解析：Student extends Person，是继承关系。

**15．设有下面的两个类定义：**

```java
class AA {
        void Show(){ System.out.println("我喜欢 Java!");
}
class BB extends AA {
        void Show(){ System.out.println("我喜欢 C++!");
}
```

**则顺序执行如下语句后输出结果为：（ ）**

```java
AA a；                    BB    b;
a.Show();              b.Show();
```

A、我喜欢 Java! / 我喜欢 C++!
B、我喜欢 C++! / 我喜欢 Java!
C、我喜欢 Java! / 我喜欢 Java!
D、我喜欢 C++! / 我喜欢 C++!

> 解析：⚠️ 本题无正确选项：a、b 未 new 就调用，编译/运行报错；若已 new 则输出“我喜欢 Java! 我喜欢 C++!”，考试遇此题选最接近的，留意题干是否漏了 new。

**16) 在 JAVA 中，要判断 D 盘下是否存在文件 abc.txt,应该使用以下（                   ）判断语句。（选择一项）**

a) if(new File("d:abc.txt") .exists() = =1)
b) if(File.exists("d:abc.txt") = =1)
**c) if(new File("d:/abc.txt") .exists( ) )** ✅
d) if(File.exists("d:/abc.txt))

> 解析：用 new File("d:/abc.txt").exists() 判断文件是否存在。

**17．在 Java 中，一个类可同时定义许多同名的方法，这些方法的形式参数的个数、类型或顺序各不相同，传回的值也可以不相同。这种面向对象程序特性称为（          ）。**

A、隐藏
B、覆盖
**C、重载** ✅
D、Java 不支持此特性

> 解析：同名方法参数不同称为重载。

**18．对于构造函数，下列叙述不正确的是（   ）。**

A、构造函数也允许重载。
B、子类无条件地继承父类的无参构造函数。
**C、子类不允许调用父类的构造函数。** ✅
D、在同一个类中定义的重载构造函数可以相互调用。

> 解析：子类可以用 super() 调用父类构造，说“不允许”不正确（B 的说法也不严谨，C 更错）。

**19．现有一变量声明为 boolean aa;下面赋值语句中正确的是（       ）。**

A、aa=0
B、aa=True
C、aa="true"
**D、aa=false** ✅

> 解析：boolean 只有小写的 true/false 两个值。

**20．使用以下哪些修饰符进行修饰时，子类不可访问其变量？（                          ）**

a) Protected
**b) Private** ✅
c) 以上两者都是
d) 以上都不是

> 解析：private 修饰的变量子类不可访问。

**21．下列方法定义中，方法头不正确的是（ ）。**

A)public int x( ){ ... }
B)public static int x( double y ){ ... }
C)void x( double d ) { ... }
**D)public static x( double a ){ ... }** ✅

> 解析：D 缺返回类型，方法头不正确。

**22．下列哪些语句关于内存回收的说明是正确的? （                      ）**

A 程序员必须创建一个线程来释放内存；
**B 内存回收程序负责释放无用内存** ✅
C 内存回收程序允许程序员直接释放内存
D 内存回收程序可以在指定的时间释放内存对象

> 解析：内存回收程序负责释放无用内存。

**23)在 java 中，以下代码（）正确地创建了一个 InputStreamReader 类型的对象。（           ）**

**a) new InputStreamReader(new FileInputStream("1.dat")) ;** ✅
b) new InputStreamReader(new FileReader("1.dat")) ;
c) new InputStreamReader(new BufferedReader("1.dat")) ;
d) new InputStreamReader("1.dat") ;

> 解析：InputStreamReader 套 FileInputStream，把字节流转字符流。

**24）在 Java 中，关于 HashMap 类的描述，以下说法错误的是（）。（选择一项）**

a) HashMap 使用键/值的形式保存数据
**b) HashMap 能够保证其中元素的顺序** ✅
c) HashMap 允许将 null 用作键
d) HashMap 允许将 null 用作值

> 解析：HashMap 不保证元素顺序，说“能够保证”错误。

**25) 在 java 中，已获得默认类型的 Resultset 对象 rs ，要获取结果集中的数据，必须执行的语句是（ ）。（选择一项）**

**a) rs.next()** ✅
b) rs.previous()
c) rs.getNext()
d) rs.getPrevious()

> 解析：先用 rs.next() 移动游标才能取数据。

### 二、问答及改错

**1、Overload 和 Override 的区别。Overloaded 的方法是否可以改变返回值的类型?（5 分）**

Overload 是重载：同一类中同名方法，参数个数、类型或顺序不同，返回类型可以改变，但不能只靠返回类型区分重载。Override 是重写：子类改写父类方法，方法名、参数、返回类型相同，访问权限不能缩小。所以 Overloaded 的方法**可以改变返回值的类型**。

**2、列举我们常见的运行时(Runtime)异常，至少 3 种，英文不会写写中文。**

任写 3 种即可，例如：

- NullPointerException：空指针异常
- ArrayIndexOutOfBoundsException：数组下标越界异常
- ClassCastException：类型转换异常
- ArithmeticException：算术异常（如除零）
- NumberFormatException：数字格式异常

**3、Java 语言如何进行异常处理，关键字：throws, throw, try, catch, finally 分别代表什么意义？在 try 块中可以抛出异常吗？**

- try：放可能发生异常的代码。
- catch：捕获并处理异常。
- finally：无论是否发生异常都执行，常用于关闭资源。
- throw：在方法内主动抛出一个异常对象。
- throws：在方法声明上声明该方法可能抛出的异常。

try 块中**可以抛出异常**，可以用 throw 主动抛，也可以调用会抛异常的方法。

**4、下列代码有什么错误？并修正。**

```java
public abstract class ClzA {
    public int i = 0;
    public static void main(String[] args) {
        ClzA a = new ClzA();
        System.out.println(a.i);
    }
}
```

错误：抽象类不能直接 new。修正：去掉 abstract，或建子类继承后再 new 子类。

```java
public class ClzA {   // 去掉abstract
    public int i = 0;
    public static void main(String[] args) {
        ClzA a = new ClzA();
        System.out.println(a.i);
    }
}
```

**5、下列代码有什么错误？并修正。**

```java
class Something {
    final int i;
    public void doSomething() {
        System.out.println("i =" + i);
    }
}
```

错误：final 变量 i 未初始化。修正：声明时赋值，或在构造方法里赋值。

```java
class Something {
    final int i = 0;
    public void doSomething() {
        System.out.println("i =" + i);
    }
}
```

### 三、阅读程序，写出运行结果

**1.**

```java
import java.io.*;
public class abc
{
    public static void main(String args[])
    {
        String s1 = "Hello!";
        String s2 = new String("I like Java!");
        System.out.println(s1+" "+s2);
    }
}
```

运行结果：**Hello! I like Java!**

**2.**

```java
class C0 {
  public C0(int x) {
      System.out.println("C0"+x);
    }
  C0() {System.out.println("C0");}
  }
  class C1 extends C0{
    public C1(int x) {
      System.out.println("C1"+x);
    }
  public static void main (String args[]) {
    new C1(1);
  }
}
```

运行结果：

**C0**

**C11**

（new C1(1) 先隐式 super() 调父类 C0()，再执行 C1(1)。）

**3．**

```java
class A{
   public int getNumber(int a) {
     return a + 1;
   }
 }
    class B extends A {
      public int getNumber (int a) {
        return a + 2;
      }
      public static void main (String args[]){
        A a = new B();
        System.out.println(a.getNumber(0));
      }
}
```

运行结果：**2**

（A a = new B()，多态调用 B 的 getNumber，0+2=2。）

**4.**

```java
public class Test extends TT{
    public void main(String args[]){
    Test t = new Test("Tom");
  }
  public Test(String s){
    super(s);
    System.out.println("How do you do?");
  }
  public Test(){
    this("I am Tom");
  }
}
class TT{
    public TT(){
      System.out.println("What a pleasure!");
    }
    public TT(String s){
      this();
      System.out.println("I am "+s);
    }
}
```

⚠️ 原题代码有瑕疵：main 不是 static。假设 main 改为 static，运行结果为：

**What a pleasure!**

**I am Tom**

**How do you do?**

**5．**

```java
import     java.io.* ;
public    class abc
{
     public    static   void    main(String args[ ])
     {     int   i , s = 0 ;
           int a[ ] = { 10 , 20 , 30 , 40 , 50 , 60 , 70 , 80 , 90 };
           for ( i = 0 ; i < a.length ; i ++ )
                 if ( i%3 == 0 ) s += a[i] ;
           System.out.println("s="+s);
       }
  }
```

运行结果：**s=120**

（下标 0、3、6 对应 a[0]=10、a[3]=40、a[6]=70，和为 120。）

### 四、编程题

**1. 编写一个程序，用户输入任何一个字符串之后，反转输出其结果。其运行结果如下所示：**

请输入一个字串：我在学习 Java 程序设计

您输入了：计设序程 avaJ 习学在我

```java
import java.util.Scanner;
public class Reverse {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("请输入一个字串：");
        String s = sc.nextLine();
        String r = new StringBuilder(s).reverse().toString();
        System.out.println("您输入了：" + r);
    }
}
```

不用 StringBuilder 的写法：`for (int i=s.length()-1;i>=0;i--) System.out.print(s.charAt(i));`

**2.编写一个 java 程序，输入形式为 First Middle Last 的人名并以 Last，First M.的形式打印出来。其中“M.”是中间名的和第一个字符。例如，如果输入“William Jefferson Clinton”，则输出为“Clinton，William J.”。**

```java
import java.util.Scanner;
public class Name {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();          // William Jefferson Clinton
        String[] p = s.split(" ");
        System.out.println(p[2] + ", " + p[0] + " " + p[1].charAt(0) + ".");
    }
}
```

输出：**Clinton, William J.**
