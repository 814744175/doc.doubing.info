---
slug: customer-management-backup-and-cleanup
title: 客户管理备份与清空教程
authors: []
tags: []
---

# 📦 客户管理 — 备份与清空操作指南

本教程介绍如何在 **Linux** 和 **Windows** 环境下，使用脚本快速完成以下操作：

✅ 备份数据库表  
✅ 导出为 CSV 文件  
✅ 清空表数据  
✅ 自动删除执行脚本

<!-- truncate -->

## Linux 操作步骤:


操作视频：
<video controls width="750">
  <source src="/videos/chrome_vUjDLsBonB.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

### 1️⃣ 执行命令

1. 进入宝塔面板
2. 点击数据库，备份数据库。
3. 点击终端，复制以下命令到终端中粘贴。
```bash
# 下载备份和导出脚本
curl -sSL http://download.doubing.info/tps/2025062301/backup_and_export_linux.sh  -o backup_and_export.sh
# 赋予执行权限
chmod +x backup_and_export.sh
# 执行脚本
./backup_and_export.sh

```
4. 根据提示去复制数据库密码过来粘贴，密码是不显示在屏幕上的，输入完成后按下回车键即可。
5. 导出完成后检查数据无误后，根据提示输入Y 按下回车键，清空客户管理系统数据表。
6. 操作完成。





## Windows 操作步骤:


 操作视频：

<video controls width="750">
  <source src="/videos/VirtualBoxVM_f8iNCI3Xh8.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>


:::tip 提示
安装视频进入文件夹后按 shift+鼠标右键弹出菜单才能看到在此处打开命令行的这个菜单。
:::

1. 进入宝塔面板备份数据库。
2. 进入mysql的bin目录`C:\BtSoft\mysql\MariaDB-10.1\bin`。
3. 在空白处 按住 `Shift` + `鼠标右键`，选择 “在此处打开命令行窗口”
4. 执行以下命令：

```powershell
curl -O http://download.doubing.info/tps/2025062301/backup_and_export_windows.bat && backup_and_export_windows.bat
```

5. 按照提示输入数据库密码
6. 确认导出的数据无误后，输入`Y`确认清空客户管理系统的数据表。
7. 完成。
