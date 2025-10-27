export interface StatusProps {
  state: "pending" | "success" | "danger";
  text?: string;
  size?: "small" | "large";
}
