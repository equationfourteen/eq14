import React from "react";

export type PageSkeletonVariant = "home" | "training" | "canvas" | "contact";

interface PageSkeletonProps {
  variant?: PageSkeletonVariant;
}

function LightCardsBandSkeleton() {
  return (
    <section className="bg-[#F4F6F9] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-xs bg-[#FFCA20]/70" />
          <div className="eq14-skeleton h-3 w-36 rounded" />
        </div>
        <div className="eq14-skeleton mt-3 h-7 w-72 max-w-full rounded-lg sm:h-9 sm:w-96" />

        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#101B33]/8 bg-white p-4 sm:rounded-2xl sm:p-5"
            >
              <div className="eq14-skeleton h-5 w-8 rounded" />
              <div className="eq14-skeleton mt-3 h-4 w-4/5 rounded" />
              <div className="eq14-skeleton mt-2.5 h-3 w-full rounded" />
              <div className="eq14-skeleton mt-1.5 h-3 w-3/4 rounded" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Accessible route-level skeleton matching EQ14's hero and content band geometry. */
export function PageSkeleton({ variant = "home" }: PageSkeletonProps) {
  if (variant === "contact") {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label="Loading contact page"
        className="min-h-[75vh] bg-[#F4F6F9] pt-24 pb-12 sm:pb-14"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="overflow-hidden rounded-2xl border border-[#101B33]/10 bg-white sm:rounded-3xl">
            <div className="h-[3px] w-full bg-gradient-to-r from-[#FFCA20] via-[#FFCA20]/45 to-transparent" />
            <div className="space-y-4 px-6 py-9 sm:px-9">
              <div className="eq14-skeleton h-3 w-32 rounded" />
              <div className="eq14-skeleton h-7 w-2/3 rounded-lg" />
              <div className="eq14-skeleton h-3.5 w-full max-w-lg rounded" />
              <div className="grid gap-4 pt-4 sm:grid-cols-2">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="eq14-skeleton h-11 rounded-xl" />
                ))}
              </div>
              <div className="eq14-skeleton mt-2 h-11 w-44 rounded-xl" />
            </div>
          </div>
        </div>
        <span className="sr-only">Loading content</span>
      </div>
    );
  }

  if (variant === "training") {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label="Loading Corporate Training"
        className="bg-[#F7F8FC]"
      >
        <section className="relative flex min-h-svh flex-col overflow-hidden bg-[#101B33] pt-16 md:min-h-dvh lg:justify-center lg:bg-[#F7F8FC] lg:pt-24 lg:pb-12">
          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pt-3 pb-7 sm:px-8 sm:pt-5 sm:pb-10 lg:my-auto lg:grid lg:flex-none lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-0">
            <div className="flex flex-1 flex-col justify-between lg:col-span-6 lg:block">
              <div className="eq14-skeleton-dark h-7 w-56 rounded-lg lg:hidden" />
              <div className="eq14-skeleton hidden h-7 w-56 rounded-lg lg:block" />

              <div className="my-auto py-3 lg:my-0 lg:mt-5 lg:py-0">
                <div className="space-y-3">
                  <div className="eq14-skeleton-dark h-10 w-64 rounded-lg lg:hidden" />
                  <div className="eq14-skeleton-dark h-10 w-72 rounded-lg lg:hidden" />
                  <div className="eq14-skeleton-dark h-10 w-60 rounded-lg lg:hidden" />
                  <div className="eq14-skeleton hidden h-12 w-72 rounded-lg lg:block" />
                  <div className="eq14-skeleton hidden h-12 w-80 rounded-lg lg:block" />
                </div>
                <div className="mt-5 space-y-2">
                  <div className="eq14-skeleton-dark h-4 w-full max-w-md rounded lg:hidden" />
                  <div className="eq14-skeleton-dark h-4 w-4/5 max-w-sm rounded lg:hidden" />
                  <div className="eq14-skeleton hidden h-4 w-full max-w-md rounded lg:block" />
                  <div className="eq14-skeleton hidden h-4 w-4/5 max-w-sm rounded lg:block" />
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:mt-8 lg:block">
                <div className="eq14-skeleton-dark h-14 w-full rounded-xl lg:hidden" />
                <div className="eq14-skeleton hidden h-14 w-full rounded-xl lg:block" />
                <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-3 lg:mt-6">
                  <div className="eq14-skeleton-dark h-11 w-full rounded-lg sm:w-44 lg:hidden" />
                  <div className="eq14-skeleton-dark h-11 w-full rounded-lg sm:w-56 lg:hidden" />
                  <div className="eq14-skeleton hidden h-11 w-44 rounded-lg lg:block" />
                  <div className="eq14-skeleton hidden h-11 w-56 rounded-lg lg:block" />
                </div>
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#244F91]/12 bg-white shadow-sm">
                <div className="eq14-skeleton aspect-[16/10] w-full" />
                <div className="grid grid-cols-3 gap-4 border-t border-[#244F91]/10 px-6 py-4">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="space-y-2">
                      <div className="eq14-skeleton mx-auto h-5 w-10 rounded" />
                      <div className="eq14-skeleton mx-auto h-3 w-20 rounded" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <LightCardsBandSkeleton />
        <span className="sr-only">Loading content</span>
      </div>
    );
  }

  const isCanvas = variant === "canvas";
  const heroBg = isCanvas ? "bg-[#142D3D]" : "bg-[#101B33]";

  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={isCanvas ? "Loading Corporate Canvas" : "Loading EQ14"}
    >
      <section
        className={`relative flex min-h-svh flex-col overflow-hidden ${heroBg} pt-16 md:min-h-dvh`}
      >
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pt-3 pb-7 sm:px-8 sm:pt-5 sm:pb-12">
          <div className="eq14-skeleton-dark h-4 w-56 rounded" />

          <div className="my-auto max-w-2xl py-4 sm:py-8">
            <div className="space-y-3">
              <div className="eq14-skeleton-dark h-11 w-64 rounded-lg sm:h-14 sm:w-96" />
              <div className="eq14-skeleton-dark h-11 w-72 rounded-lg sm:h-14 sm:w-[28rem]" />
              {isCanvas && (
                <div className="eq14-skeleton-dark h-11 w-52 rounded-lg sm:h-14 sm:w-72" />
              )}
            </div>
            <div className="mt-6 space-y-2.5">
              <div className="eq14-skeleton-dark h-4 w-full max-w-xl rounded" />
              <div className="eq14-skeleton-dark h-4 w-4/5 max-w-md rounded" />
            </div>

            <div className="mt-8 hidden gap-3 sm:flex">
              <div className="eq14-skeleton-dark h-11 w-52 rounded-lg" />
              <div className="eq14-skeleton-dark h-11 w-48 rounded-lg" />
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:hidden">
            <div className="eq14-skeleton-dark h-12 w-full rounded-lg" />
            <div className="eq14-skeleton-dark h-12 w-full rounded-lg" />
          </div>
        </div>
      </section>

      <LightCardsBandSkeleton />
      <span className="sr-only">Loading content</span>
    </div>
  );
}
