---
slug: bt-upgrade-php-daemon
title: 宝塔面板升级php与创建php进程守护
authors: []
tags: []
---

# 📦 php升级和添加进程守护

本教程介绍如何在 **Linux** 和 **Windows** 的宝塔米面板环境下，升级php程序和添加php程序的守护进程：


<!-- truncate -->


## 备份网站和数据库
### 备份网站
   1. 登录宝塔面板后点击左侧菜单中的网站，然后找到小伙伴对应的网站，点击备份弹窗后点击备份站点，等待备份完成即可。![alt text](image.png)
### 备份数据库
   1. 点击宝塔面板左侧菜单数据库，找到huitao_tps的数据库点击备份弹窗后点击备份数据库，等待备份完成即可。![alt text](image-1.png)

## 更新PHP程序
1. 查看当前安装的版本，如下图如果已经是7.4的版本可跳过该步骤，不是的话需要按照以下步骤进行更新。![alt text](image-2.png) 
2. 点击宝塔面板左侧菜单 软件商店 选择运行环境，在软件列表中找到 PHP 7.4的版本点击安装即可.![alt text](image-3.png)
3. 安装完成后点击设置按钮，在弹出的窗口中点击安装扩展，找到redis扩展，点击安装。如果显示的是卸载，证明已经安装过了，不需要重复安装。![alt text](image-5.png)。
4. 安装sg，随便安装一个版本大于sg12的就行。 ![alt text](image-4.png)
5. 性能调整，点击性能调整，在并发方案中选择与机器相对应的内存即可![alt text](image-6.png)

## 进程守护

### liunx版本

1. 安装进程守护管理器。![alt text](image-7.png)
2. 安装完成后点击设置，点击添加守护进程，并输入对应的数据库点击确认按钮。![alt text](image-8.png) 
   
| 名称         | 启动用户 | 进程数量 | 启动优先级 | 启动命令                                      | 进程目录                  | 备注         |
|--------------|----------|----------|------------|-----------------------------------------------|---------------------------|--------------|
| order_queue  | www      | 1        | 999        | php think queue:listen --queue order_queue    | /www/wwwroot/huitao_tps/  | order_queue  |
| monitoring_queue  | www      | 1        | 999        | php think queue:listen --queue monitoring_queue    | /www/wwwroot/huitao_tps/  | monitoring_queue  |
| detail_queue  | www      | 1        | 999        | php think queue:listen --queue detail_queue    | /www/wwwroot/huitao_tps/  | detail_queue  |
| default  | www      | 1        | 999        | php think queue:listen   | /www/wwwroot/huitao_tps/  | default  |

添加以上表格中的4条数据即可。



### windows版本
1. 下载小伙伴PHP进程守护程序：👉[点击下载](http://download.doubing.info/tps/2025071001/%E5%B0%8F%E4%BC%99%E4%BC%B4PHP%E8%BF%9B%E7%A8%8B%E5%AE%88%E6%8A%A4%E7%A8%8B%E5%BA%8F.zip)
2. 下载后将安装包复制到服务器中解压后打开。![alt text](image-12.png)
3. 双击打开后状态为Running即可。



#### 进程对照表

| 名称         | 启动命令 |
|--------------|----------|
| order_queue  |  think queue:work --daemon --queue order_queue         |
| monitoring_queue  | think queue:work --daemon --queue monitoring_queue       |
| detail_queue  |  think queue:work --daemon --queue detail_queue         |
| default  |   think queue:work --daemon        |

