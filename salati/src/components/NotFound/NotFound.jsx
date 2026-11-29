import React from 'react';
import styles from './NotFound.module.css';

export default function NotFound() {
  const navigateTo = (targetPath) => {
    window.history.pushState({}, '', targetPath);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <section className={styles.notFoundSection}>
      <div className={styles.glassCard}>
        <span className={styles.statusPill}>خطأ في المسار • salati.work</span>

        <h1 className={styles.errorCode}>404</h1>
        <h2 className={styles.title}>عذراً، هذه الصفحة غير موجودة</h2>
        <p className={styles.description}>
          قد يكون الرابط الذي اتبعته غير صحيح أو تم نقل الصفحة. يمكنك العودة إلى الصفحة الرئيسية لمتابعة التصفح.
        </p>

        <div className={styles.actionsRow}>
          <button
            type="button"
            className={styles.primaryBtn}
            onClick={() => navigateTo('/')}
          >
            العودة إلى الرئيسية
          </button>
        </div>
      </div>
    </section>
  );
}