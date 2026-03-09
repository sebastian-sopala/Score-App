import React, { useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { GameCard } from '../components/GameCard';
import { PinModal } from '../components/PinModal';
import { Game } from '../types';

interface HomeScreenProps {
    games: Game[];
    onNewGame: () => void;
    onOpenGame: (id: string) => void;
    onDeleteGame: (id: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
    games,
    onNewGame,
    onOpenGame,
    onDeleteGame
}) => {
    const [deletingGameId, setDeletingGameId] = useState<string | null>(null);

    const handleDeleteRequest = (id: string) => {
        setDeletingGameId(id);
    };

    const confirmDelete = () => {
        if (deletingGameId) {
            onDeleteGame(deletingGameId);
        }
        setDeletingGameId(null);
    };

    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        // Firebase snapshot listeners update automatically, 
        // so we just add a visual delay for UX.
        setTimeout(() => {
            setRefreshing(false);
        }, 1000);
    }, []);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>The Sopala's Family Games</Text>
            </View>

            <FlatList
                data={games}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContainer}
                renderItem={({ item }) => (
                    <GameCard
                        game={item}
                        onPress={onOpenGame}
                        onDelete={handleDeleteRequest}
                    />
                )}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>Brak aktywnych gier.</Text>
                        <Text style={styles.emptySubtext}>Rozpocznij nową rozgrywkę!</Text>
                    </View>
                }
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor="#FFFFFF"
                    />
                }
            />

            <View style={styles.actionFooter}>
                <Button
                    title="Rozpocznij Nową Grę"
                    onPress={onNewGame}
                    style={styles.newGameButton}
                />
            </View>

            <PinModal
                visible={deletingGameId !== null}
                onConfirm={confirmDelete}
                onCancel={() => setDeletingGameId(null)}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212', // Pure dark background
    },
    header: {
        padding: 16,
        paddingTop: 60,
        backgroundColor: '#1E1E1E',
        borderBottomWidth: 1,
        borderBottomColor: '#2C2C2C',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    listContainer: {
        padding: 16,
        paddingBottom: 100, // Make room for fixed action footer
    },
    emptyContainer: {
        marginTop: 60,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 18,
        color: '#E0E0E0',
        fontWeight: '600',
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: '#8A8A8A',
    },
    actionFooter: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 16,
        paddingBottom: 32,
        backgroundColor: '#121212',
        borderTopWidth: 1,
        borderTopColor: '#2C2C2C',
    },
    newGameButton: {
        width: '100%',
    },
});
