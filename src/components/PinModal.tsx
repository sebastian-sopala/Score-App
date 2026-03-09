import React, { useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Modal, Platform, StyleSheet, Text, TextInput, TouchableWithoutFeedback, View } from 'react-native';
import { Button } from './Button';

interface PinModalProps {
    visible: boolean;
    onConfirm: () => void;
    onCancel: () => void;
    correctPin?: string;
}

export const PinModal: React.FC<PinModalProps> = ({
    visible,
    onConfirm,
    onCancel,
    correctPin = '7370'
}) => {
    const [pin, setPin] = useState('');
    const [error, setError] = useState(false);

    const handleConfirm = () => {
        if (pin === correctPin) {
            setPin('');
            setError(false);
            onConfirm();
        } else {
            setError(true);
            setPin('');
        }
    };

    const handleCancel = () => {
        setPin('');
        setError(false);
        onCancel();
    };

    return (
        <Modal visible={visible} transparent animationType="fade">
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <View style={styles.overlay}>
                    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                        <View style={styles.modalContent}>
                            <Text style={styles.title}>Wymagana autoryzacja</Text>
                            <Text style={styles.subtitle}>Wpisz kod PIN, aby usunąć grę.</Text>

                            <TextInput
                                style={[styles.input, error && styles.inputError]}
                                value={pin}
                                onChangeText={(text) => {
                                    setPin(text);
                                    setError(false);
                                }}
                                keyboardType="numeric"
                                secureTextEntry
                                maxLength={4}
                                placeholder="****"
                                placeholderTextColor="#666"
                                autoFocus
                            />

                            {error && <Text style={styles.errorText}>Nieprawidłowy PIN!</Text>}

                            <View style={styles.buttons}>
                                <Button
                                    title="Anuluj"
                                    variant="secondary"
                                    onPress={handleCancel}
                                    style={styles.button}
                                />
                                <View style={styles.spacer} />
                                <Button
                                    title="Potwierdź"
                                    variant="danger"
                                    onPress={handleConfirm}
                                    style={styles.button}
                                    disabled={pin.length !== 4}
                                />
                            </View>
                        </View>
                    </KeyboardAvoidingView>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#1E1E1E',
        borderRadius: 12,
        padding: 24,
        width: '100%',
        minWidth: 300,
        borderWidth: 1,
        borderColor: '#333333',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 14,
        color: '#A0A0A0',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        backgroundColor: '#121212',
        color: '#FFFFFF',
        fontSize: 24,
        textAlign: 'center',
        borderRadius: 8,
        padding: 16,
        borderWidth: 1,
        borderColor: '#3D3D3D',
        letterSpacing: 8,
        marginBottom: 8,
    },
    inputError: {
        borderColor: '#FF453A',
    },
    errorText: {
        color: '#FF453A',
        fontSize: 12,
        textAlign: 'center',
        marginBottom: 16,
    },
    buttons: {
        flexDirection: 'row',
        marginTop: 16,
    },
    button: {
        flex: 1,
    },
    spacer: {
        width: 12,
    },
});
