import { useQuestionEditor } from '../../hooks/useQuestionEditor';
import type { DraftQuestion } from '../../types/form';
import { isChoiceType, QUESTION_TYPE_LABELS, QUESTION_TYPES } from '../../utils/questionTypes';
import { OptionsEditor } from '../OptionsEditor/OptionsEditor';
import styles from './QuestionEditor.module.scss';

interface Props {
  question: DraftQuestion;
  number: number;
  isFirst: boolean;
  isLast: boolean;
  error?: string;
}

export const QuestionEditor = ({ question, number, isFirst, isLast, error }: Props) => {
  const editor = useQuestionEditor(question.id);

  return (
    <li className={styles.item}>
      <span className={styles.number}>{number}</span>

      <div className={`${styles.card} ${error ? styles.invalid : ''}`}>
        <div className={styles.top}>
          <input
            className={styles.title}
            value={question.title}
            placeholder="Question"
            onChange={(e) => editor.changeTitle(e.target.value)}
          />
          <select
            className={styles.select}
            value={question.type}
            onChange={(e) => editor.changeType(e.target.value)}
          >
            {QUESTION_TYPES.map((type) => (
              <option key={type} value={type}>
                {QUESTION_TYPE_LABELS[type]}
              </option>
            ))}
          </select>
        </div>

        {isChoiceType(question.type) && (
          <OptionsEditor
            type={question.type}
            options={question.options}
            onAdd={editor.addOption}
            onChange={editor.changeOption}
            onRemove={editor.removeOption}
          />
        )}

        {error && <p className="error-text">{error}</p>}

        <div className={styles.footer}>
          <div className={styles.move}>
            <button
              type="button"
              className={styles.iconButton}
              onClick={editor.moveUp}
              disabled={isFirst}
              aria-label="Move up"
            >
              ↑
            </button>
            <button
              type="button"
              className={styles.iconButton}
              onClick={editor.moveDown}
              disabled={isLast}
              aria-label="Move down"
            >
              ↓
            </button>
          </div>
          <label className={styles.required}>
            <input type="checkbox" checked={question.required} onChange={editor.toggleRequired} />
            Required
          </label>
          <button type="button" className={styles.delete} onClick={editor.remove}>
            Delete
          </button>
        </div>
      </div>
    </li>
  );
};
