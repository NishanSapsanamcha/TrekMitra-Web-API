import { getPasswordStrength } from "@/lib/password-strength";

const barColors = { Weak: "bg-red-400", Medium: "bg-sun", Strong: "bg-primary" };

export default function PasswordStrength({ password }: { password: string }) {
  if (!password) return null;

  const { rules, score, label } = getPasswordStrength(password);

  return (
    <div className="mt-2 text-xs">
      <div className="flex gap-1" aria-hidden="true">
        {rules.map((rule, index) => (
          <span
            key={rule.label}
            className={`h-1.5 flex-1 rounded-full ${
              index < score ? barColors[label as keyof typeof barColors] : "bg-outline"
            }`}
          />
        ))}
      </div>
      <p className="mt-1 font-medium">Password strength: {label}</p>
      <ul className="mt-1 grid gap-x-3 sm:grid-cols-2">
        {rules.map((rule) => (
          <li key={rule.label} className={rule.passed ? "text-primary" : "text-muted"}>
            {rule.passed ? "✓" : "○"} {rule.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
