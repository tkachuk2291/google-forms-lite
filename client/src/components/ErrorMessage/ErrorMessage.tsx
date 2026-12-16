import { getErrorMessage } from '../../utils/errors';
import styles from './ErrorMessage.module.scss';

interface Props {
  error: unknown;
}

export const ErrorMessage = ({ error }: Props) => {
  const message = getErrorMessage(error);

  if (!message) {
    return null;
  }

  return (
    <div className={styles.error} role="alert">
      {message}
    </div>
  );
};
