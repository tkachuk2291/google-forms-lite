import { Link, useParams } from 'react-router-dom';
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage';
import { Loader } from '../../components/Loader/Loader';
import { NotFound } from '../../components/NotFound/NotFound';
import { QuestionField } from '../../components/QuestionField/QuestionField';
import { useFormFiller } from '../../hooks/useFormFiller';
import styles from './FormFillerPage.module.scss';

export const FormFillerPage = () => {
  const { id = '' } = useParams();
  const filler = useFormFiller(id);
  const { form } = filler;

  if (filler.isLoading) {
    return <Loader />;
  }

  if (filler.loadError) {
    return <ErrorMessage error={filler.loadError} />;
  }

  if (!form) {
    return <NotFound title="Form not found" text="This form does not exist or was removed." />;
  }

  if (filler.isSubmitted) {
    return (
      <div className={styles.success}>
        <span className={styles.check}>✓</span>
        <h1>Form submitted successfully!</h1>
        <p className="muted">Your answers to “{form.title}” have been saved.</p>
        <div className={styles.successActions}>
          <button type="button" className="btn btn--primary" onClick={filler.fillAgain}>
            Submit another response
          </button>
          <Link className="btn" to="/">
            Back to forms
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={filler.submit} noValidate>
      <div className={styles.header}>
        <h1 className={styles.title}>
          <span className={styles.marker}>{form.title}</span>
        </h1>
        {form.description && <p className={styles.description}>{form.description}</p>}
        <p className={styles.hint}>
          Questions marked with <span className={styles.star}>*</span> are required
        </p>
      </div>

      <ol className={styles.questions}>
        {form.questions.map((question, index) => (
          <QuestionField
            key={question.id}
            question={question}
            number={index + 1}
            value={filler.answers[question.id] ?? []}
            error={filler.errors[question.id]}
            onChange={filler.changeAnswer}
            onToggle={filler.toggleOption}
          />
        ))}
      </ol>

      <ErrorMessage error={filler.submitError} />

      <div className={styles.actions}>
        <button type="submit" className="btn btn--primary" disabled={filler.isSubmitting}>
          {filler.isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </div>
    </form>
  );
};
