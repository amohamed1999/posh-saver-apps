import { useEffect } from "react";
import NetInfo from "@react-native-community/netinfo";
import { useDispatch } from "react-redux";
import { isNetworkConnect } from "@/redux/appReducer";

const useNetworkStatus = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      dispatch(isNetworkConnect(!!state.isConnected));
    });

    return () => unsubscribe();
  }, []);
};

export default useNetworkStatus;
