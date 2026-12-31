// Takım state yönetimi, API çekimi ve AsyncStorage işlemleri
import React from 'react';
import { View, Text, Image, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { useTeam } from '../context/TeamContext';
import StatBar from '../components/StatBar';
import AppButton from '../components/AppButton';

export default function TeamScreen({ navigation }) {
    const { team, removeFromTeam, totalStats, totalScore, capacity } = useTeam();

    if (team.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Ionicons name="shield-outline" size={72} color={Colors.border} />
                <Text style={styles.emptyTitle}>Takımın Henüz Boş</Text>
                <Text style={styles.emptySubtitle}>
                    Kahramanlar sekmesinden en fazla {capacity} kahraman seçerek efsanevi takımını oluştur.
                </Text>
                <AppButton
                    title="Kahramanlara Git"
                    onPress={() => navigation.navigate('HeroesTab')}
                    style={styles.goButton}
                />
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            {/* Üst Özet Kartı: Puan & Kapasite */}
            <View style={styles.scoreCard}>
                <View style={styles.scoreRow}>
                    <View>
                        <Text style={styles.scoreLabel}>TOPLAM TAKIM PUANI</Text>
                        <Text style={styles.scoreValue}>{totalScore}</Text>
                    </View>
                    <View style={styles.capacityBadge}>
                        <Text style={styles.capacityText}>
                            {team.length} / {capacity}
                        </Text>
                    </View>
                </View>
                <Text style={styles.formulaNote}>
                    Formül: (4 Stat Toplamı) + Power Toplamı ({totalStats.power})
                </Text>
            </View>

            {/* Takım Stat Toplamları */}
            <View style={styles.card}>
                <Text style={styles.sectionTitle}>TAKIM İSTATİSTİKLERİ</Text>
                <StatBar
                    label="POWER (Ağırlıklı)"
                    value={totalStats.power}
                    maxValue={capacity * 100}
                    color={Colors.gold}
                />
                <StatBar
                    label="DEFENSE"
                    value={totalStats.defense}
                    maxValue={capacity * 100}
                    color={Colors.blue}
                />
                <StatBar
                    label="MAGIC"
                    value={totalStats.magic}
                    maxValue={capacity * 100}
                    color={Colors.purple}
                />
                <StatBar
                    label="SPEED"
                    value={totalStats.speed}
                    maxValue={capacity * 100}
                    color={Colors.speedGreen}
                />
            </View>

            {/* Takımdaki Kahramanlar */}
            <Text style={styles.listTitle}>TAKIM ÜYELERİ</Text>
            {team.map((hero) => (
                <View key={hero.id} style={styles.memberCard}>
                    <Image source={{ uri: hero.image }} style={styles.avatar} />
                    <View style={styles.memberInfo}>
                        <Text style={styles.memberName}>{hero.name}</Text>
                        <Text style={styles.memberRole}>{hero.role}</Text>
                    </View>
                    <Pressable
                        onPress={() => removeFromTeam(hero.id)}
                        style={({ pressed }) => [styles.removeBtn, pressed && styles.pressed]}
                    >
                        <Text style={styles.removeText}>Çıkar</Text>
                    </Pressable>
                </View>
            ))}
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
    emptyContainer: {
        flex: 1,
        backgroundColor: Colors.background,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 32,
    },
    emptyTitle: {
        color: Colors.text,
        fontSize: 22,
        fontWeight: 'bold',
        marginTop: 16,
        marginBottom: 8,
    },
    emptySubtitle: {
        color: Colors.textMuted,
        fontSize: 15,
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 24,
    },
    goButton: {
        width: '70%',
    },
    scoreCard: {
        backgroundColor: Colors.card,
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        borderWidth: 2,
        borderColor: Colors.gold,
    },
    scoreRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    scoreLabel: {
        color: Colors.textMuted,
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    scoreValue: {
        color: Colors.gold,
        fontSize: 38,
        fontWeight: 'bold',
        marginTop: 4,
    },
    capacityBadge: {
        backgroundColor: Colors.cardLight,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    capacityText: {
        color: Colors.text,
        fontSize: 16,
        fontWeight: 'bold',
    },
    formulaNote: {
        color: Colors.textMuted,
        fontSize: 12,
        marginTop: 10,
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
        marginBottom: 12,
    },
    listTitle: {
        color: Colors.gold,
        fontSize: 13,
        fontWeight: 'bold',
        letterSpacing: 1,
        marginBottom: 10,
    },
    memberCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.card,
        borderRadius: 14,
        padding: 12,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 10,
        marginRight: 12,
        backgroundColor: Colors.cardLight,
    },
    memberInfo: {
        flex: 1,
    },
    memberName: {
        color: Colors.text,
        fontSize: 16,
        fontWeight: 'bold',
    },
    memberRole: {
        color: Colors.textMuted,
        fontSize: 13,
        marginTop: 2,
    },
    removeBtn: {
        backgroundColor: Colors.red,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 8,
    },
    removeText: {
        color: Colors.text,
        fontSize: 13,
        fontWeight: 'bold',
    },
    pressed: {
        opacity: 0.75,
    },
});