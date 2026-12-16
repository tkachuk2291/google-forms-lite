import type { FormQuestion } from '../../types/form';
import styles from './QuestionField.module.scss';

interface Props {
  question: FormQuestion;
  number: number;
  value: string[];
  error?: string;
  onChange: (questionId: string, value: string) => void;
  onToggle: (questionId: string, option: string) => void;
}

export const QuestionField = ({ question, number, value, error, onChange, onToggle }: Props) => (
  <li className={styles.item}>
    <span className={styles.number}>{number}</span>

    <fieldset className={`${styles.card} ${error ? styles.invalid : ''}`}>
      <legend className={styles.title}>
        {question.title}
        {question.required && <span className={styles.star}> *</span>}
      </legend>

      {question.type === 'TEXT' && (
        <input
          className="input"
          placeholder="Your answer"
          value={value[0] ?? ''}
          onChange={(e) => onChange(question.id, e.target.value)}
        />
      )}

      {question.type === 'DATE' && (
        <input
          type="date"
          className={`input ${styles.date}`}
          value={value[0] ?? ''}
          onChange={(e) => onChange(question.id, e.target.value)}
        />
      )}

      {question.type === 'MULTIPLE_CHOICE' &&
        question.options.map((option) => (
          <label key={option} className={styles.option}>
            <input
              type="radio"
              name={question.id}
              checked={value[0] === option}
              onChange={() => onChange(question.id, option)}
            />
            {option}
          </label>
        ))}

      {question.type === 'CHECKBOX' &&
        question.options.map((option) => (
          <label key={option} className={styles.option}>
            <input
              type="checkbox"
              checked={value.includes(option)}
              onChange={() => onToggle(question.id, option)}
            />
            {option}
          </label>
        ))}

      {error && <p className="error-text">{error}</p>}
    </fieldset>
  </li>
);
