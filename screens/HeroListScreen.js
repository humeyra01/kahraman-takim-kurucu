import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Pressable,
    FlatList,
    ScrollView,
    ActivityIndicator,
    StyleSheet,
} from 'react-native';
import { Colors } from '../constants/Colors';
import { useTeam } from '../context/TeamContext';
import HeroCard from '../components/HeroCard';

const ROLES = ['Tümü', 'Tank', 'Suikastçı', 'Büyücü', 'Destek', 'Dövüşçü', 'Savaşçı'];

export default function HeroListScreen({ navigation }) {
    const { heroes, loading, error, isInTeam } = useTeam();
    const [searchText, setSearchText] = useState('');
    const [selectedRole, setSelectedRole] = useState('Tümü');

    // Arama ve rol filtresinin birlikte çalışması
    const filteredHeroes = heroes.filter((hero) => {
        const matchesRole = selectedRole === 'Tümü' || hero.role === selectedRole;
        const matchesSearch = hero.name
            .toLowerCase()
            .includes(searchText.trim().toLowerCase());
        return matchesRole && matchesSearch;
    });

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={Colors.gold} />
                <Text style={styles.statusText}>Kahramanlar yükleniyor...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>Hata: {error}</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <TextInput
                value={searchText}
                onChangeText={setSearchText}
                placeholder="Kahraman ara..."
                placeholderTextColor={Colors.textMuted}
                style={styles.searchInput}
            />

            <View style={styles.rolesWrapper}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {ROLES.map((role) => {
                        const isSelected = selectedRole === role;
                        return (
                            <Pressable
                                key={role}
                                onPress={() => setSelectedRole(role)}
                                style={[styles.roleChip, isSelected && styles.roleChipSelected]}
                            >
                                <Text
                                    style={[
                                        styles.roleChipText,
                                        isSelected && styles.roleChipTextSelected,
                                    ]}
                                >
                                    {role}
                                </Text>
                            </Pressable>
                        );
                    })}
                </ScrollView>
            </View>

            <FlatList
                data={filteredHeroes}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <HeroCard
                        hero={item}
                        inTeam={isInTeam(item.id)}
                        onPress={() => navigation.navigate('HeroDetail', { id: item.id })}
                    />
                )}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>Aradığın kriterde kahraman bulunamadı.</Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        paddingHorizontal: 16,
        paddingTop: 12,
    },
    center: {
        flex: 1,
        backgroundColor: Colors.background,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    statusText: {
        color: Colors.textMuted,
        fontSize: 16,
        marginTop: 12,
    },
    errorText: {
        color: Colors.red,
        fontSize: 16,
        textAlign: 'center',
        fontWeight: 'bold',
    },
    searchInput: {
        backgroundColor: Colors.cardLight,
        color: Colors.text,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        marginBottom: 12,
    },
    rolesWrapper: {
        marginBottom: 12,
    },
    roleChip: {
        backgroundColor: Colors.card,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 8,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    roleChipSelected: {
        backgroundColor: Colors.gold,
        borderColor: Colors.gold,
    },
    roleChipText: {
        color: Colors.textMuted,
        fontSize: 13,
        fontWeight: 'bold',
    },
    roleChipTextSelected: {
        color: Colors.background,
    },
    listContent: {
        paddingBottom: 20,
    },
    emptyText: {
        color: Colors.textMuted,
        textAlign: 'center',
        marginTop: 40,
        fontSize: 16,
    },
});