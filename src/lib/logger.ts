type LogLevel = 'info' | 'warn' | 'error';

type LogMetadata = {
  status?: number;
  ipHash?: string;
  projectType?: string;
  providerErrorCode?: string;
  requestId?: string;
};

export function logger(level: LogLevel, event: string, metadata: LogMetadata = {}) {
  const entry = {
    level,
    event,
    timestamp: new Date().toISOString(),
    ...metadata,
    ...(metadata.projectType ? { projectType: metadata.projectType.replace(/[\r\n]/g, '').slice(0, 80) } : {}),
    ...(metadata.providerErrorCode ? { providerErrorCode: metadata.providerErrorCode.replace(/[^a-zA-Z0-9._:-]/g, '').slice(0, 60) } : {}),
    ...(metadata.requestId ? { requestId: metadata.requestId.replace(/[^a-zA-Z0-9._:-]/g, '').slice(0, 100) } : {})
  };

  if (process.env.NODE_ENV !== 'test') {
    // eslint-disable-next-line no-console
    console[level](JSON.stringify(entry));
  }
}
