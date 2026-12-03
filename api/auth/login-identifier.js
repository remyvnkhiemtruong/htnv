/** Resolve the school's issued class-based identifiers; other email addresses stay unchanged. */
export function normalizeLoginIdentifier(value) {
  const identifier = String(value || '').trim().toLowerCase().slice(0, 240);
  const student = /^(11a2|12a5|12a9)\.(\d{1,2})(?:@htnv\.(?:io|oi)\.vn)?$/.exec(identifier);
  if (!student || Number(student[2]) < 1) return identifier;
  return `${student[1]}.${student[2].padStart(2, '0')}@htnv.io.vn`;
}
