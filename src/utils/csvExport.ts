/**
 * Helper to download structured tabular data as CSV with UTF-8 BOM for Excel/Sheets compatibility
 */
export function exportToCSV<T extends Record<string, any>>(
  rows: T[],
  headers: { key: keyof T; label: string }[],
  filename: string
): void {
  if (!rows || rows.length === 0) return;

  const escapeCSVValue = (val: any): string => {
    if (val === null || val === undefined) return '""';
    let str = typeof val === 'object' ? JSON.stringify(val) : String(val);
    str = str.replace(/"/g, '""'); // Escape double quotes
    return `"${str}"`;
  };

  const headerLine = headers.map(h => escapeCSVValue(h.label)).join(',');
  const rowLines = rows.map(row => {
    return headers.map(h => escapeCSVValue(row[h.key])).join(',');
  });

  const csvContent = '\uFEFF' + [headerLine, ...rowLines].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}-${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
