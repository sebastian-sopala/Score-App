import React, { useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { IconButton } from '../components/IconButton';
import { PlayerCard } from '../components/PlayerCard';
import { Game } from '../types';

interface GameScreenProps {
    game: Game;
    onUpdateScore: (gameId: string, playerId: string, delta: number) => void;
    onBack: () => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({
    game,
    onUpdateScore,
    onBack,
}) => {
    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false);
        }, 1000);
    }, []);
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <IconButton icon="arrow-back" onPress={onBack} style={styles.backBtn} />
                <View style={styles.headerText}>
                    <Text style={styles.title} numberOfLines={1}>{game.name}</Text>
                </View>
            </View>

            <FlatList
                data={game.players}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContainer}
                renderItem={({ item }) => (
                    <PlayerCard
                        player={item}
                        onIncrement={(id) => onUpdateScore(game.id, id, 1)}
                        onDecrement={(id) => onUpdateScore(game.id, id, -1)}
                    />
                )}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor="#FFFFFF"
                    />
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212', // Dark background
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        paddingTop: 60,
        backgroundColor: '#1E1E1E',
        borderBottomWidth: 1,
        borderBottomColor: '#2C2C2C',
    },
    backBtn: {
        marginRight: 12,
    },
    headerText: {
        flex: 1,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    listContainer: {
        padding: 16,
        paddingBottom: 40,
    },
});
