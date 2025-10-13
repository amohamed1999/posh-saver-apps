import ScreenWrapper from "@/components/templates/ScreenWrapper";
import { ScrollView, TouchableOpacity, View } from "react-native";
import { useGetCustomersQuery } from "@/apis/services/customers";
import Colors from "@/constants/Colors";
import Icon from "@/components/atoms/Icon";
import Text from "@/components/atoms/Text";
import { Link, Href } from "expo-router";
import logoutHandler from "@/utils/logoutHandler";
import { LinearGradient } from "expo-linear-gradient";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";

import styles from "./styles";

export default function ProfileDetails() {
  const { data: userData } = useGetCustomersQuery({ page_size: 1 });
  const ListItems = [
    {
      icon: "profile",
      title: "Account Details",
      href: "/profile/profile-details",
    },
    { icon: "flash", title: "Membership", href: "/membership-types" },
    { icon: "message-question", title: "FAQs", href: "/faqs" },
    { icon: "key", title: "How To Join", href: "/how-to-join" },
    { icon: "ticket", title: "How To Book", href: "/how-to-book" },
    {
      icon: "lock",
      title: "Privacy Policy",
      href: "/privacy-policy",
    },
    {
      icon: "document",
      title: "Terms & Conditions",
      href: "/terms-and-conditions",
    },
    { icon: "logout-filled", title: "Logout", href: "/auth/login" },
  ];
  const membershipName = userData?.results[0]?.cards[0]?.membership?.name;
  const membershipColors: string[] =
    membershipName && Colors.EnumMembershipColors[membershipName]
      ? Colors.EnumMembershipColors[membershipName]
      : Colors.EnumMembershipColors.GOLD;
  return (
    <ScreenWrapper>
      {/* <PageTitleHeader showSecondaryHeader /> */}
      <View style={styles.cardContainer}>
        <View style={styles.profileTabContainer}>
          <View style={styles.circleContainer}>
            <View style={styles.innerCircle}>
              <Text fontWeight="700" fontSize={24} color="Dark">
                {userData?.results[0]?.first_name[0]}
                {userData?.results[0]?.last_name[0]}
              </Text>
            </View>
          </View>
          <View style={styles.membershipNameContainer}>
            <Text
              fontSize={20}
              fontFamily="BigShouldersDisplay_700Bold"
              lineHeight={30}
              color="Dark100"
            >
              {userData?.results[0]?.first_name}{" "}
              {userData?.results[0]?.last_name}
            </Text>
            <LinearGradient
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              colors={membershipColors}
              style={styles.membershipNameChip}
            >
              <Text fontSize={12} fontWeight={400} lineHeight={18}>
                {userData?.results[0]?.cards[0]?.membership?.name}
              </Text>
            </LinearGradient>
          </View>
        </View>
        <Link href={"/profile/profile-details" as Href<string>} asChild>
          <TouchableOpacity style={styles.circleeditContainer}>
            <Icon name="edit-outline" size={20} color={Colors.BrandBlue} />
          </TouchableOpacity>
        </Link>
      </View>
      <ScrollView>
        {ListItems.map((item, index) => (
          <View key={index} style={styles.fullWidthContainer}>
            <Link href={item?.href as Href<string>} asChild>
              <TouchableOpacity
                activeOpacity={0.7}
                style={
                  item?.title === "Logout"
                    ? styles.btnContainer
                    : styles.listitem
                }
                onPress={() => item?.title === "Logout" && logoutHandler()}
              >
                <View
                  style={
                    item?.title === "Logout" ? styles.btn : styles.leftSideitem
                  }
                >
                  <Icon
                    name={item.icon}
                    size={24}
                    color={
                      item?.title === "Logout"
                        ? Colors.Danger800
                        : Colors.Dark300
                    }
                  />
                  <Text
                    fontSize={14}
                    lineHeight={21}
                    fontFamily="Poppins600"
                    color={item?.title === "Logout" ? "Danger800" : "Dark300"}
                  >
                    {item?.title}
                  </Text>
                </View>
                {item?.title !== "Logout" && (
                  <Icon color={Colors.Dark300} name="arrow-right" size={24} />
                )}
              </TouchableOpacity>
            </Link>
          </View>
        ))}
      </ScrollView>
    </ScreenWrapper>
  );
}
