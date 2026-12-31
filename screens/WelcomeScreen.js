// Uygulama karşılama ekranı
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import AppButton from '../components/AppButton';

export default function WelcomeScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <View style={styles.logoCircle}>
                <Ionicons name="shield-half" size={84} color={Colors.gold} />
            </View>

            <Text style={styles.title}>KAHRAMAN{'\n'}TAKIM KURUCU</Text>

            <Text style={styles.subtitle}>
                Hayalindeki 3 Kişilik Efsanevi Takımı Kur ve Savaş Alanına Hükmet!
            </Text>

            <AppButton
                title="TAKIMINI KUR"
                onPress={() => navigation.replace('MainTabs')}
                style={styles.button}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 32,
    },
    logoCircle: {
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: Colors.card,
        borderWidth: 3,
        borderColor: Colors.gold,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 32,
    },
    title: {
        color: Colors.gold,
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        letterSpacing: 1.2,
        marginBottom: 16,
    },
    subtitle: {
        color: Colors.textMuted,
        fontSize: 16,
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 40,
    },
    button: {
        width: '80%',
        paddingVertical: 16,
    },
});