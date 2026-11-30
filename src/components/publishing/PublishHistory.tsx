"use client";

import { cn } from "@/lib/utils";
import { jobsProps, statusStyle } from "@/types/GlobalTypes";
import { formatDate } from "@/utils/globalUtils";



export function PublishHistory({ jobs }: jobsProps) {

    return (

        <section className="rounded-xl border bg-card p-5">

            <h2 className="text-lg font-semibold">
                Recent posts
            </h2>

            {jobs.length === 0 ? (

                <p className="mt-4 text-sm text-muted-foreground">
                    Nothing published yet.
                </p>

            ) : (

                <ul className="mt-4 divide-y">

                    {jobs.map((j) => (

                        <li key={j.id} className="space-y-1 py-3">

                            <div className="flex items-center justify-between gap-3">

                                <span
                                    className={cn(
                                        "rounded-full px-2 py-0.5 text-xs font-medium",
                                        statusStyle[j.status] ?? statusStyle["draft"],
                                    )}
                                >
                                    {j.status}
                                </span>

                                <span className="text-xs text-muted-foreground">
                                    {j.accountName ? `${j.accountName} · ` : ""}
                                    {formatDate(j.publishedAt ?? j.createdAt)}
                                </span>

                            </div>

                            <p className="line-clamp-2 text-sm">
                                {j.caption}
                            </p>

                            {j.error && (
                                <p className="text-xs text-destructive">
                                    {j.error}
                                </p>
                            )}

                        </li>

                    ))}

                </ul>

            )}

        </section>

    );
}