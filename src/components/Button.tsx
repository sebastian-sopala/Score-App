import React from 'react';
import { Pressable, PressableProps, StyleSheet, Text, TextStyle, ViewStyle } from 'react-native';

interface ButtonProps extends PressableProps {
    title: string;
    variant?: 'primary' | 'secondary' | 'danger';
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
    title,
    variant = 'primary',
    style,
    textStyle,
    disabled,
    ...props
}) => {
    return (
        <Pressable
            style={({ pressed }) => [
                styles.button,
                styles[variant],
                pressed && styles.pressed,
                disabled && styles.disabled,
                style,
            ]}
            disabled={disabled}
            {...props}
        >
            <Text style={[styles.text, styles[`${variant}Text`], textStyle]}>
                {title}
            </Text>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 48, // Touch target
    },
    pressed: {
        opacity: 0.8,
        transform: [{ scale: 0.98 }],
    },
    disabled: {
        opacity: 0.4,
    },
    primary: {
        backgroundColor: '#E0E0E0', // Light Gray for contrast on dark bg
    },
    secondary: {
        backgroundColor: '#2C2C2C', // Dark gray
        borderWidth: 1,
        borderColor: '#3D3D3D',
    },
    danger: {
        backgroundColor: '#FF453A', // iOS Dark Red
    },
    text: {
        fontSize: 15,
        fontWeight: '600',
    },
    primaryText: {
        color: '#121212', // Very dark text on light button
    },
    secondaryText: {
        color: '#E0E0E0', // Light gray text on dark button
    },
    dangerText: {
        color: '#FFFFFF',
    },
});
