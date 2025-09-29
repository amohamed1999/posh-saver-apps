import { useLazyGetUserInfoQuery } from "@/apis/services/auth";
import { RootState } from "@/redux";
import { setUserInfo } from "@/redux/authReducer";
import loginHandler from "@/utils/loginHandler";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import useBiometricLogin from "./useBiometricLogin";

export default function useAutoLogin() {
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.auth.token);
  const { isBiometricSupported, isAuthenticated, runBiometric } =
    useBiometricLogin();

  const [getUserInfo] = useLazyGetUserInfoQuery();

  useEffect(() => {
    (async () => {
      const savedToken = await AsyncStorage.getItem("token");
      const savedRefreshToken = await AsyncStorage.getItem("refreshToken");
      if (!token && savedToken && savedRefreshToken) {
        loginHandler({
          token: savedToken,
          refreshToken: savedRefreshToken,
          withoutResetCache: true,
        });
      }
    })();
  }, []);

  useEffect(() => {
    if (!token) return;

    getUserInfo()
      .unwrap()
      .then((res) => {
        dispatch(setUserInfo(res));
      });

    if (isBiometricSupported && !isAuthenticated) {
      runBiometric();
    } else {
      router.replace("/profile");
    }
  }, [token, isAuthenticated, isBiometricSupported]);
}
