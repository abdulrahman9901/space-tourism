"use client";

import { useState } from "react";
import { InnerPageLayout } from "@/components/layout/InnerPageLayout";
import { publicAssetPath } from "@/lib/site-data";
import type { TechnologyItem } from "@/types/site";
import styles from "./TechnologyPanel.module.css";

type TechnologyPanelProps = {
  items: TechnologyItem[];
};

export function TechnologyPanel({ items }: TechnologyPanelProps) {
  const [active, setActive] = useState(0);
  const current = items[active];
  const portrait = publicAssetPath(current.images.portrait);
  const landscape = publicAssetPath(current.images.landscape);

  return (
    <InnerPageLayout
      eyebrowIndex="03"
      eyebrowTitle="Space launch 101"
      desktopMediaEnd
      stackMediaFirstOnMobile={false}
      media={
        <div className={styles.mediaWrapper}>
          <picture>
            <source media="(min-width: 1024px)" srcSet={portrait} />
            <img
              src={landscape}
              alt={current.name}
              className={styles.mediaImage}
            />
          </picture>
        </div>
      }
    >
      <div className={styles.content}>
        <div className={styles.tablist} role="tablist" aria-label="Technology">
          {items.map((_, i) => (
            <button
              key={items[i].name}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`${styles.tab} ${i === active ? styles.tabActive : styles.tabInactive}`}
              onClick={() => setActive(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <p className={styles.terminology}>The terminology…</p>
        <h2 className={styles.title}>{current.name}</h2>
        <p className={styles.description}>{current.description}</p>
      </div>
    </InnerPageLayout>
  );
}
