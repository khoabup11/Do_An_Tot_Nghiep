import React from "react";
import { FaPhone, FaFacebookMessenger } from "react-icons/fa";
import { SiZalo } from "react-icons/si";

export default function FloatingButtons() {
  return (
    <div className="floating-buttons">
      <a href="tel:0914931123" className="floating-btn phone" aria-label="Gọi điện thoại">
        <FaPhone />
      </a>
      <a
        href="https://zalo.me/0914931123"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn zalo"
        aria-label="Chat Zalo"
      >
        <SiZalo />
      </a>
      <a
        href="https://www.facebook.com/phuocloi.0102"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn messenger"
        aria-label="Chat Messenger"
      >
        <FaFacebookMessenger />
      </a>
    </div>
  );
}
