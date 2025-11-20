import { MaterialIcons as Icon } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


const FeatureItem = ({ text }: { text: string }) => (
    <View style={subscriptionStyles.featureRow}>
        <Icon name="check-circle" size={18} color="#000" />
        <Text style={subscriptionStyles.featureText}>{text}</Text>
    </View>
);

interface PlanCardProps {
    title: string;
    price: string;
    description: string;
    backgroundColor: string;
    selected: boolean;
    onPress: () => void;
}

const PlanCard = ({ title, price, description, backgroundColor, selected, onPress }: PlanCardProps) => (
    <TouchableOpacity
        style={[
            subscriptionStyles.planCard,
            { backgroundColor },
            selected && subscriptionStyles.planCardSelected
        ]}
        onPress={onPress}
        activeOpacity={0.8}
    >
        {/* The planHeader View MUST be closed properly */}
        <View style={subscriptionStyles.planHeader}>
            <View style={[subscriptionStyles.planIcon, { backgroundColor: selected ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.4)' }]}>
                <Icon name="gradient" size={24} color={selected ? '#000' : '#fff'} />
            </View>
            <View style={subscriptionStyles.planTitleGroup}>
                <Text style={subscriptionStyles.planTitle}>{title}</Text>
                <Text style={subscriptionStyles.planPrice}>{price}</Text>
            </View>
            <View style={subscriptionStyles.badgeContainer}>
                <Text style={subscriptionStyles.badgeText}>Free ads</Text>
            </View>
        </View>
        {/* This feature group is now correctly placed outside the planHeader View */}
        <View style={subscriptionStyles.featureGroup}>
            <FeatureItem text="Chat unlimited times" />
            <FeatureItem text="Notify automatic" />
        </View>
    </TouchableOpacity>
);

export default function SubscriptionScreen() {
    const router = useRouter();
    const params = useLocalSearchParams<{ styleMode?: string | string[] }>();
    const styleMode = Array.isArray(params.styleMode) ? params.styleMode[0] : params.styleMode;
    const isActive = styleMode === 'active';
    const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('monthly');
    return (
        <View style={[subscriptionStyles.fullContainer, isActive && subscriptionStyles.fullContainerActive]}>
            {/* The router.back() call is correctly used here for the back button */}
            <TouchableOpacity onPress={() => router.back()} style={subscriptionStyles.backButton}>
                <Icon name="chevron-left" size={30} color="#000" />
            </TouchableOpacity>
            <ScrollView contentContainerStyle={subscriptionStyles.scrollContent}>
                <View style={subscriptionStyles.swirlContainer}>
                    <Text style={subscriptionStyles.swirlText}>unlimited features with cooper+</Text>
                </View>

                <View style={subscriptionStyles.proIconContainer}>
                    <Icon name="brightness-3" size={36} color="#000" />
                    <Text style={subscriptionStyles.proBadge}>Pro</Text>
                </View>

                <Text style={subscriptionStyles.mainTitle}>Cooper+ plans</Text>
                <Text style={subscriptionStyles.subTitle}>Try unlimited features with cooper+</Text>

                <PlanCard
                    title="Monthly Plan"
                    price="$8.99/month"
                    description="Chat unlimited"
                    backgroundColor="#e8ddff"
                    selected={selectedPlan === 'monthly'}
                    onPress={() => setSelectedPlan('monthly')}
                />
                <PlanCard
                    title="Yearly Plan"
                    price="$59.99/year"
                    description="Notify automatic"
                    backgroundColor="#fff1c9"
                    selected={selectedPlan === 'yearly'}
                    onPress={() => setSelectedPlan('yearly')}
                />
            </ScrollView>
            <View style={subscriptionStyles.bottomBar}>
                <TouchableOpacity style={subscriptionStyles.subscribeButton}>
                    <Text style={subscriptionStyles.subscribeButtonText}>Subscription</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const subscriptionStyles = StyleSheet.create({
    fullContainer: {
        flex: 1,
        backgroundColor: '#faf9ff',

    },
    fullContainerActive: {
        backgroundColor: '#c7f0ff',
    },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 10,
        padding: 5,
        zIndex: 10,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 100,
        paddingBottom: 100,
        alignItems: 'center',
    },
    swirlContainer: {
        position: 'absolute',
        top: -40,
        left: -40,
        transform: [{ rotate: '-15deg' }],
        opacity: 0.1,
    },
    swirlText: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#000',
    },
    proIconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        position: 'relative',
    },
    proBadge: {
        position: 'absolute',
        bottom: -5,
        backgroundColor: '#fff',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
        fontSize: 12,
        fontWeight: '600',
        color: '#000',
        borderColor: '#000',
        borderWidth: 1,
    },
    mainTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 5,
        textAlign: 'center',
    },
    subTitle: {
        fontSize: 16,
        color: '#777',
        marginBottom: 40,
        textAlign: 'center',
    },
    planCard: {
        width: '100%',
        padding: 20,
        borderRadius: 20,
        marginBottom: 20,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        borderWidth: 3,
        borderColor: 'transparent',
    },
    planCardSelected: {
        borderColor: '#000',
    },
    planHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    planIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    planTitleGroup: {
        flex: 1,
    },
    planTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
    },
    planPrice: {
        fontSize: 16,
        color: '#555',
    },
    badgeContainer: {
        backgroundColor: 'rgba(255,255,255,0.6)',
        borderRadius: 15,
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
    badgeText: {
        fontSize: 12,
        color: '#000',
        fontWeight: '600',
    },
    featureGroup: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 5,
    },
    featureRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    featureText: {
        fontSize: 14,
        color: '#000',
        marginLeft: 5,
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 20,
        backgroundColor: '#faf9ff',
    },
    subscribeButton: {
        backgroundColor: '#000',
        padding: 15,
        borderRadius: 15,
        alignItems: 'center',
    },
    subscribeButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
