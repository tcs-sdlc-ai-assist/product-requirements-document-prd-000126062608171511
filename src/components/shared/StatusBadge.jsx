import PropTypes from 'prop-types';

const statusMap = {
  success: 'bg-success-light text-success-foreground',
  warning: 'bg-warning-light text-warning-foreground',
  error: 'bg-error-light text-error-foreground',
  info: 'bg-info-light text-info-foreground',
  neutral: 'bg-neutral-200 text-neutral-700 dark:bg-neutral-300 dark:text-neutral-700',
};

const sizeMap = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-0.5 text-sm',
  lg: 'px-3 py-1 text-sm',
};

export function StatusBadge({ status = 'neutral', children, size = 'md' }) {
  return (
    <span
      role="status"
      className={`inline-flex items-center font-medium rounded-full ${statusMap[status] || statusMap.neutral} ${sizeMap[size] || sizeMap.md}`}
    >
      {children}
    </span>
  );
}

StatusBadge.propTypes = {
  status: PropTypes.oneOf(['success', 'warning', 'error', 'info', 'neutral']),
  children: PropTypes.node.isRequired,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
};
