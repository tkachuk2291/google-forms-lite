import { Link } from 'react-router-dom';
import type { FormSummary } from '../../types/form';
import styles from './FormCard.module.scss';

interface Props {
  form: FormSummary;
}

export const FormCard = ({ form }: Props) => (
  <article className={styles.row}>
    <div className={styles.text}>
      <h2 className={styles.title}>{form.title}</h2>
      {form.description && <p className={styles.description}>{form.description}</p>}
    </div>
    <div className={styles.actions}>
      <Link className="btn btn--small btn--primary" to={`/forms/${form.id}/fill`}>
        View form
      </Link>
      <Link className="btn btn--small" to={`/forms/${form.id}/responses`}>
        View responses
      </Link>
    </div>
  </article>
);
