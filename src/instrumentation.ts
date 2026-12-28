import type { Instrumentation } from 'next';
import { flushLogs, writeLog } from '@/lib/log/logger';

// 처리하지 못한 서버 에러를 자동으로 남김
export const onRequestError: Instrumentation.onRequestError = async (error, request, context) => {
  writeLog('error', 'request.failed', { 'http.route': context.routePath, 'http.request.method': request.method }, error);
  await flushLogs();
};
