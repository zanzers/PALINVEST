"use client";

import Image from "next/image";
import type { CatalogAgent_Props } from "../features.type/features.type";

function getSocialUrl(platform: string, value: string) {
  const normalizedPlatform = platform.toLowerCase();

  if (normalizedPlatform === "whatsapp") {
    let phone = value.replace(/\D/g, "");

    // Convert Philippine mobile number to international format.
    if (phone.startsWith("09")) {
      phone = `63${phone.slice(1)}`;
    }

    return `https://wa.me/${phone}`;
  }

  if (normalizedPlatform === "telegram") {
    return `https://t.me/${value.replace("@", "")}`;
  }

  return value.startsWith("http://") || value.startsWith("https://")
    ? value
    : `https://${value}`;
}

export function CatalogAgent({ agent }: CatalogAgent_Props) {
  const videoId = agent.video_url?.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?/]+)/,
  )?.[1];

  const socials = agent.socials ?? [];

  return (
    <section className="my-16 overflow-hidden rounded-3xl bg-[#e9eee7] px-6 py-12 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-10 text-center">
          <p className="text-left text-lg font-bold tracking-tight text-stone-900 sm:text-xl">
            Meet Our Top Agent
          </p>
        </div>

        {/* Agent Portrait and Introduction */}
        <div className="grid items-center gap-10 lg:grid-cols-2">

          {/* Agent Portrait */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative h-[320px] w-[260px] overflow-hidden rounded-[2rem] bg-stone-200 shadow-xl sm:h-[420px] sm:w-[340px]">
              {agent.avatar_url ? (
                <Image
                  src={agent.avatar_url}
                  alt={agent.full_name}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 260px, 340px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-stone-500">
                  No profile image
                </div>
              )}
            </div>
          </div>

          {/* Introduction */}
          <div className="space-y-5">
            <h3 className="text-3xl font-bold tracking-tight text-stone-900">
              Good Morning, Boss!
            </h3>

            <div>
              <h4 className="text-xl font-bold text-stone-800">
                I&apos;m {agent.full_name}
              </h4>

              {agent.headline && (
                <p className="mt-2 text-sm font-medium text-emerald-800">
                  {agent.headline}
                </p>
              )}
            </div>

            {agent.bio && (
              <p className="whitespace-pre-line text-sm leading-7 text-stone-600">
                {agent.bio}
              </p>
            )}
          </div>
        </div>

        {/* Video Introduction */}
        {videoId && (
          <div className="mx-auto mt-14 max-w-4xl">
            <div className="mb-5 text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-emerald-800">
                Get to know me
              </p>

              <h3 className="mt-2 text-2xl font-bold text-stone-900">
                A Little Introduction
              </h3>
            </div>

            <div className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-xl">
              <iframe
                src={`https://www.youtube.com/embed/${videoId}`}
                title={`${agent.full_name} - Agent Introduction`}
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {/* Social Media - Bottom */}
        {socials.length > 0 && (
          <div className="mt-12 border-t border-emerald-900/10 pt-8 text-center">
            <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-emerald-800">
              Follow me on
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.platform}
                  href={getSocialUrl(social.platform, social.value)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-emerald-800/20 bg-white px-5 py-2.5 text-sm font-semibold capitalize text-emerald-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-800 hover:text-white"
                >
                  {social.platform}
                </a>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}