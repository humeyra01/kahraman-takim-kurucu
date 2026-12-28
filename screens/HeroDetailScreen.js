import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { Colors } from '../constants/Colors';
import { useTeam } from '../context/TeamContext';
import StatBar from '../components/StatBar';
import AppButton from '../components/AppButton';

function getDifficultyColor(difficulty) {
    if (difficulty === 'Kolay') return Colors.green;
    if (difficulty === 'Orta') return Colors.orange;
    return Colors.red;
}

export default function HeroDetailScreen({ route }) {
    const { id } = route.params;
    const { heroes, addToTeam, removeFromTeam, isInTeam, isTeamFull, capacity } =
        useTeam();

    const hero = heroes.find((item) => item.id === id);

    if (!hero) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>Kahraman bulunamadı.</Text>
            </View>
        );
    }

    const inTeam = isInTeam(hero.id);
    const badgeColor = getDifficultyColor(hero.difficulty);

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Image source={{ uri: hero.image }} style={styles.image} />

            <View style={styles.headerRow}>
                <View style={styles.titleBlock}>
                    <Text style={styles.name}>{hero.name}</Text>
                    <Text style={styles.role}>{hero.role}</Text>
                </View>
                <View style={[styles.badge, { backgroundColor: badgeColor }]}>
                    <Text style={styles.badgeText}>{hero.difficulty}</Text>
                </View>
            </View>

            <View style={styles.card}>
                <Text style={styles.sectionTitle}>HİKAYE</Text>
                <Text style={styles.description}>{hero.description}</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.sectionTitle}>İSTATİSTİKLER</Text>
                <StatBar
                    label="POWER (Ağırlıklı)"
                    value={hero.stats.power}
                    maxValue={100}
                    color={Colors.gold}
                />
                <StatBar
                    label="DEFENSE"
                    value={hero.stats.defense}
                    maxValue={100}
                    color={Colors.blue}
                />
                <StatBar
                    label="MAGIC"
                    value={hero.stats.magic}
                    maxValue={100}
                    color={Colors.purple}
                />
                <StatBar
                    label="SPEED"
                    value={hero.stats.speed}
                    maxValue={100}
                    color={Colors.speedGreen}
                />
            </View>

            {inTeam ? (
                <AppButton
                    title="Takımdan Çıkar"
                    color={Colors.red}
                    textColor={Colors.text}
                    onPress={() => removeFromTeam(hero.id)}
                />
            ) : isTeamFull ? (
                <AppButton
                    title={`Takım Dolu (${capacity}/${capacity})`}
                    disabled
                    onPress={() => {}}
                />
            ) : (
                <AppButton
                    title="Takıma Ekle"
                    onPress={() => addToTeam(hero)}
                />
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    content: {
        padding: 16,
        paddingBottom: 32,
    },
    center: {
        flex: 1,
        backgroundColor: Colors.background,
        alignItems: 'center',
        justifyContent: 'center',
    },
    errorText: {
        color: Colors.red,
        fontSize: 16,
        fontWeight: 'bold',
    },
    image: {
        width: '100%',
        height: 240,
        borderRadius: 16,
        marginBottom: 16,
        backgroundColor: Colors.cardLight,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    titleBlock: {
        flex: 1,
        marginRight: 12,
    },
    name: {
        color: Colors.text,
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    role: {
        color: Colors.textMuted,
        fontSize: 16,
    },
    badge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 10,
    },
    badgeText: {
        color: Colors.text,
        fontSize: 13,
        fontWeight: 'bold',
    },
    card: {
        backgroundColor: Colors.card,
        borderRadius: 14,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    sectionTitle: {
        color: Colors.gold,
        fontSize: 13,
        fontWeight: 'bold',
        letterSpacing: 1,
        marginBottom: 10,
    },
    description: {
        color: Colors.text,
        fontSize: 15,
        lineHeight: 22,
    },
});