import { Link, Outlet } from 'react-router-dom';
import styles from './Layout.module.scss';

export const Layout = () => (
  <>
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <span className={styles.mark} />
          Forms Lite
        </Link>
      </div>
    </header>
    <main className={styles.main}>
      <Outlet />
    </main>
  </>
);
