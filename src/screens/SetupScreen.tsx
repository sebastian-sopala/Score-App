import React, { useState } from 'react';
import { FlatList, Keyboard, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { Button } from '../components/Button';
import { IconButton } from '../components/IconButton';
import { Player } from '../types';

interface SetupScreenProps {
    onStartGame: (gameName: string, players: Player[]) => void;
    onCancel: () => void;
}

export const SetupScreen: React.FC<SetupScreenProps> = ({ onStartGame, onCancel }) => {
    const [gameName, setGameName] = useState('');
    const [players, setPlayers] = useState<Player[]>([]);
    const [newPlayerName, setNewPlayerName] = useState('');

    const handleAddPlayer = () => {
        const trimmedName = newPlayerName.trim();
        if (trimmedName) {
            const newPlayer: Player = {
                id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
                name: trimmedName,
                score: 0,
            };
            setPlayers([...players, newPlayer]);
            setNewPlayerName('');
            Keyboard.dismiss();
        }
    };

    const handleRemovePlayer = (id: string) => {
        setPlayers(players.filter((p) => p.id !== id));
    };

    const handleStart = () => {
        const finalGameName = gameName.trim() || `Gra z ${new Date().toLocaleDateString()}`;
        onStartGame(finalGameName, players);
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={styles.header}>
                <View style={styles.headerTop}>
                    <IconButton icon="arrow-back" onPress={onCancel} style={styles.backBtn} />
                    <Text style={styles.title}>Nowa Gra</Text>
                </View>
                <TextInput
                    style={styles.titleInput}
                    placeholder="Nazwa gry (opcjonalnie)"
                    placeholderTextColor="#666"
                    value={gameName}
                    onChangeText={setGameName}
                    returnKeyType="done"
                />
            </View>

            <View style={styles.inputSection}>
                <TextInput
                    style={styles.input}
                    placeholder="Imię gracza"
                    placeholderTextColor="#666"
                    value={newPlayerName}
                    onChangeText={setNewPlayerName}
                    onSubmitEditing={handleAddPlayer}
                    returnKeyType="done"
                />
                <Button
                    title="Dodaj"
                    onPress={handleAddPlayer}
                    disabled={!newPlayerName.trim()}
                    style={styles.addButton}
                />
            </View>

            <FlatList
                data={players}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContainer}
                renderItem={({ item }) => (
                    <View style={styles.playerItem}>
                        <Text style={styles.playerName}>{item.name}</Text>
                        <IconButton
                            icon="trash-outline"
                            color="#FF453A"
                            onPress={() => handleRemovePlayer(item.id)}
                            accessibilityLabel={`Usuń gracza ${item.name}`}
                        />
                    </View>
                )}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>Brak graczy. Dodaj kogoś!</Text>
                }
            />

            <View style={styles.footer}>
                <Button
                    title="Rozpocznij grę"
                    onPress={handleStart}
                    disabled={players.length === 0}
                    style={styles.startButton}
                />
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
    },
    header: {
        padding: 24,
        paddingTop: 60,
        backgroundColor: '#1E1E1E',
        borderBottomWidth: 1,
        borderBottomColor: '#2C2C2C',
    },
    headerTop: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    backBtn: {
        marginRight: 12,
        marginLeft: -12,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    titleInput: {
        height: 48,
        backgroundColor: '#121212',
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 16,
        color: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#3D3D3D',
    },
    inputSection: {
        flexDirection: 'row',
        padding: 16,
        gap: 12,
    },
    input: {
        flex: 1,
        height: 48,
        backgroundColor: '#1E1E1E',
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 16,
        color: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#2C2C2C',
    },
    addButton: {
        paddingHorizontal: 20,
    },
    listContainer: {
        padding: 16,
        paddingBottom: 100, // Space for the footer
    },
    playerItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#1E1E1E',
        padding: 12,
        paddingLeft: 16,
        borderRadius: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#2C2C2C',
    },
    playerName: {
        fontSize: 16,
        fontWeight: '500',
        color: '#E0E0E0',
    },
    emptyText: {
        textAlign: 'center',
        color: '#666666',
        marginTop: 32,
        fontSize: 16,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 16,
        paddingBottom: Platform.OS === 'ios' ? 32 : 16,
        backgroundColor: '#121212',
        borderTopWidth: 1,
        borderTopColor: '#2C2C2C',
    },
    startButton: {
        width: '100%',
    },
});
