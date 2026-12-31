// Kahraman listesi kart bileşeni
import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Colors } from '../constants/Colors';

function getDifficultyColor(difficulty) {
    if (difficulty === 'Kolay') return Colors.green;
    if (difficulty === 'Orta') return Colors.orange;
    return Colors.red; // Zor, Çok Zor vb.
}

export default function HeroCard({ hero, inTeam, onPress }) {
    const badgeColor = getDifficultyColor(hero.difficulty);

    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        >
            <Image source={{ uri: hero.image }} style={styles.image} />

            <View style={styles.info}>
                <Text style={styles.name}>{hero.name}</Text>
                <Text style={styles.role}>{hero.role}</Text>
                <View style={[styles.badge, { backgroundColor: badgeColor }]}>
                    <Text style={styles.badgeText}>{hero.difficulty}</Text>
                </View>
            </View>

            {inTeam && (
                <View style={styles.inTeamBadge}>
                    <Text style={styles.inTeamText}>Takımda</Text>
                </View>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.card,
        borderRadius: 14,
        padding: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    pressed: {
        opacity: 0.8,
        transform: [{ scale: 0.99 }],
    },
    image: {
        width: 68,
        height: 68,
        borderRadius: 12,
        marginRight: 14,
        backgroundColor: Colors.cardLight,
    },
    info: {
        flex: 1,
    },
    name: {
        color: Colors.text,
        fontSize: 17,
        fontWeight: 'bold',
        marginBottom: 2,
    },
    role: {
        color: Colors.textMuted,
        fontSize: 14,
        marginBottom: 6,
    },
    badge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 8,
    },
    badgeText: {
        color: Colors.text,
        fontSize: 12,
        fontWeight: 'bold',
    },
    inTeamBadge: {
        backgroundColor: Colors.green,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 10,
    },
    inTeamText: {
        color: Colors.text,
        fontSize: 12,
        fontWeight: 'bold',
    },
});