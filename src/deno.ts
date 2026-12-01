/**
 * The Deno entry point and first-class Deno support are deprecated in 2.x.
 * Removal is targeted for October 2027 in the next major release.
 * @module
 */

export { createLogger, createLoggerForEnvironment } from './core/factory.ts';

// Re-export core functionality optimized for Deno
export {
  ConsoleTransport,
  createTransports,
  registerTransport,
  type Transport,
  type TransportBuilder,
  type TransportContext,
  type TransportFactory,
} from './core/transport.ts';
export { type ILogger, type LoggerConfig, LogLevel, type TransportConfig } from './core/types.ts';
export { BrowserLogger, ConsoleGroupLogger, PerformanceLogger } from './runtime/browser.ts';
export * from './utils/config.ts';
export * from './utils/config-file.ts';
export * from './utils/formatting.ts';
// Deno-specific utilities
export * from './utils/runtime.ts';
export * from './utils/serialization.ts';
