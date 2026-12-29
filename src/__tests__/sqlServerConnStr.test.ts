import { describe, expect, it } from 'vitest';
import { SqlServerAdapter } from '../db/sqlserver-adapter.js';

/** Run the adapter's beforeConnect hook over the string mssql would hand it. */
function connStr(multipleActiveResultSets?: boolean): string {
  const adapter = new SqlServerAdapter({
    server: 'localhost',
    database: 'db',
    trustedConnection: true,
    multipleActiveResultSets,
  });
  const cfg = { conn_str: 'Driver=SQL Server Native Client 11.0;Server=localhost,1433' };
  (adapter as any).config.beforeConnect(cfg);
  return cfg.conn_str;
}

describe('SqlServerAdapter Windows-auth connection string', () => {
  it('enables MARS with Yes, because ODBC Driver 18.7 rejects True', () => {
    expect(connStr()).toBe(
      'Driver={ODBC Driver 18 for SQL Server};Server=localhost,1433;MultipleActiveResultSets=Yes'
    );
  });

  it('omits the MARS attribute when it is turned off', () => {
    expect(connStr(false)).not.toContain('MultipleActiveResultSets');
  });
});
