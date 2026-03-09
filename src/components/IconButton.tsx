import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, PressableProps, StyleSheet, ViewStyle } from 'react-native';

interface IconButtonProps extends PressableProps {
    icon: keyof typeof Ionicons.glyphMap;
    size?: number;
    color?: string;
    style?: ViewStyle;
    variant?: 'ghost' | 'filled' | 'outline';
}

export const IconButton: React.FC<IconButtonProps> = ({
    icon,
    size = 24,
    color = '#E0E0E0', // Default to light gray for dark mode
    style,
    variant = 'ghost',
    disabled,
    ...props
}) => {
    return (
        <Pressable
            style={({ pressed }) => [
                styles.container,
                variant === 'filled' && { backgroundColor: '#2C2C2C' },
                variant === 'outline' && { borderColor: '#3D3D3D', borderWidth: 1 },
                pressed && styles.pressed,
                disabled && styles.disabled,
                style,
            ]}
            disabled={disabled}
            {...props}
        >
            <Ionicons name={icon} size={size} color={disabled ? '#555555' : color} />
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 8,
        borderRadius: 24, // Smaller radius for smaller cards
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 44, // Minimum touch target size
        minHeight: 44,
    },
    pressed: {
        opacity: 0.6,
    },
    disabled: {
        opacity: 0.5,
    },
});
