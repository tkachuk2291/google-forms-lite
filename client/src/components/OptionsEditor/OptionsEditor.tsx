import type { QuestionType } from '../../types/form';
import styles from './OptionsEditor.module.scss';

interface Props {
  type: QuestionType;
  options: string[];
  onAdd: () => void;
  onChange: (index: number, value: string) => void;
  onRemove: (index: number) => void;
}

export const OptionsEditor = ({ type, options, onAdd, onChange, onRemove }: Props) => (
  <div className={styles.options}>
    {options.map((option, index) => (
      <div key={index} className={styles.option}>
        <span className={`${styles.marker} ${type === 'CHECKBOX' ? styles.square : styles.circle}`} />
        <input
          className={styles.input}
          value={option}
          placeholder={`Option ${index + 1}`}
          onChange={(e) => onChange(index, e.target.value)}
        />
        <button
          type="button"
          className={styles.remove}
          onClick={() => onRemove(index)}
          disabled={options.length === 1}
          aria-label="Remove option"
        >
          ×
        </button>
      </div>
    ))}
    <button type="button" className={styles.add} onClick={onAdd}>
      + Add option
    </button>
  </div>
);
