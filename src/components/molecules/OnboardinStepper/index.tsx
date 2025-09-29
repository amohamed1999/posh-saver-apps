import { View, Pressable } from "react-native";
import styles from "./styles";

export default function OnboardinStepper({
  step,
  totalSteps,
  setStep,
}: {
  step: number;
  totalSteps: number;
  setStep: (step: number) => void;
}) {
  return (
    <View style={styles.StepInnercontainer}>
      {Array.from({ length: totalSteps }).map((_, index) => (
        <Pressable
          key={index}
          style={[
            styles.step,
            index === step ? styles.activeStep : styles.inactiveStep,
          ]}
          onPress={() => setStep(index)}
        />
      ))}
    </View>
  );
}
