// Tekrar kullanılabilir buton bileşeni
import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/Colors';

export default function AppButton({
                                      title,
                                      onPress,
                                      disabled = false,
                                      color = Colors.gold,
                                      textColor = Colors.background,
                                      style,
                                  }) {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            style={({ pressed }) => [
                styles.button,
                { backgroundColor: color },
                pressed && !disabled && styles.pressed,
                disabled && styles.disabled,
                style,
            ]}
        >
            <Text style={[styles.text, { color: textColor }]}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    pressed: {
        opacity: 0.75,
        transform: [{ scale: 0.98 }],
    },
    disabled: {
        opacity: 0.4,
    },
});