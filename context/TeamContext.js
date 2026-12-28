import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL, TEAM_CAPACITY, WEIGHTED_STAT } from '../constants/Colors';

const TeamContext = createContext();
const STORAGE_KEY = '@kahraman_takimi_v1';

export function TeamProvider({ children }) {
    const [heroes, setHeroes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [team, setTeam] = useState([]);

    // 1. Veriyi API'den yalnızca bir kez çek
    useEffect(() => {
        async function fetchHeroes() {
            try {
                setLoading(true);
                setError(null);
                const response = await fetch(API_URL);
                if (!response.ok) {
                    throw new Error('Veriler sunucudan alınamadı.');
                }
                const data = await response.json();
                setHeroes(data);
            } catch (err) {
                setError(err.message || 'Bir hata oluştu. İnternet bağlantını kontrol et.');
            } finally {
                setLoading(false);
            }
        }

        fetchHeroes();
    }, []);

    // 2. Uygulama açılınca kayıtlı takımı AsyncStorage'dan yükle
    useEffect(() => {
        async function loadTeam() {
            try {
                const saved = await AsyncStorage.getItem(STORAGE_KEY);
                if (saved) {
                    setTeam(JSON.parse(saved));
                }
            } catch (err) {
                console.log('Takım yüklenirken hata:', err);
            }
        }

        loadTeam();
    }, []);

    // Takım her değiştiğinde AsyncStorage'a kaydet
    async function saveTeam(newTeam) {
        try {
            setTeam(newTeam);
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newTeam));
        } catch (err) {
            console.log('Takım kaydedilirken hata:', err);
        }
    }

    // Takıma kahraman ekle (aynı kahraman ve kapasite kontrolü ile)
    function addToTeam(hero) {
        const alreadyInTeam = team.some((item) => item.id === hero.id);
        if (alreadyInTeam) return;
        if (team.length >= TEAM_CAPACITY) return;

        const updated = [...team, hero];
        saveTeam(updated);
    }

    // Takımdan kahraman çıkar
    function removeFromTeam(heroId) {
        const updated = team.filter((item) => item.id !== heroId);
        saveTeam(updated);
    }

    // Kahraman takımda mı?
    function isInTeam(heroId) {
        return team.some((item) => item.id === heroId);
    }

    // Takım dolu mu?
    const isTeamFull = team.length >= TEAM_CAPACITY;

    // Dört statın toplamlarını hesapla
    const totalStats = team.reduce(
        (acc, hero) => {
            acc.power += hero.stats.power;
            acc.defense += hero.stats.defense;
            acc.magic += hero.stats.magic;
            acc.speed += hero.stats.speed;
            return acc;
        },
        { power: 0, defense: 0, magic: 0, speed: 0 }
    );

    // Takım Puanı = Dört stat toplamı + ağırlıklı stat (power) toplamı
    const fourStatSum =
        totalStats.power + totalStats.defense + totalStats.magic + totalStats.speed;
    const totalScore = fourStatSum + totalStats[WEIGHTED_STAT];

    return (
        <TeamContext.Provider
            value={{
                heroes,
                loading,
                error,
                team,
                addToTeam,
                removeFromTeam,
                isInTeam,
                isTeamFull,
                totalStats,
                totalScore,
                capacity: TEAM_CAPACITY,
            }}
        >
            {children}
        </TeamContext.Provider>
    );
}

export function useTeam() {
    return useContext(TeamContext);
}