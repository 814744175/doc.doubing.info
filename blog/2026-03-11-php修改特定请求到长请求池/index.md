---
slug: nginx-route-long-requests-to-php-fpm-pool
title: php修改特定请求到长请求池
authors: []
tags: []
---

将下面的配置追加到Nginx对应的站点配置中。

<!-- truncate -->

```nginx
    # 长请求 SSE / 导出专用
    location ^~ /admin/tool/shoptoallitem/export {
    
        fastcgi_pass unix:/tmp/php-cgi-74-long.sock;
    
        include fastcgi_params;
    
        fastcgi_param SCRIPT_FILENAME $document_root/index.php;
        fastcgi_param SCRIPT_NAME /index.php;
    
        fastcgi_param PATH_INFO $uri;
    
        fastcgi_read_timeout 600;
        fastcgi_buffering off;
    }
```