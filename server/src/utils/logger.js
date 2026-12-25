const formatLine = (level, message) => `[${new Date().toISOString()}] [${level}] ${message}`;

/**
 * Lightweight leveled server logger with info, warn, and error channels.
 */
export const logger = {
  info(message, ...meta) {
    console.info(formatLine('INFO', message), ...meta);
  },
  warn(message, ...meta) {
    console.warn(formatLine('WARN', message), ...meta);
  },
  error(message, ...meta) {
    console.error(formatLine('ERROR', message), ...meta);
  },
};
