import GlobalStyles from "@/constants/GlobalStyles";
import { View } from "react-native";
import { PaginationProps } from "./types";
import styles from "./styles";

export default function Pagination({ activePage, data }: PaginationProps) {
  return (
    <View style={[GlobalStyles.row, styles.dotsContainer]}>
      {data.map((_, index) => (
        <View
          key={`bullet${+index}`}
          style={[
            styles.paginationDot,
            activePage === index && styles.activePaginationDot,
          ]}
        />
      ))}
    </View>
  );
}
