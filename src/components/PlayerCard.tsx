import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Player } from '../types';
import { IconButton } from './IconButton';

interface PlayerCardProps {
    player: Player;
    onIncrement: (id: string) => void;
    onDecrement: (id: string) => void;
}

export const PlayerCard: React.FC<PlayerCardProps> = ({
    player,
    onIncrement,
    onDecrement,
}) => {
    const handleMinusPress = () => {
        Alert.alert(
            'Odejmij punkt',
            `Czy na pewno chcesz odjąć punkt graczowi ${player.name}?`,
            [
                { text: 'Anuluj', style: 'cancel' },
                {
                    text: 'Odejmij',
                    style: 'destructive',
                    onPress: () => onDecrement(player.id)
                },
            ]
        );
    };

    return (
        <View style={styles.card}>
            <View style={styles.infoContainer}>
                <Text style={styles.name} numberOfLines={1}>
                    {player.name}
                </Text>
                <Text style={styles.score}>{player.score}</Text>
            </View>

            <View style={styles.controls}>
                <IconButton
                    icon="remove"
                    size={24}
                    color="#FF453A" // Red
                    variant="outline"
                    onPress={handleMinusPress}
                />
                <View style={styles.spacer} />
                <IconButton
                    icon="add"
                    size={24}
                    color="#30D158" // Green
                    variant="filled"
                    onPress={() => onIncrement(player.id)}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#1E1E1E',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#333333',
    },
    infoContainer: {
        flex: 1,
        marginRight: 16,
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: '#E0E0E0',
        marginBottom: 4,
    },
    score: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
        fontVariant: ['tabular-nums'],
    },
    controls: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    spacer: {
        width: 12,
    },
});
