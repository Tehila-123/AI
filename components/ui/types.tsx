import type { NativeStackNavigationProp , NativeStackScreenProps } from "@react-navigation/native-stack";
export type RootStackParamList = {
    Home:undefined,
    Chat:undefined,
    Subscription: undefined,
};
// export type HomeNavigationProp = NativeStackScreenProps<RootStackParamList,'Home'>;
export type NavigationType = NativeStackNavigationProp<RootStackParamList>;
export type SubscriptionProps = NativeStackScreenProps<RootStackParamList,'Subscription'>
