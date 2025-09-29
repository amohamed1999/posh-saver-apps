import { RootState } from "@/redux";
import { useSelector } from "react-redux";

export default function useIsLoggedIn() {
  const token = useSelector((state: RootState) => state.auth.token);

  const isLoggedIn = Boolean(token);

  return { isLoggedIn };
}
