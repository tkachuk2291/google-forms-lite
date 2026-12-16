import { Link, useParams } from 'react-router-dom';
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage';
import { Loader } from '../../components/Loader/Loader';
import { NotFound } from '../../components/NotFound/NotFound';
import { ResponseCard } from '../../components/ResponseCard/ResponseCard';
import { useFormResponses } from '../../hooks/useFormResponses';
import styles from './FormResponsesPage.module.scss';

export const FormResponsesPage = () => {
  const { id = '' } = useParams();
  const { form, responses, isLoading, error } = useFormResponses(id);

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorMessage error={error} />;
  }

  if (!form) {
    return <NotFound title="Form not found" text="This form does not exist or was removed." />;
  }

  return (
    <>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>
            <span className={styles.marker}>{form.title}</span>
          </h1>
          <p className={styles.count}>
            {responses.length} {responses.length === 1 ? 'response' : 'responses'}
          </p>
        </div>
        <Link className="btn" to={`/forms/${form.id}/fill`}>
          Fill this form
        </Link>
      </div>

      {responses.length === 0 && (
        <div className={styles.empty}>
          <h2>No responses yet</h2>
          <p className="muted">Answers will show up here after someone submits the form.</p>
        </div>
      )}

      <div className={styles.list}>
        {responses.map((response) => (
          <ResponseCard key={response.id} response={response} />
        ))}
      </div>
    </>
  );
};
