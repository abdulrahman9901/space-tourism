import type { ReactNode } from "react";
import styles from "./InnerPageLayout.module.css";

type InnerPageLayoutProps = {
  eyebrowIndex: string;
  eyebrowTitle: string;
  media: ReactNode;
  children: ReactNode;
  desktopMediaEnd?: boolean;
  stackMediaFirstOnMobile?: boolean;
};

export function InnerPageLayout({
  eyebrowIndex,
  eyebrowTitle,
  media,
  children,
  desktopMediaEnd = false,
  stackMediaFirstOnMobile = true,
}: InnerPageLayoutProps) {
  const mediaColumnClass = `${styles.mediaColumn} ${
    desktopMediaEnd ? styles.mediaColumnMediaEnd : styles.mediaColumnMediaStart
  }`;
  const contentColumnClass = `${styles.contentColumn} ${
    desktopMediaEnd ? styles.contentColumnWhenMediaEnd : styles.contentColumnWhenMediaStart
  }`;

  const mediaCol = <div className={mediaColumnClass}>{media}</div>;

  const contentCol = <div className={contentColumnClass}>{children}</div>;

  return (
    <div className={styles.shell}>
      <p className={styles.eyebrow}>
        <span className={styles.eyebrowIndex}>{eyebrowIndex}</span>
        {eyebrowTitle}
      </p>
      <div className={styles.mainGrid}>
        {stackMediaFirstOnMobile ? (
          <>
            {mediaCol}
            {contentCol}
          </>
        ) : (
          <>
            {contentCol}
            {mediaCol}
          </>
        )}
      </div>
    </div>
  );
}
