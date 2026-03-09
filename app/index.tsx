import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { GameScreen } from '../src/screens/GameScreen';
import { HomeScreen } from '../src/screens/HomeScreen';
import { SetupScreen } from '../src/screens/SetupScreen';
import { Game, Player } from '../src/types';

type ScreenType = 'home' | 'setup' | 'game';

export default function App() {
    const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');
    const [games, setGames] = useState<Game[]>([]);
    const [activeGameId, setActiveGameId] = useState<string | null>(null);

    const handleCreateGame = (gameName: string, players: Player[]) => {
        const newGame: Game = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            name: gameName,
            players,
            createdAt: Date.now(),
        };
        setGames([newGame, ...games]);
        setActiveGameId(newGame.id);
        setCurrentScreen('game');
    };

    const handleOpenGame = (id: string) => {
        setActiveGameId(id);
        setCurrentScreen('game');
    };

    const handleDeleteGame = (id: string) => {
        setGames(games.filter(g => g.id !== id));
        if (activeGameId === id) {
            setActiveGameId(null);
            setCurrentScreen('home');
        }
    };

    const handleUpdateScore = (gameId: string, playerId: string, delta: number) => {
        setGames(games.map(game => {
            if (game.id === gameId) {
                return {
                    ...game,
                    players: game.players.map(player =>
                        player.id === playerId
                            ? { ...player, score: player.score + delta }
                            : player
                    )
                };
            }
            return game;
        }));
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

            {currentScreen === 'game' && activeGame && (
                <GameScreen
                    game={activeGame}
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
