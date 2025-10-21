import { TouchableOpacity, View } from "react-native";
import { Link, router } from "expo-router";
import Icon from "@/components/atoms/Icon";
import Colors from "@/constants/Colors";
import { useSelector } from "react-redux";
import { RootState } from "@/redux";
import { useGetCustomersQuery } from "@/apis/services/customers";
import useIsLoggedIn from "@/hooks/useIsLoggedIn";
import ProfileTab from "./ProfileTab";
import styles from "./styles";

export default function CustomHeader() {
  const { isLoggedIn } = useIsLoggedIn();
  const userInfo = useSelector((state: RootState) => state.auth.userData);

  const { data: customerData } = useGetCustomersQuery(
    { page_size: 1 },
    { skip: !isLoggedIn }
  );

  const name = `${userInfo?.first_name[0] ?? ""}${userInfo?.last_name[0] ?? ""}`;
  const handleGoBack = () => router.back();

  return (
    <View style={styles.customHeaderContainer}>
      {!isLoggedIn ? (
        <TouchableOpacity onPress={handleGoBack} style={styles.ArrowIcon}>
          <Icon name="arrow-left" size={24} color={Colors.Dark} />
        </TouchableOpacity>
      ) : (
        <Link href="/profile/profile-details">
          <ProfileTab
            name={name}
            membershipName={
              customerData?.results?.[0]?.cards[0]?.membership?.name ?? ""
            }
          />
        </Link>
      )}

     
      {!isLoggedIn ? (
        <Link href="/auth/login" style={styles.notificationBtn} asChild>
          <TouchableOpacity>
            <Icon name="profile" size={24} />
          </TouchableOpacity>
        </Link>
      ) : (

       <View style={styles.icons}>
        <Link
          href="/profile/notifications"
          style={styles.notificationBtn}
          asChild
        >
          <TouchableOpacity
          style={styles.bellIcon}
          >
            <Icon name="bell" size={24} />
          </TouchableOpacity>
        </Link>

         <Link
          href="/profile/notifications"
          style={styles.notificationBtn}
          asChild
        >
          <TouchableOpacity
          style={styles.bellIcon}
          >
            <Icon name="bell" size={24} />
          </TouchableOpacity>
        </Link>

       </View>
      )}
    </View>
  );
}
