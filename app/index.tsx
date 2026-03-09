import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useGames } from '../src/hooks/useGames';
import { GameScreen } from '../src/screens/GameScreen';
import { HomeScreen } from '../src/screens/HomeScreen';
import { SetupScreen } from '../src/screens/SetupScreen';
import { Player } from '../src/types';

type ScreenType = 'home' | 'setup' | 'game';

export default function App() {
    const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');
    const [activeGameId, setActiveGameId] = useState<string | null>(null);

    // Use Firebase abstraction
    const { games, createGame, updateScore, removeGame, loading } = useGames();

    const handleCreateGame = async (gameName: string, players: Player[]) => {
        const newId = await createGame(gameName, players);
        setActiveGameId(newId);
        // Add a slight delay to allow Firebase snapshot to update local state 
        // before switching screen, preventing the "stuck" effect.
        setTimeout(() => {
            setCurrentScreen('game');
        }, 100);
    };

    const handleOpenGame = (id: string) => {
        setActiveGameId(id);
        setCurrentScreen('game');
    };

    const handleDeleteGame = async (id: string) => {
        await removeGame(id);
        if (activeGameId === id) {
            setActiveGameId(null);
            setCurrentScreen('home');
        }
    };

    const handleUpdateScore = async (gameId: string, playerId: string, delta: number) => {
        await updateScore(gameId, playerId, delta);
    };

    const activeGame = games.find(g => g.id === activeGameId);

    return (
        <View style={styles.container}>
            {currentScreen === 'home' && (
                <HomeScreen
                    games={games}
                    onNewGame={() => setCurrentScreen('setup')}
                    onOpenGame={handleOpenGame}
                    onDeleteGame={handleDeleteGame}
                />
            )}

            {currentScreen === 'setup' && (
                <SetupScreen
                    onStartGame={handleCreateGame}
                    onCancel={() => setCurrentScreen('home')}
                />
            )}

            {currentScreen === 'game' && (
                <GameScreen
                    game={activeGame || { id: activeGameId || '', name: 'Ładowanie...', players: [], createdAt: Date.now() }}
                    onUpdateScore={handleUpdateScore}
                    onBack={() => {
                        setActiveGameId(null);
                        setCurrentScreen('home');
                    }}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
    },
});
