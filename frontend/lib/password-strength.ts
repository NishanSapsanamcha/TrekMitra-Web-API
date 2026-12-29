export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 64;

export const passwordRules = [
  { label: "At least 8 characters", test: (value: string) => value.length >= PASSWORD_MIN_LENGTH },
  { label: "A lowercase letter", test: (value: string) => /[a-z]/.test(value) },
  { label: "An uppercase letter", test: (value: string) => /[A-Z]/.test(value) },
  { label: "A number", test: (value: string) => /\d/.test(value) },
  { label: "A symbol", test: (value: string) => /[^A-Za-z0-9]/.test(value) },
];

export function getPasswordStrength(password: string) {
  const rules = passwordRules.map((rule) => ({ label: rule.label, passed: rule.test(password) }));
  const score = rules.filter((rule) => rule.passed).length;
  const label = score === rules.length ? "Strong" : score >= 3 ? "Medium" : "Weak";

  return { rules, score, label };
}
