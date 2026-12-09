---
sidebar_position: 10
---

# 全店商品

### 全店商品使用教程

1、下载 [http://download.doubing.info/tps/2024052201/HttpServer.zip](http://download.doubing.info/tps/2024052201/HttpServer.zip "http://download.doubing.info/tps/2024052201/HttpServer.zip") 客户端

2、复制 `HttpServer.zip` 到服务器中 `解压` 后使用。
> ![](https://doubing.info/wp-content/uploads/2024/05/2024-05-20-11_24_10-121.4.96.216-Remote-Desktop-Connection-Manager-v2.7.png)
解压前为1解压后为2，请勿在压缩包中直接打开使用。

3、解压后打开文件夹，双击打开 `HttpServer.exe` 程序后如下图所示
>![](https://doubing.info/wp-content/uploads/2024/05/2024-05-20-11_30_39-121.4.96.216-Remote-Desktop-Connection-Manager-v2.7.png)
1、填写 `*` 号，这个是固定的
2、填写 `8080` 端口号，如果同一个服务器有多开的话，这边端口要需要填写不一样的，比如一个服务器开了两个软件，那一个填`8080`后另外的就必须填其他的，比如`8081`、`8082`等
3、填写淘宝联盟的账号用户名，不需要有服务商的功能。
4、添加联盟账号密码
5、填写改联盟账号的pid，这个pid请使用联盟后台中 `爱分享` 这个pid。

4、系统中添加机器人，系统中路径为 `常规管理` - `机器管理` - `添加` 打开后如下图
> ![](https://doubing.info/wp-content/uploads/2024/05/2024-05-20-11_51_24-%E6%9C%BA%E5%99%A8%E7%AE%A1%E7%90%86.png)
1、机器名称自定义，用于标识改机器，方便使用时识别。
2、其中 `120.48.256.1` 为服务器ip，修改成自己的服务器ip地址，`8080` 为小伙伴Api服务器中的服务设置填写的 `端口号` ，中间的分号是英文的`:`号，请勿使用中文的`：`。
3、随便填
4、随便填
5、点击 `确定` 按钮提交保存。

5、员工账号绑定到指定的机器人，系统路径为 `权限管理` - `员工管理` 选择对应的员工进行 `编辑` ，编辑后选择对应的 `机器人` 后点击确定按钮即可。
> ![](https://doubing.info/wp-content/uploads/2024/05/2024-05-20-12_01_33-%E5%91%98%E5%B7%A5%E7%AE%A1%E7%90%86.png)
1、点击编辑按钮
2、选择对应的机器人
3、点击确定按钮

6、服务器开通指定端口，我们在3的步骤中设置了端口号，这步我们需要在服务器中开通设置的端口号才能正常访问。
> 1、[https://console.cloud.tencent.com/lighthouse/instance/index?rid=1](https://console.cloud.tencent.com/lighthouse/instance/index?rid=1 "https://console.cloud.tencent.com/lighthouse/instance/index?rid=1")点击链接打开腾讯云官网，登录设置的服务器的腾讯云账号。
2、进到如下的页面，路径为 `服务器`，点击对应ip的服务器，点击 `防火墙` 。 ![](https://doubing.info/wp-content/uploads/2024/05/%E5%BE%AE%E4%BF%A1%E6%88%AA%E5%9B%BE_20240520121213.png)
3、点击左上方蓝色的 `添加规则` 按钮，弹出如下图的窗口。
![](https://doubing.info/wp-content/uploads/2024/05/2024-05-20-12_15_36-%E6%9C%8D%E5%8A%A1%E5%99%A8-%E8%BD%BB%E9%87%8F%E4%BA%91-%E6%8E%A7%E5%88%B6%E5%8F%B0.png)
1、填写我们在小伙伴Api服务器软件中填写的端口号。
2、点击确定按钮即可

7、做完这步，全店商品就能正常使用了。


