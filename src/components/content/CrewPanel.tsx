"use client";

import Image from "next/image";
import { useState } from "react";
import { InnerPageLayout } from "@/components/layout/InnerPageLayout";
import { publicAssetPath } from "@/lib/site-data";
import type { CrewMember } from "@/types/site";
import styles from "./CrewPanel.module.css";

type CrewPanelProps = {
  members: CrewMember[];
};

export function CrewPanel({ members }: CrewPanelProps) {
  const [active, setActive] = useState(0);
  const current = members[active];
  const png = publicAssetPath(current.images.png);

  return (
    <InnerPageLayout
      eyebrowIndex="02"
      eyebrowTitle="Meet your crew"
      desktopMediaEnd
      stackMediaFirstOnMobile={false}
      media={
        <div className={styles.mediaFrame}>
          <Image
            src={png}
            alt={current.name}
            fill
            className={styles.mediaImage}
            sizes="(max-width: 1024px) 100vw, 540px"
            priority
          />
        </div>
      }
    >
      <div className={styles.content}>
        <div className={styles.tablist} role="tablist" aria-label="Crew">
          {members.map((m, i) => (
            <button
              key={m.name}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`${styles.tab} ${i === active ? styles.tabActive : styles.tabInactive}`}
              onClick={() => setActive(i)}
            >
              {m.role}
            </button>
          ))}
        </div>
        <p className={styles.role}>{current.role}</p>
        <h2 className={styles.title}>{current.name}</h2>
        <p className={styles.bio}>{current.bio}</p>
      </div>
    </InnerPageLayout>
  );
}
