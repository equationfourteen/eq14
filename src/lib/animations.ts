/**
 * EQ14 Motion Tokens — unslopped single-curve discipline
 */

export const EQ14_EASE = {
  executive: [0.22, 1, 0.36, 1] as const,
  smooth: [0.22, 1, 0.36, 1] as const,
  reveal: [0.22, 1, 0.36, 1] as const,
};

export const EQ14_DURATION = {
  micro: 0.15,
  button: 0.16,
  card: 0.22,
  text: 0.45,
  section: 0.45,
  storytelling: 0.5,
};

export const EQ14_VIEWPORT = {
  once: true,
  margin: "-64px" as const,
};
