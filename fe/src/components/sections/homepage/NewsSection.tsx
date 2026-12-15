"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { type ContentTopic, contentPlan } from "@/data/content-plan";

const featured = contentPlan.find((topic) => topic.id === "ba-buoc") ?? contentPlan[0];
const highlights = contentPlan.filter(({ id }) => ["lua-dao-sinh-vien", "deepfake", "workshop"].includes(id));
const related = contentPlan.filter((topic) => topic !== featured && !highlights.includes(topic)).slice(0, 5);

function TopicDate({ topic }: { topic: ContentTopic }) {
  return (
    <p className="text-xs font-semibold text-brand-strong">
      {topic.category} · dự kiến <time dateTime={topic.date.split("/").reverse().join("-")}>{topic.date}</time>
    </p>
  );
}

export default function NewsSection({ fullPlan = false }: { fullPlan?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<ContentTopic | null>(null);

  function openTopic(topic: ContentTopic) {
    setSelected(topic);
    dialog.current?.showModal();
  }

  function topicButton(topic: ContentTopic) {
    return (
      <button
        type="button"
        className="text-left font-bold hover:text-brand-primary hover:underline"
        onClick={() => openTopic(topic)}
      >
        {topic.title}
      </button>
    );
  }

  return (
    <section id="news" aria-labelledby="news-title" className="border-t border-brand-line bg-brand-bg py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 id="news-title" className="text-2xl font-extrabold text-brand-navy sm:text-4xl">
            {fullPlan ? "Lịch bài đăng dự kiến" : "Chủ đề phòng chống tin giả"}
          </h2>
          {!fullPlan && <Link href="/news" className="text-sm font-bold text-brand-primary hover:underline">Xem toàn bộ kế hoạch →</Link>}
        </div>

        {fullPlan ? (
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {contentPlan.map((topic) => (
              <li key={topic.id} className="border border-brand-line bg-white p-5">
                <TopicDate topic={topic} />
                <h3 className="my-2">{topicButton(topic)}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{topic.summary}</p>
              </li>
            ))}
          </ol>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <article className="grid items-center gap-5 border border-brand-line bg-white p-5 sm:grid-cols-2 sm:p-6">
                <div>
                  <TopicDate topic={featured} />
                  <h3 className="my-3 text-xl sm:text-2xl">{topicButton(featured)}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{featured.summary}</p>
                </div>
                {featured.image && (
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image fill src={featured.image} alt="" className="object-cover" sizes="(max-width: 640px) 100vw, 34vw" />
                  </div>
                )}
              </article>

              <div className="grid gap-4 sm:grid-cols-3">
                {highlights.map((topic) => (
                  <article key={topic.id} className="border border-brand-line bg-white">
                    {topic.image && (
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image fill src={topic.image} alt="" className="object-cover" sizes="(max-width: 640px) 100vw, 23vw" />
                      </div>
                    )}
                    <div className="p-4">
                      <TopicDate topic={topic} />
                      <h3 className="mt-2 text-sm leading-snug">{topicButton(topic)}</h3>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <aside className="border-t-4 border-brand-primary bg-brand-rose p-5 lg:col-span-4" aria-label="Các chủ đề khác">
              <h3 className="text-sm font-extrabold uppercase tracking-wide">Trong kế hoạch truyền thông</h3>
              <ul className="mt-3 divide-y divide-brand-line">
                {related.map((topic) => (
                  <li key={topic.id} className="py-3">
                    <TopicDate topic={topic} />
                    <h4 className="mt-1 text-sm">{topicButton(topic)}</h4>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        )}
      </div>

      <dialog
        ref={dialog}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        aria-labelledby="topic-title"
        className="w-[calc(100%-2rem)] max-w-lg border border-brand-line bg-white p-6 text-brand-navy backdrop:bg-black/55 sm:p-8"
      >
        <div>
          <form method="dialog" className="flex justify-end">
            <button type="submit" className="text-sm font-bold text-brand-primary hover:underline">Đóng</button>
          </form>
          {selected && (
            <>
              <TopicDate topic={selected} />
              <h3 id="topic-title" className="my-3 text-2xl font-extrabold">{selected.title}</h3>
              <p className="leading-relaxed text-slate-600">{selected.summary}</p>
              {selected.href && (
                <Link href={selected.href} onClick={() => dialog.current?.close()} className="brand-button mt-5">
                  {selected.id === "workshop" ? "Xem thông tin workshop →" : "Tìm hiểu về dự án →"}
                </Link>
              )}
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
