import { Link } from 'react-router-dom';
import { useGetFormsQuery } from '../../api/api';
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage';
import { FormCard } from '../../components/FormCard/FormCard';
import { Loader } from '../../components/Loader/Loader';
import styles from './HomePage.module.scss';

export const HomePage = () => {
  const { data: forms = [], isLoading, error } = useGetFormsQuery();

  return (
    <>
      <section className={styles.intro}>
        <div>
          <h1 className={styles.title}>
            <span className={styles.marker}>Your forms</span>
          </h1>
          <p className={styles.subtitle}>Create a form, fill it in and read every answer in one place.</p>
        </div>
        <Link className="btn btn--primary" to="/forms/new">
          + Create new form
        </Link>
      </section>

      {isLoading && <Loader />}
      <ErrorMessage error={error} />

      {!isLoading && !error && forms.length === 0 && (
        <div className={styles.empty}>
          <h2>No forms yet</h2>
          <p className="muted">Your forms will appear here once you create the first one.</p>
        </div>
      )}

      {forms.length > 0 && (
        <ul className={styles.list}>
          {forms.map((form) => (
            <li key={form.id}>
              <FormCard form={form} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
};
