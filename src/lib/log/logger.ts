import { after } from 'next/server';
import { SeverityNumber } from '@opentelemetry/api-logs';
import { BatchLogRecordProcessor, LoggerProvider } from '@opentelemetry/sdk-logs';
import { resourceFromAttributes } from '@opentelemetry/resources';
import { OTLPLogExporter } from '@opentelemetry/exporter-logs-otlp-http';

const SEVERITY = {
  info: SeverityNumber.INFO,
  warn: SeverityNumber.WARN,
  error: SeverityNumber.ERROR,
};

// 주소가 없으면 콘솔에만 남김
const provider = process.env.OTEL_EXPORTER_OTLP_ENDPOINT
  ? new LoggerProvider({
      resource: resourceFromAttributes({ 'service.name': 'pinfolio-community' }),
      processors: [new BatchLogRecordProcessor({ exporter: new OTLPLogExporter({ timeoutMillis: 3_000 }) })],
    })
  : null;

export const flushLogs = async () => provider?.forceFlush();

// 기록만 진행. instrumentation에서 쓰고, 직접 flushLogs()를 호출해야함
export function writeLog(
  level: keyof typeof SEVERITY,
  event: string,
  attributes: Record<string, string | number | boolean | undefined> = {},
  error?: unknown
) {
  console[level](event, attributes, ...(error ? [error] : []));

  const exception =
    error instanceof Error
      ? {
          'exception.type': error.name,
          'exception.message': error.message,
          'exception.stacktrace': error.stack,
        }
      : {};

  provider?.getLogger('app')?.emit({
    severityNumber: SEVERITY[level],
    severityText: level,
    body: event,
    attributes: { ...attributes, ...exception },
  });
}

// 서버 코드에서 쓰는 기본 함수. Vercel이 함수를 멈추기 전에, 응답을 보낸 뒤 바로 전송
export function log(...args: Parameters<typeof writeLog>) {
  writeLog(...args);
  after(flushLogs);
}
