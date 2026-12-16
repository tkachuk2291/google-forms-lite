import { Link } from 'react-router-dom';
import styles from './NotFound.module.scss';

interface Props {
  title: string;
  text: string;
}

export const NotFound = ({ title, text }: Props) => (
  <div className={styles.box}>
    <h1>{title}</h1>
    <p className="muted">{text}</p>
    <Link className="btn" to="/">
      Back to forms
    </Link>
  </div>
);
