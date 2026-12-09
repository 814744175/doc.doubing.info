---
slug: tencent-cloud-lighthouse-open-port
title: 腾讯云如何开轻量应用放服务器端口（防火墙开启端口）
authors: []
tags: []
---

1. 登录到轻量应用服务器管理后台 [点击链接直达](https://console.cloud.tencent.com/lighthouse/instance/index?rid=4)
2. 在“服务器”中找到需要开通端口的轻量应用服务器，然后点击进入，如下图： <br/> ![alt text](image.png)
3. 在对应服务器管理界面点击`防火墙`进入，如下图 <br/> ![alt text](image-1.png)
<!-- truncate -->
4. 点击添加规则 <br/> ![alt text](image-2.png)
5. 填写好需要开通的端口号 <br/> ![alt text](image-3.png)
6. 点击确认按钮即可 <br/> ![alt text](image-4.png)
   
### 如果不能后还是不能访问，那么宝塔面板上面还需要放行该端口，放行方法如下：

1. 登录宝塔面板。
2. 点击安全菜单，进入后点击添加端口规则，如下图 <br/> ![alt text](image-5.png)
3. 在端口输入框输入端口 <br/> ![alt text](image-6.png)
4. 点击确认按钮即可