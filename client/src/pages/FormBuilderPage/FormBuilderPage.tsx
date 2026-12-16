import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage';
import { QuestionEditor } from '../../components/QuestionEditor/QuestionEditor';
import { useFormBuilder } from '../../hooks/useFormBuilder';
import { QUESTION_TYPE_LABELS, QUESTION_TYPES } from '../../utils/questionTypes';
import styles from './FormBuilderPage.module.scss';

export const FormBuilderPage = () => {
  const builder = useFormBuilder();
  const { draft, errors } = builder;

  return (
    <form onSubmit={builder.save} noValidate>
      <div className={styles.header}>
        <input
          className={styles.title}
          value={draft.title}
          placeholder="Untitled form"
          onChange={(e) => builder.changeTitle(e.target.value)}
        />
        {errors.title && <p className="error-text">{errors.title}</p>}
        <textarea
          className={styles.description}
          value={draft.description}
          placeholder="Add a description (optional)"
          rows={2}
          onChange={(e) => builder.changeDescription(e.target.value)}
        />
      </div>

      {draft.questions.length > 0 && (
        <ol className={styles.questions}>
          {draft.questions.map((question, index) => (
            <QuestionEditor
              key={question.id}
              question={question}
              number={index + 1}
              isFirst={index === 0}
              isLast={index === draft.questions.length - 1}
              error={errors[question.id]}
            />
          ))}
        </ol>
      )}

      <div className={styles.add}>
        <span className={styles.addLabel}>Add a question</span>
        <div className={styles.addButtons}>
          {QUESTION_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              className="btn btn--small"
              onClick={() => builder.addQuestion(type)}
            >
              + {QUESTION_TYPE_LABELS[type]}
            </button>
          ))}
        </div>
        {errors.questions && <p className="error-text">{errors.questions}</p>}
      </div>

      <ErrorMessage error={builder.saveError} />

      <div className={styles.actions}>
        <button type="button" className="btn" onClick={builder.cancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn--primary" disabled={builder.isSaving}>
          {builder.isSaving ? 'Saving...' : 'Save form'}
        </button>
      </div>
    </form>
  );
};
