---
slug: php-fpm-long-request-pool
title: phpfpm创建独立长请求池
authors: []
tags: []
---

将下面代码添加到FPM配置文件中


<!-- truncate -->

```ini
[www_long]
listen = /tmp/php-cgi-74-long.sock
listen.owner = www
listen.group = www
listen.mode = 0666
user = www
group = www
pm = dynamic
pm.max_children = 10
pm.start_servers = 2
pm.min_spare_servers = 2
pm.max_spare_servers = 5
request_terminate_timeout = 600
request_slowlog_timeout = 60
slowlog = /www/server/php/74/var/log/slow-long.log

```