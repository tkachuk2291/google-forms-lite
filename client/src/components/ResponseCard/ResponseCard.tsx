import type { ResponseView } from '../../utils/mappers';
import styles from './ResponseCard.module.scss';

interface Props {
  response: ResponseView;
}

export const ResponseCard = ({ response }: Props) => (
  <article className={styles.card}>
    <header className={styles.header}>
      <h2 className={styles.heading}>Response {response.number}</h2>
      <span className="muted">{response.submittedAt}</span>
    </header>
    <dl className={styles.list}>
      {response.items.map((item, index) => (
        <div key={item.questionId} className={styles.item}>
          <dt className={styles.question}>
            <span className={styles.index}>{index + 1}.</span> {item.question}
          </dt>
          <dd className={styles.answer}>{item.answer}</dd>
        </div>
      ))}
    </dl>
  </article>
);
