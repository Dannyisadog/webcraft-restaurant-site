"use client";

import { FormEvent, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";

export function ReservationForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
      {!isSubmitted ? (
        <form className="grid gap-5" onSubmit={onSubmit}>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="form-label">
              姓名
              <input type="text" name="name" required className="form-input" />
            </label>
            <label className="form-label">
              電子郵件
              <input
                type="email"
                name="email"
                required
                className="form-input"
              />
            </label>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <label className="form-label">
              日期
              <input type="date" name="date" required className="form-input" />
            </label>
            <label className="form-label">
              時間
              <input type="time" name="time" required className="form-input" />
            </label>
            <label className="form-label">
              人數
              <select name="guests" required className="form-input">
                <option value="2">2 位</option>
                <option value="3">3 位</option>
                <option value="4">4 位</option>
                <option value="5">5 位</option>
                <option value="6">6 位</option>
                <option value="7+">7 位以上</option>
              </select>
            </label>
          </div>

          <label className="form-label">
            特殊需求
            <textarea
              name="requests"
              rows={4}
              placeholder="例如：週年座位安排、飲食禁忌、無障礙需求..."
              className="form-input"
            />
          </label>

          <button type="submit" className="btn-primary mt-2 justify-center">
            送出訂位需求
          </button>
        </form>
      ) : (
        <div className="flex min-h-80 flex-col items-center justify-center text-center animate-rise-in">
          <div className="relative">
            <span className="absolute inset-0 animate-ping rounded-full bg-amber-400/35" />
            <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-[#0B0F14]">
              <FontAwesomeIcon icon={faCircleCheck} className="text-2xl" />
            </span>
          </div>
          <h3 className="mt-8 font-heading text-4xl text-white">
            已收到你的訂位需求
          </h3>
          <p className="mt-3 max-w-md text-white/75">
            感謝選擇 Ember & Oak，我們將盡快以電子郵件與你確認訂位資訊
          </p>
          <button
            type="button"
            onClick={() => setIsSubmitted(false)}
            className="btn-secondary mt-7"
          >
            再送出一筆
          </button>
        </div>
      )}
    </div>
  );
}
