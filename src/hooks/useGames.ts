import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, updateDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { db } from '../config/firebase';
import { Game, Player } from '../types';

export const useGames = () => {
    const [games, setGames] = useState<Game[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Listen to "games" collection
        const q = query(collection(db, 'games'), orderBy('createdAt', 'desc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const fetchedGames: Game[] = [];
            snapshot.forEach((doc) => {
                fetchedGames.push({
                    ...(doc.data() as Omit<Game, 'id'>),
                    id: doc.id,
                });
            });
            setGames(fetchedGames);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching games:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const createGame = async (gameName: string, players: Player[]) => {
        try {
            const newGameData = {
                name: gameName,
                players,
                createdAt: Date.now(),
            };
            const docRef = await addDoc(collection(db, 'games'), newGameData);
            return docRef.id;
        } catch (error) {
            console.error("Error adding document:", error);
            throw error;
        }
    };

    const updateScore = async (gameId: string, playerId: string, delta: number) => {
        try {
            const gameToUpdate = games.find(g => g.id === gameId);
            if (!gameToUpdate) return;

            const updatedPlayers = gameToUpdate.players.map(player =>
                player.id === playerId
                    ? { ...player, score: player.score + delta }
                    : player
            );

            const gameRef = doc(db, 'games', gameId);
            await updateDoc(gameRef, { players: updatedPlayers });
        } catch (error) {
            console.error("Error updating score:", error);
        }
    };

    const removeGame = async (gameId: string) => {
        try {
            await deleteDoc(doc(db, 'games', gameId));
        } catch (error) {
            console.error("Error removing document:", error);
        }
    };

    return {
        games,
        loading,
        createGame,
        updateScore,
        removeGame,
    };
};
