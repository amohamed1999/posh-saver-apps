export interface StatusProps {
  state: "pending" | "approved" | "rejected";
  text?: string;
  size?: "small" | "large";
}
