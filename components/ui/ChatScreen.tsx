import { Feather, MaterialIcons as Icon } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from "react";
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const chatData = [
    { type: 'user', text: 'Provide statistics on the development of the Indonesian population', time: '1 mins ago' },
    { type: 'cooper', text: "Well , here's the latest statistical data on the Indonesian population", time: 'Just now' },
];


const ChatInput = () => (
    <View style={chatStyles.inputContainer}>
        {/* FIX 1: Changed style to chatStyles.textInput */}
        <TextInput style={chatStyles.textInput}
            placeholder="Ask anything here.."
            placeholderTextColor="#777"
        />

        {/* Action bar above the text input */}
        <View style={chatStyles.actionBar}>
            <TouchableOpacity style={chatStyles.actionButton}>
                <Icon name="photo-camera" size={20} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={chatStyles.actionButton}>
                <Feather name="mic" size={20} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={chatStyles.actionButton}>
                <Feather name="paperclip" size={20} color="#fff" />
            </TouchableOpacity>
        </View>
        {/* FAB for sending /toggling actions */}
        <TouchableOpacity style={chatStyles.fab}>
            <Icon name="add" size={28} color="#fff" />
        </TouchableOpacity>
    </View>
);
export default function ChatScreen() {
    const router = useRouter();
    const params = useLocalSearchParams<{ styleMode?: string | string[] }>();
    const styleMode = Array.isArray(params.styleMode) ? params.styleMode[0] : params.styleMode;
    const isActive = styleMode === 'active';
    return (
        <View style={[chatStyles.fullContainer, isActive && chatStyles.fullContainerActive]}>
            <View style={[chatStyles.header, isActive && chatStyles.headerActive]}>
                <TouchableOpacity onPress={() => router.back()} style={chatStyles.backButton}>
                    <Icon name="chevron-left" size={30} color="#000" />
                </TouchableOpacity>
                <View style={chatStyles.logoContainer}>
                    <Image source={require('../../assets/images/logo.png')} style={chatStyles.logo} />
                    <Text style={chatStyles.logoText}>Cooper 1.7</Text>
                    <Icon name="arrow-drop-down" size={24} color="#777" />
                </View>
                <TouchableOpacity>
                    {/* FIX 2: Corrected the Icon closing syntax */}
                    <Icon name="more-horiz" size={30} color="#000" />
                </TouchableOpacity>
            </View>

            {/* FIX 5: Changed messageContainer to messagesContainer */}
            <ScrollView contentContainerStyle={chatStyles.messagesContainer}>
                <Text style={chatStyles.dateLabel}>Today</Text>


                {/* User message me */}
                <View style={[chatStyles.messageRow, chatStyles.userMessageRow]}>
                    <View style={chatStyles.userMetaContainer}>
                        <View style={chatStyles.userAvatar}>
                            <Image source={require('../../assets/images/profile_pic.png')}
                                style={chatStyles.userProfileImage}
                            />
                        </View>
                        <Text style={chatStyles.timeTextUserBottom}>{chatData[0].time}</Text>
                    </View>
                    <View style={chatStyles.messageBubbleUser}>
                        <Text style={chatStyles.messageTextUser}>{chatData[0].text}</Text>
                    </View>
                </View>

                {/* cooper message */}
                <View style={[chatStyles.messageRow, chatStyles.cooperMessageRow]}>
                    <View style={chatStyles.cooperAvatar}>
                        <Image source={require('../../assets/images/logo.png')} style={chatStyles.cooperLogo} />
                    </View>
                    {/* FIX 4.2: Changed messagesContext to messagesContent */}
                    <View style={chatStyles.messagesContent}>
                        <Text style={chatStyles.cooperName}>Cooper</Text>
                        {/* FIX 4.1: Changed bubble style to messageBubbleCooper */}
                        <View style={chatStyles.messageBubbleCooper}>
                            <Text style={chatStyles.messageTextCooper}>{chatData[1].text}</Text>
                        </View>
                    </View>
                </View>

                {/* chart Block */}
                <View style={chatStyles.chartBlock}>
                    <Text style={chatStyles.chartYear}>2022</Text>
                    <Text style={chatStyles.chartNumber}>275.5 million</Text>
                    <View style={chatStyles.chartBarsContainer}>
                        <View style={[chatStyles.chartBar, { height: 60, backgroundColor: '#fff1c9' }]}></View>
                        <View style={[chatStyles.chartBar, { height: 85, backgroundColor: '#e8ddff' }]}></View>
                        <View style={[chatStyles.chartBar, { height: 100, backgroundColor: '#fff1c9' }]}></View>
                        <View style={[chatStyles.chartBar, { height: 90, backgroundColor: '#e8ddff' }]}></View>
                    </View>
                    <Text style={chatStyles.timeTextBottom}>Just Now</Text>
                </View>
            </ScrollView>
            <ChatInput />
        </View>
    );
}

const chatStyles = StyleSheet.create({
    fullContainer: { flex: 1, backgroundColor: '#faf9ff' },
    fullContainerActive: { backgroundColor: '#c7f0ff' },
    header: {
        flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
        paddingHorizontal: 10, paddingTop: 50, paddingBottom: 10,
        backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee',
    },
    headerActive: { backgroundColor: '#9fe3ff' },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logo: {
        width: 20, height: 20, marginRight: 5,
    },
    logoText: {
        fontSize: 18, fontWeight: '600', color: '#000', marginRight: 5, // Corrected '5' to 5
    },
    backButton: {
        padding: 5,
    },
    messagesContainer: { // Correct style name
        paddingHorizontal: 15,
        paddingVertical: 10,
    },
    dateLabel: {
        alignSelf: 'center',
        marginVertical: 10,
        fontSize: 12,
        color: "#777",
    },
    messageRow: {
        flexDirection: 'row',
        marginVertical: 5,
    },
    cooperMessageRow: {
        flexDirection: 'row',
        marginVertical: 5,
    },
    userMessageRow: {
        justifyContent: 'flex-end',
        alignSelf: 'flex-end',
        maxWidth: '100%',
    },
    userMetaContainer: {
        flexDirection: 'column',
        alignItems: 'center',
        marginRight: 5,
    },
    userProfileImage: {
        width: '100%',
        height: '100%',
        borderRadius: 15,
        resizeMode: 'cover',
    },
    timeTextUserBottom: {
        fontSize: 10,
        color: "#777",
    },
    userAvatar: {
        width: 25, height: 25, borderRadius: 12.5, backgroundColor: "#ccc",
        marginLeft: 10,
    },
    cooperAvatar: {
        width: 25, height: 25, borderRadius: 12.5, backgroundColor: "#eee",
        marginRight: 5,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 5,
    },
    cooperLogo: {
        width: 15, height: 15
    },
    messageBubbleUser: {
        backgroundColor: "#e8ddff",
        borderRadius: 15,
        borderTopRightRadius: 2,
        maxWidth: '75%',
        padding: 12,
        marginBottom: 5,
    },
    messageBubbleCooper: { // Used by cooper's message
        backgroundColor: "#fff",
        borderRadius: 15,
        borderTopLeftRadius: 2,
        padding: 12,
        elevation: 1,
    },
    messageTextUser: {
        fontSize: 16,
        color: "#000",
    },
    messageTextCooper: {
        fontSize: 16,
        color: "#000",
    },
    messagesContent: { // Correct style name
        flexShrink: 1
    },
    cooperName: {
        fontSize: 12,
        color: "#777",
        marginBottom: 4,
        marginLeft: 12,
    },
    timeContainerUser: {
        alignSelf: 'flex-end',
        marginLeft: 5,
    },
    timeText: {
        fontSize: 10,
        color: "#777",
        alignSelf: 'flex-end',
        marginTop: 5,
    },
    timeTextBottom: { // Added for the chart block
        fontSize: 10,
        color: "#777",
        alignSelf: 'flex-end',
        marginTop: 10,
    },
    chartBlock: {
        alignSelf: 'flex-start', backgroundColor: "#fff", borderRadius: 15,
        borderTopLeftRadius: 2, maxWidth: '75%', padding: 15, marginTop: 20,
        elevation: 1, marginLeft: 30,
    },
    chartYear: {
        fontSize: 14, fontWeight: '600', color: "#000",
    },
    chartNumber: {
        fontSize: 20,
        fontWeight: 'bold',
        color: "#000",
        marginVertical: 5,
    },
    chartBarsContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        height: 100,
        width: 150,
    },
    chartBar: {
        width: 25,
        borderRadius: 5,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingVertical: 10,
        backgroundColor: '#fff',
        position: "relative",
    },
    textInput: { // Correct style name
        flex: 1,
        height: 50,
        borderRadius: 25,
        backgroundColor: "#f0f0f0",
        paddingHorizontal: 15,
        marginRight: 10,
        fontSize: 16,
    },
    fab: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: "#000",
        justifyContent: "center",
        alignItems: "center", // Added missing alignment
        zIndex: 10,
    },
    actionBar: {
        position: 'absolute',
        right: 15,
        bottom: 60,
        backgroundColor: "#2b2a33",
        borderRadius: 25,
        padding: 5,
        elevation: 5,
        flexDirection: 'column',
    },
    actionButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 2,
        backgroundColor: 'rgba(255,255,255,0.1)',
    }

});