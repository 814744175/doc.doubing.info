/*
 * @Author: xtusu 814744175@qq.com
 * @Date: 2024-10-20 19:56:03
 * @LastEditors: xtusu 814744175@qq.com
 * @LastEditTime: 2025-06-30 15:51:45
 * @FilePath: \tpsd:\xampp\htdocs\doc.doubing.info\src\theme\DocItem\Content\index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import React from 'react';
import Content from '@theme-original/DocItem/Content';
import './ContentWrapper.css'; // 引入 CSS 文件

export default function ContentWrapper(props) {
  return (
    <>
      <div className="centered-image">
        <a href='https://curl.qcloud.com/Mk0W2r0I' target='_blank'>
          <img src='/img/1200_90.png' alt="Katherine Johnson" />
        </a>
      </div>
      <Content {...props} />
      <div className="wrapper">
        正文完
      </div>
      <div className="qr-code">
        <div className="qr-button">扫码加我微信</div>
        <img
          className="qr-image"
          src='/img/982b065327f196ba81079d938be8963.jpg'
          alt="post-qrcode"
        />
      </div>


      <div className="centered-image">
        <a href='https://curl.qcloud.com/01RygRgm' target='_blank'>
          <img src='/img/rhino-design-980x120x2.png' alt="Katherine Johnson" />
        </a>
      </div>
    </>
  );
}
