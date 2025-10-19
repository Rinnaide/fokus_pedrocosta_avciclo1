import { useEffect, useState } from 'react';
import { StyleSheet, Text } from 'react-native';

export function Timer({ totalSeconds, isRunning, onTimerEnd }) {
    const [remainingSeconds, setRemainingSeconds] = useState(totalSeconds);

    useEffect(() => {
        setRemainingSeconds(totalSeconds);
    }, [totalSeconds]);

    useEffect(() => {
        let interval = null;
        if (isRunning && remainingSeconds > 0) {
            interval = setInterval(() => {
                setRemainingSeconds(prev => {
                    if (prev <= 1) {
                        onTimerEnd();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else if (!isRunning) {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isRunning, remainingSeconds, onTimerEnd]);

    const date = new Date(remainingSeconds * 1000);
    const options = { minute: "2-digit", second: "2-digit" };

    return (
        <Text style={styles.timer}>
            {date.toLocaleTimeString("pt-br", options)}
        </Text>
    );
}

const styles = StyleSheet.create(
  {
    timer: {
      fontSize: 54,
      color: '#FFF',
      fontWeight: 'bold',
      textAlign: "center",
    },

})