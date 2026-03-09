import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Game } from '../types';
import { IconButton } from './IconButton';

interface GameCardProps {
    game: Game;
    onPress: (id: string) => void;
    onDelete: (id: string) => void;
}

export const GameCard: React.FC<GameCardProps> = ({ game, onPress, onDelete }) => {
    const dateStr = new Date(game.createdAt).toLocaleDateString();

    return (
        <View style={styles.cardWrapper}>
            <Pressable
                style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
                onPress={() => onPress(game.id)}
            >
                <View style={styles.content}>
                    <View style={styles.header}>
                        <Text style={styles.title} numberOfLines={1}>{game.name}</Text>
                        <Text style={styles.date}>{dateStr}</Text>
                    </View>

                    <View style={styles.playerList}>
                        {game.players.map((player) => (
                            <View key={player.id} style={styles.playerRow}>
                                <Text style={styles.playerName} numberOfLines={1}>{player.name}</Text>
                                <Text style={styles.playerScore}>{player.score}</Text>
                            </View>
                        ))}
                    </View>
                </View>
            </Pressable>

            <View style={styles.deleteButtonContainer}>
                <IconButton
                    icon="trash-outline"
                    color="#FF453A"
                    size={20}
                    onPress={() => onDelete(game.id)}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    cardWrapper: {
        marginBottom: 16,
        position: 'relative',
    },
    card: {
        backgroundColor: '#1E1E1E',
        borderRadius: 12,
        padding: 16,
        paddingRight: 60, // Leave space for delete button
        borderWidth: 1,
        borderColor: '#333333',
    },
    cardPressed: {
        opacity: 0.8,
        backgroundColor: '#252525',
    },
    content: {
        gap: 12,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFFFFF',
        flex: 1,
        marginRight: 8,
    },
    date: {
        fontSize: 12,
        color: '#A0A0A0',
        marginTop: 4,
    },
    playerList: {
        gap: 4,
        marginTop: 4,
    },
    playerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    playerName: {
        fontSize: 13,
        color: '#A0A0A0', // Same color as date
        flex: 1,
        marginRight: 8,
    },
    playerScore: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#E0E0E0',
    },
    deleteButtonContainer: {
        position: 'absolute',
        right: 8,
        top: '50%',
        transform: [{ translateY: -22 }], // Centered vertically based on icon minHeight 44
    },
});
