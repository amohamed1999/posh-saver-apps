/* eslint-disable consistent-return */
import { useState, useEffect } from "react";
import * as LocalAuthentication from "expo-local-authentication";
import HandleErrors from "@/utils/handleErrors";

const useBiometricLogin = () => {
  const [isBiometricSupported, setIsBiometricSupported] =
    useState<boolean>(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    const checkDeviceForBiometrics = async () => {
      const support = await LocalAuthentication.hasHardwareAsync(); // check if Biometric in device
      const biometricRecords = await LocalAuthentication.isEnrolledAsync(); // check if Biometric setup in device
      setIsBiometricSupported(support && biometricRecords);
    };
    checkDeviceForBiometrics();
  }, []);

  const runBiometric = async () => {
    try {
      const biometricRecords = await LocalAuthentication.isEnrolledAsync(); // check if Biometric setup in device
      if (!biometricRecords) {
        return;
      }

      const data = await LocalAuthentication.authenticateAsync({
        // call Biometric
        promptMessage: "Login With Biometrics",
      });

      if (data?.success) {
        setIsAuthenticated(true);
        return true;
      }

      setIsAuthenticated(false);
      return false;
    } catch (error) {
      console.log(error);
      HandleErrors(error);
    }
  };

  return {
    isBiometricSupported,
    isAuthenticated,
    runBiometric,
  };
};

export default useBiometricLogin;
