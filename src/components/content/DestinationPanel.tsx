"use client";

import Image from "next/image";
import { useState } from "react";
import { InnerPageLayout } from "@/components/layout/InnerPageLayout";
import { publicAssetPath } from "@/lib/site-data";
import type { Destination } from "@/types/site";
import styles from "./DestinationPanel.module.css";

type DestinationPanelProps = {
  items: Destination[];
};

export function DestinationPanel({ items }: DestinationPanelProps) {
  const [active, setActive] = useState(0);
  const current = items[active];
  const png = publicAssetPath(current.images.png);

  return (
    <InnerPageLayout
      eyebrowIndex="01"
      eyebrowTitle="Pick your destination"
      desktopMediaEnd
      stackMediaFirstOnMobile={false}
      media={
        <div className={styles.mediaFrame}>
          <Image
            src={png}
            alt={current.name}
            fill
            className={styles.mediaImage}
            sizes="(max-width: 1024px) 100vw, 445px"
            priority
          />
        </div>
      }
    >
      <div className={styles.content}>
        <div className={styles.tablist} role="tablist" aria-label="Destinations">
          {items.map((d, i) => (
            <button
              key={d.name}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`${styles.tab} ${i === active ? styles.tabActive : styles.tabInactive}`}
              onClick={() => setActive(i)}
            >
              {d.name}
            </button>
          ))}
        </div>
        <h2 className={styles.title}>{current.name}</h2>
        <p className={styles.description}>{current.description}</p>
        <dl className={styles.stats}>
          <div>
            <dt className={styles.statLabel}>Avg. distance</dt>
            <dd className={styles.statValue}>{current.distance}</dd>
          </div>
          <div>
            <dt className={styles.statLabel}>Est. travel time</dt>
            <dd className={styles.statValue}>{current.travel}</dd>
          </div>
        </dl>
      </div>
    </InnerPageLayout>
  );
}
