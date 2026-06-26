import PropTypes from 'prop-types';
import { Button } from './Button';

export function EmptyState({ icon, title, message, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      {icon && (
        <div className="mb-4 text-foreground-muted">{icon}</div>
      )}

      {title && (
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      )}

      {message && (
        <p className="text-sm text-foreground-muted max-w-md mb-6">{message}</p>
      )}

      {actionLabel && onAction && (
        <Button variant="primary" size="md" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

EmptyState.propTypes = {
  icon: PropTypes.node,
  title: PropTypes.string,
  message: PropTypes.string,
  actionLabel: PropTypes.string,
  onAction: PropTypes.func,
};
