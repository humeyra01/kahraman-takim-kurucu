// Kahraman stat çubuğu bileşeni
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/Colors';

export default function StatBar({ label, value, maxValue = 100, color = Colors.gold }) {
    // Yüzdeyi 0 ile 100 arasında sınırla
    const percentage = Math.min(100, Math.max(0, (value / maxValue) * 100));

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.label}>{label}</Text>
                <Text style={[styles.value, { color }]}>
                    {value}/{maxValue}
                </Text>
            </View>
            <View style={styles.track}>
                <View
                    style={[
                        styles.fill,
                        {
                            width: `${percentage}%`,
                            backgroundColor: color,
                        },
                    ]}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 12,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    label: {
        color: Colors.text,
        fontSize: 13,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    value: {
        fontSize: 13,
        fontWeight: 'bold',
    },
    track: {
        height: 10,
        backgroundColor: Colors.background,
        borderRadius: 5,
        overflow: 'hidden',
    },
    fill: {
        height: '100%',
        borderRadius: 5,
    },
});